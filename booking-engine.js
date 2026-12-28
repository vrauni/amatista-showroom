(() => {
  'use strict';

  const STORAGE_KEY = 'amatista_master_bookings_v1';
  const SCHEDULE_CONFIG = {
    // 'transition' = Etapa actual (trabajo diurno Lun–Vie -> turno tarde-noche Lun–Vie + jornada completa Sáb y Dom)
    // 'fulltime'   = Etapa dedicación completa (jornada completa + turno nocturno todos los días)
    activePhase: 'transition',
    slotStepMin: 30,
    defaultPrepMin: 15,
    nightStartMin: 19 * 60, // 7:00 PM
    nightSurchargeRate: 0.2, // +20% en horario nocturno
    nightSurchargeHouses: ['massage'],
    phases: {
      transition: {
        weekday: { startMin: 18 * 60, endMin: 23 * 60 + 30 }, // Lun–Vie 6:00 PM – 11:30 PM
        weekend: { startMin: 9 * 60, endMin: 23 * 60 + 30 }, // Sáb–Dom 9:00 AM – 11:30 PM
        closedDays: [], // 7 días abiertos en etapa de transición
      },
      fulltime: {
        weekday: { startMin: 9 * 60, endMin: 23 * 60 + 30 },
        weekend: { startMin: 9 * 60, endMin: 23 * 60 + 30 },
        closedDays: [],
      },
    },
  };

  /* Roster extensible de especialistas (Ola 1: Alexa activa; Ola 2: Firestore) */
  const SPECIALISTS = [
    {
      id: 'alexa',
      name: 'Alexa',
      role: { es: 'Fundadora & Especialista Principal', en: 'Founder & Lead Specialist' },
      active: true,
      priority: 1,
      houses: ['villas', 'massage', 'lashes', 'brows', 'nails', 'makeup', 'hair'],
      zones: ['uvero-alto', 'bavaro-friusa', 'veron-vistacana', 'higuey', 'punta-cana-cap-cana', 'la-romana'],
    },
    // Ejemplo Ola 2 (descomentar/activar o cargar desde Firestore al sumar red móvil):
    // {
    //   id: 'partner-therapist-1',
    //   name: 'Especialista Asociada · Spa',
    //   role: { es: 'Masoterapeuta Certificada', en: 'Certified Massage Therapist' },
    //   active: false,
    //   priority: 2,
    //   houses: ['villas', 'massage'],
    //   zones: ['bavaro-friusa', 'veron-vistacana', 'punta-cana-cap-cana', 'la-romana'],
    // },
  ];

  const WORK_START_MIN = 9 * 60; // 09:00 (referencia global compat.)
  const WORK_END_MIN = 23 * 60 + 30; // 23:30 (referencia global compat.)
  const SLOT_STEP_MIN = SCHEDULE_CONFIG.slotStepMin;
  const DEFAULT_PREP_MIN = SCHEDULE_CONFIG.defaultPrepMin;

  function getActiveSpecialists() {
    return SPECIALISTS.filter((s) => s.active).sort((a, b) => (a.priority || 99) - (b.priority || 99));
  }

  function getEligibleSpecialists({ house = 'massage', zoneId = 'uvero-alto' } = {}) {
    return getActiveSpecialists().filter((s) => {
      const houseOk = !Array.isArray(s.houses) || s.houses.length === 0 || s.houses.includes(house);
      const zoneOk = !Array.isArray(s.zones) || s.zones.length === 0 || s.zones.includes(zoneId);
      return houseOk && zoneOk;
    });
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookings(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Storage unavailable
    }
  }

  function getZoneTravelMin(zoneId) {
    const zone = window.MaisonCatalog?.getZoneById?.(zoneId);
    return zone ? Number(zone.travelMin) || 15 : 15;
  }

  function computeBlockedWindow({
    startMin,
    durationMin = 60,
    travelMin = 15,
    prepCleanMin = DEFAULT_PREP_MIN,
  }) {
    const endMin = startMin + durationMin;
    return {
      startMin,
      endMin,
      blockedStart: startMin - travelMin,
      blockedEnd: endMin + prepCleanMin + travelMin,
      travelMin,
      prepCleanMin,
    };
  }

  function formatMinutes(totalMin) {
    const clamped = ((Math.round(totalMin) % 1440) + 1440) % 1440;
    const h24 = Math.floor(clamped / 60);
    const m = clamped % 60;
    const period = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, '0')} ${period}`;
  }

  function getDayOfWeek(dateIso) {
    if (!dateIso || !/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) return -1;
    const [y, m, d] = dateIso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    if (Number.isNaN(dt.getTime())) return -1;
    return dt.getDay();
  }

  function isSunday(dateIso) {
    return getDayOfWeek(dateIso) === 0;
  }

  function getScheduleForDate(dateIso) {
    const phaseName = SCHEDULE_CONFIG.phases[SCHEDULE_CONFIG.activePhase] ? SCHEDULE_CONFIG.activePhase : 'transition';
    const phase = SCHEDULE_CONFIG.phases[phaseName];
    const dow = getDayOfWeek(dateIso);
    if (dow === -1) {
      return { closed: true, isWeekend: false, startMin: phase.weekday.startMin, endMin: phase.weekday.endMin, phase: phaseName };
    }
    const closed = Array.isArray(phase.closedDays) && phase.closedDays.includes(dow);
    const isWeekend = dow === 0 || dow === 6;
    const win = isWeekend ? phase.weekend : phase.weekday;
    return {
      closed,
      isWeekend,
      startMin: win.startMin,
      endMin: win.endMin,
      phase: phaseName,
    };
  }

  function isClosedDate(dateIso) {
    if (!dateIso) return true;
    return getScheduleForDate(dateIso).closed;
  }

  function isNightSlot(startMin) {
    return typeof startMin === 'number' && startMin >= SCHEDULE_CONFIG.nightStartMin;
  }

  function hasNightSurcharge(startMin, house = 'massage', serviceId = '') {
    if (!isNightSlot(startMin)) return false;
    if (SCHEDULE_CONFIG.nightSurchargeHouses.includes(house)) return true;
    return serviceId === 'villa-couples-simultaneous';
  }

  function computeNightSurcharge(basePriceUsd, startMin, house = 'massage', serviceId = '') {
    if (!hasNightSurcharge(startMin, house, serviceId)) return 0;
    return Math.round((Number(basePriceUsd) || 0) * SCHEDULE_CONFIG.nightSurchargeRate);
  }

  function resolveSpecialistIds(record) {
    if (Array.isArray(record?.assignedSpecialists) && record.assignedSpecialists.length > 0) {
      return record.assignedSpecialists;
    }
    return [record?.specialistId || 'alexa'];
  }

  function getBookedBlocksForDate(dateIso, pendingBagItems = []) {
    if (!dateIso) return [];
    const blocks = [];

    for (const b of loadBookings()) {
      if (b.dateIso !== dateIso) continue;
      const specialistIds = resolveSpecialistIds(b);
      if (typeof b.blockedStart === 'number' && typeof b.blockedEnd === 'number') {
        blocks.push({
          source: 'confirmed',
          id: b.id || '',
          house: b.house || '',
          specialistIds,
          startMin: b.startMin,
          endMin: b.endMin,
          blockedStart: b.blockedStart,
          blockedEnd: b.blockedEnd,
        });
      } else if (typeof b.startMin === 'number') {
        const win = computeBlockedWindow({
          startMin: b.startMin,
          durationMin: b.durationMin || 60,
          travelMin: b.travelMin || getZoneTravelMin(b.zoneId),
          prepCleanMin: b.prepCleanMin || DEFAULT_PREP_MIN,
        });
        blocks.push({ source: 'confirmed', id: b.id || '', house: b.house || '', specialistIds, ...win });
      }
    }

    if (Array.isArray(pendingBagItems)) {
      for (const item of pendingBagItems) {
        if (item?.kind !== 'appointment' || item.dateIso !== dateIso) continue;
        if (typeof item.startMin !== 'number') continue;
        const specialistIds = resolveSpecialistIds(item);
        const win =
          typeof item.blockedStart === 'number' && typeof item.blockedEnd === 'number'
            ? {
                startMin: item.startMin,
                endMin: item.endMin ?? item.startMin + (item.durationMin || 60),
                blockedStart: item.blockedStart,
                blockedEnd: item.blockedEnd,
              }
            : computeBlockedWindow({
                startMin: item.startMin,
                durationMin: item.durationMin || 60,
                travelMin: item.travelMin || getZoneTravelMin(item.zoneId),
                prepCleanMin: item.prepCleanMin || DEFAULT_PREP_MIN,
              });
        blocks.push({ source: 'bag', id: item.serviceId || '', house: item.house || '', specialistIds, ...win });
      }
    }

    return blocks;
  }

  function getAvailableSlots({
    dateIso,
    durationMin = 60,
    zoneId = 'uvero-alto',
    prepCleanMin = DEFAULT_PREP_MIN,
    pendingBagItems = [],
    house = 'massage',
    specialistsNeeded = 1,
    specialistId = null,
    serviceId = '',
  }) {
    if (!dateIso || isClosedDate(dateIso)) return [];
    const schedule = getScheduleForDate(dateIso);
    const travelMin = getZoneTravelMin(zoneId);
    const existing = getBookedBlocksForDate(dateIso, pendingBagItems);
    const baseEligible = getEligibleSpecialists({ house, zoneId });
    const eligible = specialistId
      ? baseEligible.filter((s) => s.id === specialistId)
      : baseEligible;
    const needed = Math.max(1, Number(specialistsNeeded) || 1);
    const slots = [];
    const latestStart = schedule.endMin - durationMin;

    for (let startMin = schedule.startMin; startMin <= latestStart; startMin += SLOT_STEP_MIN) {
      const cand = computeBlockedWindow({ startMin, durationMin, travelMin, prepCleanMin });
      const freeSpecialists = [];
      let bagConflict = false;
      let bookedConflict = false;

      for (const spec of eligible) {
        const conflict = existing.find(
          (b) =>
            b.specialistIds.includes(spec.id) &&
            cand.blockedStart < b.blockedEnd &&
            cand.blockedEnd > b.blockedStart
        );
        if (!conflict) {
          freeSpecialists.push(spec);
        } else if (conflict.source === 'bag') {
          bagConflict = true;
        } else {
          bookedConflict = true;
        }
      }

      let available = false;
      let assignedSpecialists = [];
      let requiresPartnerCoord = false;

      if (freeSpecialists.length >= needed) {
        available = true;
        assignedSpecialists = freeSpecialists.slice(0, needed).map((s) => s.id);
      } else if (needed > 1 && freeSpecialists.length >= 1 && eligible.length < needed) {
        // Ola 1: Alexa disponible; la 2da especialista se coordina al confirmar depósito
        available = true;
        assignedSpecialists = freeSpecialists.map((s) => s.id);
        requiresPartnerCoord = true;
      }

      const conflictReason = available
        ? null
        : bagConflict
          ? 'in_coffer'
          : bookedConflict
            ? 'booked'
            : 'no_specialist';

      slots.push({
        startMin,
        endMin: cand.endMin,
        blockedStart: cand.blockedStart,
        blockedEnd: cand.blockedEnd,
        label: formatMinutes(startMin),
        available,
        conflictReason,
        assignedSpecialists,
        specialistsNeeded: needed,
        requiresPartnerCoord,
        isNight: isNightSlot(startMin),
        nightApplies: hasNightSurcharge(startMin, house, serviceId),
      });
    }

    return slots;
  }

  function isSlotStillAvailable({
    dateIso,
    startMin,
    durationMin,
    zoneId,
    prepCleanMin = DEFAULT_PREP_MIN,
    pendingBagItems = [],
    house = 'massage',
    specialistsNeeded = 1,
    specialistId = null,
    serviceId = '',
  }) {
    if (typeof startMin !== 'number' || !dateIso || isClosedDate(dateIso)) return false;
    const slots = getAvailableSlots({
      dateIso,
      durationMin,
      zoneId,
      prepCleanMin,
      pendingBagItems,
      house,
      specialistsNeeded,
      specialistId,
      serviceId,
    });
    const match = slots.find((s) => s.startMin === startMin);
    return Boolean(match && match.available);
  }

  function reserveBooking(record) {
    if (!record || !record.dateIso || typeof record.startMin !== 'number') return null;
    const travelMin = record.travelMin ?? getZoneTravelMin(record.zoneId);
    const prepCleanMin = record.prepCleanMin ?? DEFAULT_PREP_MIN;
    const durationMin = record.durationMin || 60;
    const win = computeBlockedWindow({
      startMin: record.startMin,
      durationMin,
      travelMin,
      prepCleanMin,
    });
    const assignedSpecialists = resolveSpecialistIds(record);
    const specialistsNeeded = Math.max(1, Number(record.specialistsNeeded) || 1);

    const entry = {
      id: record.id || `BKG-${Date.now().toString(36).toUpperCase()}`,
      orderId: record.orderId || '',
      house: record.house || 'massage',
      serviceId: record.serviceId || '',
      serviceName: record.serviceName || '',
      dateIso: record.dateIso,
      zoneId: record.zoneId || 'uvero-alto',
      address: record.address || '',
      customerName: record.customerName || '',
      customerPhone: record.customerPhone || '',
      durationMin,
      specialistId: record.specialistId || assignedSpecialists[0] || 'alexa',
      assignedSpecialists,
      specialistsNeeded,
      requiresPartnerCoord: Boolean(record.requiresPartnerCoord),
      depositPercent: Number(record.depositPercent) || 30,
      partnerCode: String(record.partnerCode || '').trim(),
      isNight: Boolean(record.isNight ?? isNightSlot(record.startMin)),
      nightSurchargeUsd: Number(record.nightSurchargeUsd) || 0,
      ...win,
      createdAtIso: new Date().toISOString(),
    };

    const all = loadBookings();
    all.push(entry);
    saveBookings(all);
    return entry;
  }

  function getBookings() {
    return loadBookings();
  }

  function clearAllBookings() {
    saveBookings([]);
  }

  window.MaisonBooking = {
    STORAGE_KEY,
    SCHEDULE_CONFIG,
    SPECIALISTS,
    WORK_START_MIN,
    WORK_END_MIN,
    SLOT_STEP_MIN,
    DEFAULT_PREP_MIN,
    getActiveSpecialists,
    getEligibleSpecialists,
    computeBlockedWindow,
    formatMinutes,
    getDayOfWeek,
    isSunday,
    getScheduleForDate,
    isClosedDate,
    isNightSlot,
    hasNightSurcharge,
    computeNightSurcharge,
    getBookedBlocksForDate,
    getAvailableSlots,
    isSlotStillAvailable,
    reserveBooking,
    getBookings,
    clearAllBookings,
  };
})();
