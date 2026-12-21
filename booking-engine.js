(() => {
  'use strict';

  const STORAGE_KEY = 'amatista_master_bookings_v1';
  const WORK_START_MIN = 9 * 60; // 09:00
  const WORK_END_MIN = 19 * 60;  // 19:00
  const SLOT_STEP_MIN = 30;
  const DEFAULT_PREP_MIN = 15;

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
    return zone ? Number(zone.travelMin) || 30 : 30;
  }

  function computeBlockedWindow({
    startMin,
    durationMin = 60,
    travelMin = 30,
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

  function isSunday(dateIso) {
    if (!dateIso || !/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) return false;
    const [y, m, d] = dateIso.split('-').map(Number);
    return new Date(y, m - 1, d).getDay() === 0;
  }

  function getBookedBlocksForDate(dateIso, pendingBagItems = []) {
    if (!dateIso) return [];
    const blocks = [];

    for (const b of loadBookings()) {
      if (b.dateIso !== dateIso) continue;
      if (typeof b.blockedStart === 'number' && typeof b.blockedEnd === 'number') {
        blocks.push({
          source: 'confirmed',
          id: b.id || '',
          house: b.house || '',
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
        blocks.push({ source: 'confirmed', id: b.id || '', house: b.house || '', ...win });
      }
    }

    if (Array.isArray(pendingBagItems)) {
      for (const item of pendingBagItems) {
        if (item?.kind !== 'appointment' || item.dateIso !== dateIso) continue;
        if (typeof item.startMin !== 'number') continue;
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
        blocks.push({ source: 'bag', id: item.serviceId || '', house: item.house || '', ...win });
      }
    }

    return blocks;
  }

  function getAvailableSlots({ dateIso, durationMin = 60, zoneId = 'punta-cana', prepCleanMin = DEFAULT_PREP_MIN, pendingBagItems = [] }) {
    if (!dateIso || isSunday(dateIso)) return [];
    const travelMin = getZoneTravelMin(zoneId);
    const existing = getBookedBlocksForDate(dateIso, pendingBagItems);
    const slots = [];
    const latestStart = WORK_END_MIN - durationMin;

    for (let startMin = WORK_START_MIN; startMin <= latestStart; startMin += SLOT_STEP_MIN) {
      const cand = computeBlockedWindow({ startMin, durationMin, travelMin, prepCleanMin });
      const conflict = existing.find(
        (b) => cand.blockedStart < b.blockedEnd && cand.blockedEnd > b.blockedStart
      );
      slots.push({
        startMin,
        endMin: cand.endMin,
        blockedStart: cand.blockedStart,
        blockedEnd: cand.blockedEnd,
        label: formatMinutes(startMin),
        available: !conflict,
        conflictReason: conflict ? (conflict.source === 'bag' ? 'in_coffer' : 'booked') : null,
      });
    }

    return slots;
  }

  function isSlotStillAvailable({ dateIso, startMin, durationMin, zoneId, prepCleanMin = DEFAULT_PREP_MIN, pendingBagItems = [] }) {
    if (typeof startMin !== 'number' || !dateIso || isSunday(dateIso)) return false;
    const slots = getAvailableSlots({ dateIso, durationMin, zoneId, prepCleanMin, pendingBagItems });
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

    const entry = {
      id: record.id || `BKG-${Date.now().toString(36).toUpperCase()}`,
      orderId: record.orderId || '',
      house: record.house || 'massage',
      serviceId: record.serviceId || '',
      serviceName: record.serviceName || '',
      dateIso: record.dateIso,
      zoneId: record.zoneId || 'punta-cana',
      address: record.address || '',
      customerName: record.customerName || '',
      customerPhone: record.customerPhone || '',
      durationMin,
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
    WORK_START_MIN,
    WORK_END_MIN,
    SLOT_STEP_MIN,
    DEFAULT_PREP_MIN,
    computeBlockedWindow,
    formatMinutes,
    isSunday,
    getBookedBlocksForDate,
    getAvailableSlots,
    isSlotStillAvailable,
    reserveBooking,
    getBookings,
    clearAllBookings,
  };
})();
