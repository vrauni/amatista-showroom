/* ==========================================================================
   El Diario de Alexa — Artículos Editoriales de Maison Amatista
   Escritos con la voz, criterio técnico y sensibilidad de Alexa.
   ========================================================================== */

const JOURNAL_ARTICLES = [
  {
    id: 'guia-fibras-calidad-cabello',
    category: 'guias',
    categoryLabel: 'Guías de Compra',
    title: 'Guía Real de Alexa: Cabello Humano, Calidades Virgen vs. Remy y Cómo Elegir tu Fibra Ideal',
    subtitle: 'Aprende a calcular el costo por uso real, interpretar la cutícula del cabello y mirar más allá de las etiquetas comerciales.',
    readTime: '7 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/journal-cover.jpg',
    imageAlt: 'Peluca ondulada de cabello humano sobre soporte de lino junto a peine dorado y cristales de amatista en el salón',
    imagePosition: 'center center',
    house: 'hair',
    houseLabel: 'Pelucas',
    featured: true,
    houseFeatured: true,
    recommendedProductId: 'imperial-bodywave',
    recommendation: { kind: 'hair', id: 'imperial-bodywave' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Elegir la peluca perfecta no consiste en buscar un modelo «universalmente mejor», sino en alinear cinco decisiones prácticas con tu rutina diaria: el tipo de fibra, la construcción del gorro, la talla exacta de tu cabeza, la densidad proporcional al largo y el método de sujeción. El error más frecuente al comprar por primera vez es decidir solo por la fotografía del peinado o por el precio de etiqueta, olvidando calcular el costo por uso a lo largo del año, evaluar el clima en el que vives y considerar cuánto tiempo deseas dedicar a peinarla.',
      },
      {
        type: 'paragraph',
        text: 'Como regla general de partida, el cabello humano ofrece el movimiento más realista, tolerancia al calor y mayor durabilidad, pero implica una inversión inicial más alta y requiere lavado, hidratación y estilizado después de cada lavado; en cambio, las pelucas sintéticas brindan comodidad inmediata a menor costo porque mantienen su forma, aunque duran menos y se derriten con herramientas térmicas convencionales. Además, la industria capilar carece de estándares obligatorios para muchas etiquetas comerciales —como los porcentajes exactos de densidad o el supuesto país de origen del cabello—, por lo que aprender a revisar la construcción real de la pieza es la mejor garantía para acertar desde tu primera compra.',
      },
      {
        type: 'heading',
        text: '1. Tipos de fibra: cabello humano, sintético e híbrido',
      },
      {
        type: 'paragraph',
        text: 'La primera elección determina cómo reflejará la luz tu peluca, cuánto durará y qué grado de libertad tendrás para cambiar de peinado. Conviene elegir en función de tu frecuencia de uso, tu presupuesto a 12 meses y la humedad ambiental.',
      },
      {
        type: 'paragraph',
        text: 'Si solo planeas usar la peluca de manera ocasional o para eventos puntuales, una opción sintética estándar suele resultar práctica y económica. Por el contrario, en uso diario intensivo, el roce constante desgasta con rapidez la fibra artificial y puede obligar a comprar varias reposiciones al año, haciendo que una buena peluca de cabello humano resulte mucho más rentable a mediano plazo.',
      },
      {
        type: 'paragraph',
        text: 'El clima también tiene dos caras que conviene conocer. Las fibras sintéticas estándar conservan su peinado intacto en días húmedos o lluviosos gracias a su memoria de forma, mientras que el cabello humano absorbe humedad y requiere reestilizado igual que el cabello biológico. Sin embargo, en climas cálidos y tropicales, la combinación de calor, sudor y fricción en la nuca provoca enredos y frizz irreversibles en el plástico sintético estándar; en cambio, el cabello humano —tratado con cariño— puede lavarse, acondicionarse y recuperar su suavidad original.',
      },
      {
        type: 'table',
        id: 'tbl-fibras',
        caption: 'Tabla 1 · Comparativa práctica de fibras capilares',
        headers: [
          'Tipo de fibra',
          'Rango estimado',
          'Vida útil (uso frecuente)',
          'Calor y tinte',
          'Comportamiento visual',
          'Perfil recomendado',
        ],
        rows: [
          [
            'Cabello humano',
            'US$180–$3,500+ (RD$11,070–RD$215,250+)',
            '12–24+ meses; hasta 2–3 años en bases anudadas a mano en rotación',
            'Total libertad térmica y coloración (según procesamiento previo)',
            'Brillo suave, caída orgánica y movimiento indistinguible',
            'Uso diario, búsqueda de máximo realismo y versatilidad',
          ],
          [
            'Sintética estándar',
            'US$30–$500 (RD$1,845–RD$30,750)',
            '4–6 meses (rango general de 3–9 meses según calidad)',
            'Sin calor (se derrite) y no admite tinte',
            'Ligera, pero bajo luz intensa puede lucir un brillo uniforme',
            'Principiantes, uso ocasional o estilo fijo listo para usar',
          ],
          [
            'Sintética resistente al calor',
            'US$30–$600 (RD$1,845–RD$36,900; mayoría US$100–$600)',
            '2–3 meses si se estiliza con calor frecuente',
            'Calor bajo únicamente (máx. 275 °F / ~135 °C); no admite tinte',
            'Menos brillo artificial; conserva el moldeado tras lavar',
            'Presupuesto accesible con margen para cambios suaves de forma',
          ],
          [
            'Híbrida o mezcla (humano + sintético)',
            'US$50–$1,300 (RD$3,075–RD$79,950; habitual US$300–$700)',
            '6–18 meses',
            'Calor bajo (máx. 275 °F / ~135 °C) con protector térmico; cuidado mixto',
            'Textura cercana a la natural, ligera y con buena retención',
            'Uso frecuente buscando equilibrio entre realismo y rapidez',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Estas cifras reflejan estimaciones de fabricantes y casas especializadas; la duración real siempre depende de tu rotación, el clima y los productos que apliques en casa.',
      },
      {
        type: 'heading',
        text: '2. Calidad del cabello humano: grados reales frente al marketing',
      },
      {
        type: 'paragraph',
        text: 'Dentro del cabello humano existen enormes diferencias de suavidad y envejecimiento que dependen del estado de la cutícula, la capa externa protectora de cada hebra.',
      },
      {
        type: 'checklist',
        title: 'Los tres niveles reales de calidad capilar',
        items: [
          {
            label: 'Cabello Virgen (Virgin Hair)',
            text: 'El nivel más alto: recolectado sin haber pasado jamás por tintes, decoloraciones ni permanentes, manteniendo las cutículas intactas y alineadas en la misma dirección. Admite color, decoloración y calor repetido durante varios años.',
          },
          {
            label: 'Cabello Remy',
            text: 'El estándar mínimo recomendable en una casa seria: todas las cutículas permanecen intactas y orientadas de raíz a punta para evitar que se enganchen y formen nudos. Puede venir virgen o ligeramente teñido en taller.',
          },
          {
            label: 'Cabello Non-Remy (el mito de «100% Human Hair»)',
            text: 'Reúne hebras con cutículas mezcladas en ambas direcciones. Para disimular la aspereza inicial se elimina la cutícula con ácidos y se recubre de silicona; tras los primeros lavados la silicona desaparece y el pelo se reseca y apelmaza en 3 a 6 meses.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'También te recomiendo mirar con criterio los rótulos geográficos como «europeo», «brasileño», «indio» o «mongol». En la industria no existe una certificación oficial que verifique el país de procedencia; en la práctica funcionan como descriptores de textura: el rotulado europeo suele ser más fino y sutil; el asiático presenta hebras más gruesas y firmes; y el brasileño ofrece mayor cuerpo y ligera onda natural. Pregunta siempre si el cabello es 100% Remy o Virgen real y desconfía de etiquetas contradictorias como «mezcla virgen Remy sintética».',
      },
      {
        type: 'quote',
        text: 'Una verdadera pieza de realeza no se mide por un rótulo exótico en la caja, sino por cómo cae al moverte y lo sedosa que sigue después de su décimo lavado.',
        author: 'Alexa · Fundadora de Maison Amatista',
      },
    ],
  },
  {
    id: 'gorros-y-encajes-hd',
    category: 'encaje',
    categoryLabel: 'Encaje & Talla',
    title: 'Encajes HD, Suizo y Francés: El Secreto de una Línea Frontal Indetectable',
    subtitle: 'Comprende cómo se construye el gorro interno y cuál tipo de encaje equilibra mejor invisibilidad y durabilidad para tu ritmo de vida.',
    readTime: '6 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/journal-lace.jpg',
    imageAlt: 'Retrato editorial de mujer luciendo ondas espresso con línea frontal HD Lace transparente y baby hairs naturales',
    imagePosition: 'center 22%',
    house: 'hair',
    houseLabel: 'Pelucas',
    recommendedProductId: 'bob-parisina',
    recommendation: { kind: 'hair', id: 'bob-parisina' },
    blocks: [
      {
        type: 'paragraph',
        text: 'La base interna de la peluca —el gorro o cap— define qué tan realistas lucen la raíz y la línea frontal, cuánta ventilación sentirás durante el día y si existirá roce sobre tu cuero cabelludo.',
      },
      {
        type: 'heading',
        text: 'Construcción del gorro: de lo clásico a lo anudado a mano',
      },
      {
        type: 'table',
        id: 'tbl-gorros',
        caption: 'Tabla 2 · Guía de construcción interna del gorro',
        headers: [
          'Tipo de gorro',
          'Construcción interna',
          'Raya y línea frontal',
          'Ventilación y confort',
          'Nivel',
          'Uso más adecuado',
        ],
        rows: [
          [
            'Estándar / Clásico (Wefted / Capless)',
            'Cortinas cosidas a máquina sobre bandas elásticas abiertas',
            'Raya preestablecida sin efecto cuero cabelludo; suele incluir cardado en coronilla',
            'Muy fresca y ventilada, aunque las costuras pueden rozar pieles sensibles',
            '$',
            'Primeras pelucas, presupuestos ajustados y climas calurosos',
          ],
          [
            'Monofilamento (Parcial, Corona o Completo)',
            'Malla fina y transparente superior con cabello anudado hebra por hebra',
            'Imita piel real en la raya o coronilla; el mono top permite cambiar de raya libremente',
            'Suave al tacto en la zona superior; el resto suele ir cosido a máquina',
            '$$',
            'Adelgazamiento capilar, cambio de raya y cuero cabelludo sensible',
          ],
          [
            'Lace Front (Encaje frontal)',
            'Banda de encaje de oreja a oreja (13×4 o 13×6) o cierres centrales (5×5, 6×6); resto a máquina',
            'Línea frontal indetectable ideal para peinar hacia atrás lejos del rostro',
            'Ventilada en el frente; la parte trasera estructurada aporta firmeza',
            '$$',
            'Uso diario, melenas sueltas o semirrecogidos elegantes',
          ],
          [
            '360 Lace',
            'Encaje anudado a mano en todo el contorno perimetral con centro cosido a máquina',
            'Línea natural tanto en la frente como en la nuca',
            'Ligera en los bordes y elástica en el centro',
            '$$$',
            'Coletas altas y moños pulidos sin el costo de una full lace',
          ],
          [
            'Full Lace / 100% Anudada a mano',
            'Cada hebra se anuda manualmente sobre una base completa de malla suave o encaje',
            'Naturalidad desde cualquier ángulo y caída totalmente libre',
            'Máxima suavidad, ligereza y ausencia de costuras rígidas',
            '$$$$',
            'Pérdida total de cabello, piel hipersensible y recogidos complejos',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Dentro de estas arquitecturas, las pelucas Glueless («Wear and Go») son mis favoritas para el día a día: llegan con el encaje frontal precortado, banda elástica interna, cordones ajustables o peinetas discretas para colocarse en segundos sin pegamento. Al prescindir de adhesivos, protegen tus bordes naturales, evitan irritaciones cutáneas y te permiten retirar la corona cada noche para que dure años. Ten presente también que los cierres T-part son más económicos, pero limitan el peinado a una raya central fija.',
      },
      {
        type: 'heading',
        text: 'Tipos de encaje (lace): invisibilidad frente a resistencia',
      },
      {
        type: 'paragraph',
        text: 'El material del encaje determina el equilibrio entre fundirse de inmediato con tu piel y resistir la tensión o los adhesivos diarios.',
      },
      {
        type: 'table',
        id: 'tbl-encajes',
        caption: 'Tabla 3 · Comparativa de encajes frontales',
        headers: [
          'Tipo de encaje',
          'Transparencia y tono',
          'Durabilidad estimada',
          'Nivel de manejo',
        ],
        rows: [
          [
            'HD Lace (Alta definición / Film lace)',
            'Ultrafino y prácticamente invisible en cualquier tono de piel sin teñir',
            'Delicado: 2–4 semanas con pegamento agresivo diario; hasta ~6 meses con trato cuidadoso',
            'Se funde al instante, pero debe manipularse sin tirones bruscos',
          ],
          [
            'Transparent Lace',
            'Encaje suizo o francés en tono claro neutro; ideal en pieles claras a medias (en piel oscura requiere maquillaje o tinte)',
            'Moderada: 4–6+ semanas con mayor tolerancia al adhesivo que el HD',
            'Intermedio; requiere igualar el tono en pieles medias-oscuras',
          ],
          [
            'Swiss Lace (Encaje suizo)',
            'Suave, transpirable y disponible en varios tonos marrón; la cuadrícula exige un buen fundido',
            'Buena: 6–12+ semanas con manejo correcto; resiste tensión diaria',
            'Excelente equilibrio para uso frecuente',
          ],
          [
            'French Lace (Encaje francés)',
            'Más grueso y ligeramente visible si no se trabaja bien',
            'Alta: 8–12+ semanas por su gran resistencia a tirones',
            'Recomendado si priorizas resistencia activa sobre invisibilidad extrema',
          ],
        ],
      },
      {
        type: 'quote',
        text: 'Si buscas un acabado imposible de detectar bajo luz de día, el HD Lace con banda elástica glueless es la unión más limpia entre comodidad y lujo silencioso.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'talla-densidad-rostro-subtono',
    category: 'encaje',
    categoryLabel: 'Encaje & Talla',
    title: 'Tu Talla Exacta, Densidad Ideal y Color según tu Subtono de Piel',
    subtitle: 'Cómo tomar tus tres medidas en casa, elegir la densidad proporcional al largo y armonizar tonos y cortes con tus facciones.',
    readTime: '8 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/journal-sizing.jpg',
    imageAlt: 'Cinta métrica champán, mechones de prueba en tonos miel y espresso atados con lazo lila, tijeras doradas y cristales de amatista sobre mármol claro',
    imagePosition: 'center center',
    house: 'hair',
    houseLabel: 'Pelucas',
    recommendedProductId: 'miel-balayage',
    recommendation: { kind: 'hair', id: 'miel-balayage' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Muchos casos de inconformidad al estrenar una peluca no se deben a la calidad del cabello, sino a una desproporción entre la talla del gorro, el volumen de la pieza, su largo y el tono frente a la piel.',
      },
      {
        type: 'heading',
        text: 'Cómo medir tu cabeza con precisión',
      },
      {
        type: 'paragraph',
        text: 'Una peluca demasiado grande se desliza hacia atrás y forma bolsas; una demasiado pequeña genera presión en las sienes, dolores de cabeza y levantamiento del encaje. Antes de medir, aplana por completo tu cabello propio (con trenzas pegadas al cráneo o una coleta muy baja) y usa una cinta métrica flexible ajustada sin apretar:',
      },
      {
        type: 'checklist',
        title: 'Las 3 lecturas esenciales',
        items: [
          {
            label: 'Circunferencia',
            text: 'Apoya la cinta en el centro de tu línea frontal natural, llévala por detrás de las orejas, rodea la nuca siguiendo tu crecimiento capilar y regresa a la frente.',
          },
          {
            label: 'De frente a nuca (Front to Nape)',
            text: 'Mide desde el centro de la línea frontal en la frente, pasando por encima de la coronilla, hasta el borde inferior de tu cabello en la nuca.',
          },
          {
            label: 'De oreja a oreja por arriba (Ear to Ear)',
            text: 'Mide desde el punto superior donde nace una oreja, cruzando por la parte más alta de la cabeza, hasta el mismo punto en la oreja contraria.',
          },
        ],
      },
      {
        type: 'table',
        id: 'tbl-tallas',
        caption: 'Tabla 4 · Referencia estándar de tallas de gorro',
        headers: [
          'Talla',
          'Circunferencia aprox.',
          'Frente a nuca',
          'Oreja a oreja (coronilla)',
          'Referencia habitual',
        ],
        rows: [
          [
            'Petite (Pequeña)',
            '51–54 cm (20–21.25 in)',
            '32–34.5 cm (12.5–13.5 in)',
            '30.5–33 cm (12–13 in)',
            'Cabezas pequeñas o de contorno fino',
          ],
          [
            'Average (Mediana)',
            '54–57 cm (21.25–22.5 in)',
            '34.5–37.5 cm (13.5–14.75 in)',
            '32–34.3 cm (12.5–13.5 in)',
            'Talla estándar (cubre cerca del 90% de las clientas)',
          ],
          [
            'Large (Grande)',
            '57–60 cm (22.5–24 in)',
            '37.8–39.4 cm (14.8–15.5 in)',
            '34–35.6 cm (13.4–14 in)',
            'Cabezas amplias o cabello propio muy abundante debajo',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Dos advertencias clave: aunque las correas elásticas traseras permiten ajustar alrededor de 2.5 cm (1 pulgada) en la nuca, nunca compres una talla menor confiando en que «cederá» con el uso. Además, las tallas varían ligeramente entre talleres, por lo que conviene elegir la talla superior si alguna lectura —como frente a nuca— supera el rango mediano.',
      },
      {
        type: 'heading',
        text: 'Densidad proporcional al largo y textura',
      },
      {
        type: 'paragraph',
        text: 'El cabello humano biológico promedio oscila entre 100% y 120% de densidad. Cada taller maneja criterios propios, por lo que conviene usar el porcentaje como guía de volumen visual en relación al largo.',
      },
      {
        type: 'table',
        id: 'tbl-densidad',
        caption: 'Tabla 5 · Densidades recomendadas según tu largo y ocasión',
        headers: [
          'Densidad',
          'Aspecto general',
          'Largos proporcionados',
          'Situación ideal',
        ],
        rows: [
          [
            '60%–110% (Extra ligera / Ligera)',
            'Fina y aireada; deja entrever ligeramente el cuero cabelludo',
            'Cortes cortos menores de 30 cm (12 in)',
            'Pérdida médica capilar, cabello muy fino o acabado ultra ligero',
          ],
          [
            '120%–130% (Natural)',
            'Similar a una melena natural sana en un buen día',
            'Cortes medios de 30–35 cm (12–14 in) y coletas bajas',
            'Principiantes, oficina y uso diario discreto',
          ],
          [
            '150% (Media-llena)',
            'Volumen equilibrado de peluquería recién peinada',
            'Largos medios-largos de 40–50 cm (16–20 in)',
            'La opción más versátil y segura para la mayoría',
          ],
          [
            '180% (Completa / Pesada)',
            'Abundante, con cuerpo y presencia llamativa',
            'Melenas largas de 50–60 cm (20–24 in)',
            'Eventos especiales, fotografía y estilos con gran cuerpo',
          ],
          [
            '200%–250%+ (Extra pesada)',
            'Volumen extremo de impacto editorial',
            'Extra largas de 65–75 cm (26–30 in)',
            'Escenario, sesiones editoriales y looks dramáticos',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Para conocer tu volumen habitual, mide tu coleta recogida en la coronilla: menos de 5 cm (2 in) sugiere 80%–130%; entre 5 y 10 cm (2–4 in), 130%–150%; y más de 10 cm (4 in), 150%–200%. Recuerda cuatro reglas de oro: a mayor largo necesitas mayor densidad para evitar puntas pobres; los rizos aportan volumen propio (un rizado al 180% luce muy lleno); el planchado hace ver el cabello más fino; y un estilista siempre puede entresacar volumen de una pieza densa, pero no añadir hebras a una escasa.',
      },
      {
        type: 'heading',
        text: 'Textura, subtono de piel y armonía facial',
      },
      {
        type: 'paragraph',
        text: 'Las texturas abarcan desde el lacio cristalino (Silky Straight) y los alisados con textura natural (Yaki y Kinky Straight), hasta ondas amplias (Body Wave, Loose Wave), ondas efecto húmedo (Water Wave) y rizos definidos (Deep Wave, Deep Curly, Kinky Curly). Si vas a mezclar parte de tu cabello frontal (leave-out), iguala la textura con tu pelo ya estilizado; y recuerda jamás cepillar rizos cerrados en seco para evitar frizz.',
      },
      {
        type: 'paragraph',
        text: 'Para iluminar el rostro, identifica tu subtono bajo luz del día observando tus venas en la muñeca, si te favorece más la plata o el oro, o sosteniendo una hoja blanca junto al rostro: las pieles frías (venas azuladas/moradas, reflejos rosados) brillan con rubios ceniza o platino, castaños fríos, negro intenso y borgoña; las pieles cálidas u oliva (venas verdosas, reflejos dorados) resplandecen con miel, chocolate, caramelo, avellana y cobrizos; y las neutras admiten casi toda la paleta. En caso de duda, los tonos multidimensionales con raíz sombreada suavizan los rasgos mucho más que un color sólido plano.',
      },
      {
        type: 'paragraph',
        text: 'Finalmente, armoniza el corte con tus facciones: los rostros ovalados admiten casi todo, luciendo espectaculares con cortes bob en capas; los redondos se estilizan evitando volumen pesado junto a las mejillas; los alargados equilibran la verticalidad con ondas en capas y flequillos cortina (evitando lacios largos y rayas centrales planas); los cuadrados suavizan la mandíbula evitando cortes despuntados demasiado rectos; los de forma corazón lucen ideales desde la altura del mentón hacia abajo; y en rostros diamante o pera evaluamos juntas las proporciones entre frente, pómulos y mandíbula durante tu asesoría.',
      },
      {
        type: 'quote',
        text: 'Cuando el tono respeta la luz natural de tu piel y el largo acompaña tus hombros, nadie nota la peluca: solo notan tu presencia.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'personalizacion-fijacion-autenticidad',
    category: 'personalizacion',
    categoryLabel: 'Personalización',
    title: 'Personalización de Alta Costura: Fijación, Autenticidad y el Orden Exacto para Trabajar tu Encaje',
    subtitle: 'Desde qué usar debajo para proteger tus bordes hasta cómo verificar cabello humano real y personalizar nudos y encaje sin arruinar tu pieza.',
    readTime: '6 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/journal-custom.jpg',
    imageAlt: 'Retrato editorial de mujer luciendo peluca Bone Straight negro azabache con raya central pulida y encaje fundido invisible',
    imagePosition: 'center 22%',
    house: 'hair',
    houseLabel: 'Pelucas',
    recommendedProductId: 'seda-straight',
    recommendation: { kind: 'hair', id: 'seda-straight' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Lo que colocas entre tu cuero cabelludo y la peluca es tan importante como la peluca misma para disfrutar horas de confort sin tensión ni calor excesivo.',
      },
      {
        type: 'heading',
        text: 'Preparación interna: gorros protectores y bandas de agarre',
      },
      {
        type: 'paragraph',
        text: 'El gorro protector (wig cap) aplana tu cabello propio, mientras la banda de agarre (wig grip) añade fricción para fijar sin pegamento. Los gorros de nailon son finos pero retienen calor; los de malla ventilan muy bien melenas densas; y los de bambú o algodón sobresalen por suavidad en pieles sensibles. Si buscas sujeción sin adhesivos, la banda de terciopelo (con panel frontal de encaje) resulta muy amable sobre cabello propio, y la de silicona se adhiere sobre piel con poco o ningún cabello resistiendo mejor el sudor. Evita apilar gorros gruesos junto con bandas apretadas para prevenir abultamientos frontales o dolor de cabeza.',
      },
      {
        type: 'heading',
        text: 'Glueless, cinta adhesiva o pegamento líquido',
      },
      {
        type: 'paragraph',
        text: 'Una base Glueless bien tallada con banda interna y peinetas es la vía más sana para tus bordes y la más rápida de poner y retirar. Si prefieres refuerzo en días largos, la cinta adhesiva (wig tape) ofrece aplicación limpia en 30–60 minutos con menos residuos (evita agua y ejercicio intenso las primeras 48 horas). El pegamento líquido (wig glue) brinda máxima resistencia al agua —las fórmulas a base de agua irritan menos que las de solvente—; realiza siempre una prueba de parche en el antebrazo esperando 24 horas tras retirar una gota seca, y al instalar espera de 7 a 10 minutos a que se vuelva pegajoso antes de asentar el encaje.',
      },
      {
        type: 'heading',
        text: 'Verificación no destructiva al recibir tu pieza',
      },
      {
        type: 'paragraph',
        text: 'Antes de cortar etiquetas o encaje (acción que anula garantías y cambios), comprueba la autenticidad sin dañar la corona: observa el brillo suave bajo luz natural (nunca un reflejo plástico uniforme), desliza los dedos de raíz a puntas y viceversa, sumerge un par de hebras sueltas en agua (el cabello real absorbe humedad y suele hundirse poco a poco) y prueba calor moderado en un mechón oculto. Solo como prueba definitiva en una pieza que no devolverás, puedes quemar 2 o 3 hebras de la nuca —jamás del encaje— sobre superficie no inflamable: el cabello humano arde lento con olor a pelo quemado y deja ceniza quebradiza; el sintético se funde en bolita dura con olor plástico.',
      },
      {
        type: 'steps',
        title: 'Orden estricto para personalizar un frontal de cabello humano',
        items: [
          {
            step: '01',
            title: 'Decolorar los nudos (solo en tonos oscuros)',
            text: 'Voltea el encaje del revés sobre maniquí sujetando el cabello con pinzas. Mezcla polvo decolorante y oxidante de 20 volúmenes (proporción 1:1 o 1:2) hasta lograr una pasta muy espesa tipo glaseado para que no traspase y manche las raíces de naranja. Da toques suaves sin presionar, revisa cada 10 minutos (15–30 min para principiantes; nunca pases de 45 min), enjuaga con el encaje mirando hacia abajo y lava con champú sin sulfatos. En HD lace ultrafino, déjalo en manos profesionales.',
          },
          {
            step: '02',
            title: 'Depilar la línea frontal (Plucking)',
            text: 'Hazlo siempre después de decolorar y lavar para trabajar sobre el cabello asentado. Con la pieza húmeda sobre maniquí, retira muy pocas hebras a la vez en zigzag a lo largo del primer centímetro y sienes, deteniéndote cuando aún luzca ligeramente llena.',
          },
          {
            step: '03',
            title: 'Cortar el encaje',
            text: 'Peina todo el cabello hacia atrás con pinzas y usa tijeras pequeñas bien afiladas desde el centro de la frente hacia cada oreja con microcortes curvos, dejando siempre de 3 a 5 mm de encaje delante de los nudos para evitar que se deshilache.',
          },
        ],
      },
    ],
  },
  {
    id: 'ritual-diario-mantenimiento',
    category: 'cuidados',
    categoryLabel: 'Cuidados & Bienestar',
    title: 'El Ritual Diario: Qué Hacer y Qué Evitar para que tu Corona Luzca Nueva por Años',
    subtitle: 'Guía clara de mantenimiento, lavado, calor y almacenamiento para multiplicar la vida útil de tu peluca.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/journal-ritual.jpg',
    imageAlt: 'Bolsa de satén champán, elixir botánico sin sulfatos, peine ancho y cristales amatista sobre mármol claro',
    imagePosition: 'center center',
    house: 'hair',
    houseLabel: 'Pelucas',
    recommendedProductId: 'rizos-amatista',
    recommendation: { kind: 'hair', id: 'rizos-amatista' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Un mantenimiento constante y sin prisas multiplica la vida útil de cualquier pieza y conserva intacta esa suavidad de estreno desde el primer día hasta el último.',
      },
      {
        type: 'dosDonts',
        dosTitle: 'Lo que SÍ debes hacer',
        dos: [
          {
            title: 'Lavar con agua tibia o fría',
            text: 'Sumerge la peluca unos 5 minutos en un recipiente limpio y desliza la espuma suavemente hacia abajo sin frotar ni retorcer.',
          },
          {
            title: 'Usar fórmulas acordes a tu fibra',
            text: 'En cabello humano emplea champú suave sin sulfatos y acondicionador hidratante; en sintéticas utiliza productos específicos para fibra sintética (o agua tibia con mínima gota de jabón suave) y espray acondicionador ligero.',
          },
          {
            title: 'Respetar los límites de temperatura',
            text: 'Aplica siempre protector térmico antes de usar planchas o rizadores en cabello humano y no superes nunca los 275 °F (~135 °C) en fibras sintéticas resistentes al calor o híbridas.',
          },
          {
            title: 'Desenredar siempre de puntas a raíz',
            text: 'Trabaja con tus dedos o un peine de dientes anchos desde abajo hacia arriba para no aflojar jamás los nudos del encaje.',
          },
          {
            title: 'Guardar en maniquí o bolsa de satén',
            text: 'Retira tu pieza glueless antes de dormir y resguárdala en un soporte que mantenga el encaje plano, lejos del sol directo y de fuentes de calor.',
          },
        ],
        dontsTitle: 'Lo que debes evitar siempre',
        donts: [
          {
            title: 'Sumergir pelucas sintéticas en agua caliente',
            text: 'Deforma la estructura elástica del gorro, apelmaza las fibras y borra irreversiblemente los rizos moldeados de fábrica.',
          },
          {
            title: 'Aplicar suavizante de ropa (fabric softener)',
            text: 'Lejos de hidratar fibras sintéticas, deja residuos grasos que arruinan su movimiento y caída natural.',
          },
          {
            title: 'Tirar en seco de cintas o pegamentos',
            text: 'Disuelve siempre los adhesivos con removedor aceitoso o paño tibio antes de despegar con calma para proteger tu piel y no rasgar el encaje.',
          },
          {
            title: 'Dormir descubierta o guardarla doblada',
            text: 'La fricción contra la almohada enreda severamente la nuca y aplastar la peluca en un cajón deforma su gorro.',
          },
          {
            title: 'Exponer al sol intenso o decolorar de más',
            text: 'El sol directo oxida y destiñe el color con el tiempo, y el exceso químico vuelve quebradizas las hebras al no recibir nutrientes de una raíz viva.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Tratar tu peluca con la delicadeza con la que cuidas una prenda de seda es el secreto para que conserve su brillo espejo año tras año.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'pelucas-medicas-protesis-craneales',
    category: 'cuidados',
    categoryLabel: 'Cuidados & Bienestar',
    title: 'Belleza con Empatía: Guía de Pelucas Médicas y Prótesis Craneales',
    subtitle: 'Qué buscar en una base pensada para cuero cabelludo sensible tras quimioterapia o alopecia y cómo orientarte con las aseguradoras.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/journal-empathy.jpg',
    imageAlt: 'Retrato editorial de mujer luciendo un bob chocolate liviano de cabello natural junto a la luz suave de ventana y cortinas lila',
    imagePosition: 'center 26%',
    house: 'hair',
    houseLabel: 'Pelucas',
    recommendedProductId: 'bob-parisina',
    recommendation: { kind: 'hair', id: 'bob-parisina' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Cuando la caída del cabello responde a quimioterapia, radioterapia, alopecia areata o totalis, lupus, quemaduras o tricotilomanía, las prioridades de diseño cambian por completo respecto a una peluca estética convencional.',
      },
      {
        type: 'paragraph',
        text: 'Una peluca estándar está diseñada para apoyarse sobre cabello propio que amortigua las costuras, mientras que una prótesis craneal médica se construye específicamente para descansar en contacto directo con un cuero cabelludo desnudo, delicado y en ocasiones hipersensible.',
      },
      {
        type: 'heading',
        text: 'Arquitectura ideal para piel sensible',
      },
      {
        type: 'checklist',
        title: 'Detalles constructivos que marcan la diferencia',
        items: [
          {
            label: 'Bases 100% anudadas a mano (Hand-Tied)',
            text: 'Permiten que cada hebra se mueva con ligereza absoluta y eliminan costuras internas rígidas que puedan irritar o generar presión.',
          },
          {
            label: 'Monofilamento suave y transpirable',
            text: 'Imita la apariencia natural del cuero cabelludo en la coronilla y ofrece ventilación continua sin fricción.',
          },
          {
            label: 'Silicona o poliuretano (PU) médico hipoalergénico',
            text: 'Ayuda a que la prótesis se adhiera con suavidad mediante el calor corporal sobre cuero cabelludo sin cabello, evitando pegamentos agresivos.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Documentación y orientación sobre reembolsos médicos',
      },
      {
        type: 'paragraph',
        text: 'En países con aseguradoras privadas como Estados Unidos, algunos planes reembolsan parcial o totalmente estas piezas como equipo médico duradero cuando tu médico emite una prescripción explícita para «Cranial Prosthesis» —evitando el término «wig»—, acompañada del código diagnóstico (ICD), una carta de necesidad médica y códigos de facturación como HCPCS A9282 (o S8095 / L8499 según póliza).',
      },
      {
        type: 'paragraph',
        text: 'No obstante, incluir estos códigos no garantiza automáticamente el reembolso y diversos planes (como Medicare Original o pérdidas por envejecimiento común) excluyen el beneficio, por lo que te recomiendo confirmar siempre las condiciones previas directamente con tu aseguradora antes de realizar la compra; en nuestro salón con gusto emitimos recibos detallados con la redacción adecuada siempre que lo necesites.',
      },
      {
        type: 'quote',
        text: 'En cada etapa de tu vida mereces mirarte al espejo y reconocerte con serenidad, dignidad y suavidad.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'masajes-elegir-ritual-presion',
    house: 'massage',
    houseLabel: 'Masajes',
    category: 'guias',
    categoryLabel: 'Guías de Spa',
    title: 'Cómo Elegir tu Masaje Ideal: Relajante, Descontracturante, Piedras Calientes, Drenaje o en Pareja',
    subtitle: 'Compara presión, duración y beneficios reales para reservar el ritual exacto que tu cuerpo necesita sin salir de casa.',
    readTime: '6 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-massage.jpg',
    imageAlt: 'Ambiente privado de spa en casa con aceites botánicos tibios, toallas de lino marfil y luz suave de velas',
    imagePosition: 'center 25%',
    houseFeatured: true,
    recommendation: { kind: 'service', id: 'massage-relax' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Reservar un masaje a domicilio debería sentirse tan sencillo como elegir el descanso que te mereces después de una semana intensa o un vuelo largo a Punta Cana. El error más común es pedir «uno relajante» cuando el cuello lleva semanas cargado, o elegir presión fuerte esperando un drenaje suave que libere pesadez.',
      },
      {
        type: 'paragraph',
        text: 'En Amatista Massage trabajamos cinco rituales pensados para responder a necesidades físicas distintas. Aquí te dejo mi guía directa para acertar con tu primera reserva, tanto en presión como en duración.',
      },
      {
        type: 'table',
        id: 'tbl-masajes-comparativa',
        caption: 'Tabla 1 · Comparativa de rituales a domicilio Amatista Massage',
        headers: [
          'Ritual',
          'Presión habitual',
          'Duración',
          'Enfoque principal',
          'Perfil ideal',
        ],
        rows: [
          [
            'Masaje Relajante Amatista',
            'Suave a media',
            '60 o 90 min',
            'Calmar el sistema nervioso y mejorar el descanso',
            'Estrés diario, insomnio o primer masaje en casa',
          ],
          [
            'Descontracturante Profundo',
            'Media a firme',
            '60 o 90 min',
            'Espalda alta, cuello, hombros y nudos musculares',
            'Tensión acumulada, postura de oficina o entrenamiento',
          ],
          [
            'Piedras Calientes',
            'Media envolvente',
            '75 min',
            'Calor terapéutico de basalto y aromaterapia lavanda-sándalo',
            'Sensación de frío muscular, rigidez y desconexión profunda',
          ],
          [
            'Drenaje Linfático / Bienestar',
            'Muy suave y rítmica',
            '60 o 90 min',
            'Retención de líquidos, circulación y ligereza corporal',
            'Piernas cansadas, vuelos recientes o hinchazón por calor',
          ],
          [
            'Ritual en Pareja',
            'Personalizable',
            '60 o 90 min',
            'Sesión secuencial privada para dos en casa o villa',
            'Aniversarios, descanso de fin de semana o escapada en Zona Este',
          ],
        ],
      },
      {
        type: 'heading',
        text: '¿60, 75 o 90 minutos? Cómo elegir tu duración',
      },
      {
        type: 'paragraph',
        text: 'Una sesión de 60 minutos trabaja muy bien el cuerpo completo cuando no hay un foco muy crónico, o permite concentrarse en espalda, cuello y piernas. Si llevas tensión acumulada en hombros y además deseas bajar el ritmo mental, 90 minutos cambia por completo la experiencia: hay tiempo para soltar cada zona sin apuro. Las Piedras Calientes duran 75 minutos porque el calor necesita pausas medidas para penetrar el tejido con seguridad.',
      },
      {
        type: 'checklist',
        title: 'Qué lleva Alexa a tu domicilio en cada sesión',
        items: [
          {
            label: 'Camilla profesional acolchada y desinfectada',
            text: 'Estructura estable con soporte facial ergonómico, lista para instalarse en una habitación ventilada o sala tranquila.',
          },
          {
            label: 'Lino de spa limpio y exclusivo por cita',
            text: 'Sábanas suaves y toallas frescas renovadas para cada visita.',
          },
          {
            label: 'Aceites botánicos tibios y aromaterapia',
            text: 'Fórmulas satinadas de absorción cómoda con notas de lavanda y sándalo que dejan la piel nutrida sin sensación pesada.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'El mejor masaje no es el que duele más, sino el que devuelve tu respiración a un ritmo tranquilo desde los primeros diez minutos.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'masaje-nocturno-preparacion-hogar',
    house: 'massage',
    houseLabel: 'Masajes',
    category: 'rituales',
    categoryLabel: 'Rituales en Casa',
    title: 'Cómo Preparar tu Espacio para un Masaje en Casa y Cómo Funciona el Horario Nocturno',
    subtitle: 'Pasos simples para convertir tu habitación o villa en cabina privada, además de zonas desde Uvero Alto y tarifa nocturna (+20%).',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/massage-stones.jpg',
    imageAlt: 'Piedras de basalto tibias alineadas junto a aceite botánico aromático y toalla enrollada sobre lino neutro',
    imagePosition: 'center center',
    recommendation: { kind: 'service', id: 'massage-stones' },
    blocks: [
      {
        type: 'paragraph',
        text: 'La ventaja de recibir tu masaje en casa es que, al terminar, no tienes que manejar ni volver al tráfico: pasas directo de la camilla a tu cama o a un vaso de agua tibia. Para que ese efecto sea total, basta con preparar tres detalles sencillos antes de que llegue Alexa.',
      },
      {
        type: 'steps',
        title: 'Tu habitación lista en 3 pasos',
        items: [
          {
            step: '01',
            title: 'Despeja un área de aproximadamente 2 × 2.5 metros',
            text: 'Es el espacio ideal para desplegar la camilla y moverse cómodamente alrededor. Mantén el aire acondicionado o ventilador en temperatura suave (ni frío intenso ni calor sofocante).',
          },
          {
            step: '02',
            title: 'Baja la luz y silencia notificaciones',
            text: 'Cortinas cerradas o una lámpara cálida ayudan a que tu mente suelte alerta desde el minuto uno. Si deseas música de fondo, una lista instrumental tranquila hace maravillas.',
          },
          {
            step: '03',
            title: 'Ten un vaso de agua y facilita el acceso',
            text: 'Hidratarte antes y después apoya la recuperación muscular. Si resides en residencial o villa cerrada (Bávaro, Cap Cana, Vista Cana o Cocotal), comparte las notas de garita y parqueo al reservar.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Horarios, traslados desde Uvero Alto y tarifa nocturna (+20%)',
      },
      {
        type: 'paragraph',
        text: 'Atendemos de lunes a viernes de 6:00 PM a 11:30 PM y sábados y domingos de 9:00 AM a 11:30 PM. En masajes que inician a partir de las 7:00 PM se aplica automáticamente un recargo del +20% por horario nocturno, visible en el resumen antes de pagar tu depósito del 30%. El traslado se calcula desde nuestra base en Uvero Alto (Uvero Alto/Macao incluido US$0, Bávaro/Friusa +US$20, Verón/Vista Cana +US$25, Higüey +US$30, Punta Cana/Cap Cana +US$40 y La Romana/Bayahíbe +US$65), bloqueando también el tiempo de ida y vuelta en la agenda.',
      },
      {
        type: 'dosDonts',
        dosTitle: 'Lo que SÍ te recomiendo',
        dos: [
          {
            title: 'Darte una ducha tibia previa',
            text: 'Relaja los poros, limpia cremas espesas o protector solar y permite que los aceites botánicos se absorban mejor.',
          },
          {
            title: 'Avisar tu intensidad ideal desde el inicio',
            text: 'Si prefieres presión suave, media o firme —o si una zona te molesta—, decírmelo en tiempo real asegura una sesión impecable.',
          },
          {
            title: 'Guardar 20 minutos libres después',
            text: 'Levantarte despacio, beber agua y evitar pantallas intensas prolonga el descanso nocturno.',
          },
        ],
        dontsTitle: 'Qué evitar antes o después',
        donts: [
          {
            title: 'Comer muy pesado justo antes',
            text: 'Deja pasar al menos 60 a 90 minutos tras una comida abundante para recostarte boca abajo con total comodidad.',
          },
          {
            title: 'Programar ejercicio intenso inmediatamente después',
            text: 'Tu musculatura queda relajada; el entrenamiento fuerte conviene dejarlo para el día siguiente.',
          },
          {
            title: 'Olvidar indicar notas de acceso en villas',
            text: 'Confirmar acceso de seguridad evita retrasos y protege tu tiempo completo en camilla.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Cuando el silencio es tuyo y el lino ya está listo, la noche entera cambia de ritmo.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'masaje-seguridad-contraindicaciones',
    house: 'massage',
    houseLabel: 'Masajes',
    category: 'cuidados',
    categoryLabel: 'Cuidados & Bienestar',
    title: 'Masaje Seguro en Casa: Contraindicaciones, Embarazo y Qué Avisar Antes de tu Cita',
    subtitle: 'Una sesión de bienestar responsable empieza escuchando a tu cuerpo. Revisa cuándo adaptar presión, evitar calor o posponer tu cita.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-massage.jpg',
    imageAlt: 'Espacio luminoso y sereno de masaje terapéutico a domicilio preparado con lino limpio',
    imagePosition: 'center 45%',
    recommendation: { kind: 'service', id: 'massage-lymphatic' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Aunque el masaje es una de las herramientas más nobles para soltar estrés y fatiga muscular, existen situaciones médicas y etapas específicas donde debemos adaptar la técnica, reducir la temperatura o posponer la visita hasta recibir el visto bueno de tu médico.',
      },
      {
        type: 'table',
        id: 'tbl-masaje-seguridad',
        caption: 'Tabla 2 · Guía rápida de seguridad antes de reservar',
        headers: [
          'Situación',
          'Recomendación',
          'Qué ritual conviene o evitar',
          'Nota para tu reserva',
        ],
        rows: [
          [
            'Fiebre o infección activa',
            'Posponer cita',
            'Evitar todo tipo de masaje hasta recuperarte',
            'Reprogramamos con calma al mejorar',
          ],
          [
            'Lesión aguda, hematoma o cirugía reciente',
            'Consultar médico / evitar zona',
            'Evitar presión profunda y piedras calientes en el área',
            'Anota fecha aproximada y zona exacta',
          ],
          [
            'Embarazo',
            'Adaptación especializada',
            'Evitar presión abdominal y calor intenso; preferir técnicas muy suaves con aprobación médica',
            'Indica semanas de embarazo en tus notas',
          ],
          [
            'Varices marcadas o inflamación venosa',
            'Evitar presión directa',
            'Omitir maniobras profundas sobre la zona sensible',
            'Señálalo para trabajar suavemente alrededor',
          ],
          [
            'Quemaduras solares recientes (playa)',
            'Esperar a que ceda el enrojecimiento',
            'Evitar aceites calientes, fricción y piedras de basalto',
            'En clima tropical, avisa antes de tu visita',
          ],
        ],
      },
      {
        type: 'checklist',
        title: 'Qué compartir en las notas de bienestar al agendar',
        items: [
          {
            label: 'Zonas de enfoque y áreas sensibles',
            text: 'Por ejemplo: «tensión en trapecios y cuello», «evitar pie derecho» o «prefiero no trabajar cuero cabelludo».',
          },
          {
            label: 'Alergias cutáneas o sensibilidad aromática',
            text: 'Si tu piel reacciona a fragancias o aceites esenciales, puedo usar una base neutra mucho más suave.',
          },
          {
            label: 'Condiciones de salud relevantes',
            text: 'Presión arterial no controlada, embarazo, problemas circulatorios o cirugías recientes se comparten en confidencialidad para cuidar tu seguridad.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Cuidar de ti con rigor es parte del lujo: cuando sabemos qué evitar, el descanso es verdaderamente reparador.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'pestanas-clasicas-hibridas-volumen-lifting',
    house: 'lashes',
    houseLabel: 'Pestañas',
    category: 'guias',
    categoryLabel: 'Guías de Mirada',
    title: 'Clásicas, Híbridas, Volumen Ruso o Lash Lift: Qué Elegir Según tu Ojo y Estilo de Vida',
    subtitle: 'Una guía visual y práctica para decidir entre fibras de seda o lifting con queratina sin sobrecargar tus pestañas naturales.',
    readTime: '6 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-lashes.jpg',
    imageAlt: 'Retrato editorial destacando pestañas de seda suaves e híbridas de acabado natural',
    imagePosition: 'center 24%',
    houseFeatured: true,
    recommendation: { kind: 'service', id: 'lashes-hybrid' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Un buen set de pestañas no debe verse pesado ni obligarte a cambiar tu esencia. La clave está en elegir el diseño que respete el grosor de tu pestaña natural, armonice con la forma de tu ojo y se adapte a tu rutina real (oficina, playa, gimnasio o eventos).',
      },
      {
        type: 'table',
        id: 'tbl-pestanas-estilos',
        caption: 'Tabla 3 · Comparativa de servicios Amatista Lashes',
        headers: [
          'Servicio',
          'Técnica',
          'Efecto visual',
          'Duración cita',
          'Retoque sugerido',
        ],
        rows: [
          [
            'Clásicas Seda',
            '1 extensión por 1 pestaña natural',
            'Elegancia limpia tipo rímel perfecto',
            '90 min',
            'Cada 2–3 semanas',
          ],
          [
            'Híbridas Atelier',
            'Mezcla de clásicas + abanicos suaves',
            'Textura editorial con densidad equilibrada',
            '105 min',
            'Cada 2–3 semanas',
          ],
          [
            'Volumen Ruso Suave',
            'Abanicos ligeros hechos a mano',
            'Marco expresivo, esponjoso y liviano',
            '120 min',
            'Cada 2–3 semanas',
          ],
          [
            'Lash Lift + Tinte',
            'Curvatura y queratina sobre tu pestaña',
            'Mirada despierta 100% tuya sin extensiones',
            '60 min',
            'Cada 6–8 semanas',
          ],
          [
            'Retoque 2–3 Semanas',
            'Higiene profunda + reposición',
            'Simetría y frescura del set vigente',
            '60 min',
            'Según ciclo natural',
          ],
        ],
      },
      {
        type: 'heading',
        text: 'Armonía con la forma de tu ojo',
      },
      {
        type: 'checklist',
        title: 'Diseños que favorecen sin exagerar',
        items: [
          {
            label: 'Ojos almendrados',
            text: 'Prácticamente cualquier mapa favorece; el estilo Cat Eye suave alarga la mirada con mucha elegancia.',
          },
          {
            label: 'Ojos redondos o grandes',
            text: 'Un diseño abierto ligeramente más largo hacia el centro-exterior equilibra y estiliza sin «abrir» de más.',
          },
          {
            label: 'Ojos encapuchados o pequeños',
            text: 'Las curvas más definidas (como C+ o D suave) despejan el párpado móvil y levantan visualmente la mirada.',
          },
          {
            label: 'Si tienes ojos sensibles o usas poco maquillaje',
            text: 'Las Clásicas Seda o el Lash Lift + Tinte ofrecen un acabado impecable y ultraligero desde el primer día.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Cuando la curvatura y el largo respetan tu pestaña natural, nadie pregunta dónde te pusiste extensiones: solo dicen que te ves descansada.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'pestanas-retencion-clima-tropical-higiene',
    house: 'lashes',
    houseLabel: 'Pestañas',
    category: 'cuidados',
    categoryLabel: 'Cuidados & Retención',
    title: 'Cómo Hacer que tus Pestañas Duren Más en Punta Cana: Higiene, Playa y Primeras 24 Horas',
    subtitle: 'La humedad, el salitre y los aceites faciales afectan el adhesivo. Sigue esta rutina sencilla para conservar tu set lleno y sano.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-lashes.jpg',
    imageAlt: 'Mirada definida con extensiones de pestañas de seda limpias y separadas en luz natural',
    imagePosition: 'center 48%',
    recommendation: { kind: 'service', id: 'lashes-refill' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Vivir o vacacionar en el Caribe tiene sus reglas para la retención de pestañas. El sudor, la brisa salina, los protectores solares y las cremas ricas en aceite pueden debilitar el adhesivo si no se limpian con cuidado. Paradójicamente, el error número uno es evitar lavarlas por miedo a que se caigan.',
      },
      {
        type: 'steps',
        title: 'Baño de pestañas diario en 30 segundos',
        items: [
          {
            step: '01',
            title: 'Aplica espuma limpiadora libre de aceites',
            text: 'Con los ojos cerrados, deposita una pequeña nube sobre el párpado y desliza suavemente con brocha blanda en dirección al crecimiento.',
          },
          {
            step: '02',
            title: 'Enjuaga con agua fresca sin presión',
            text: 'Evita el chorro directo de la ducha; usa tus manos o agua tibia-fresca para retirar todo rastro de sal, sudor o maquillaje.',
          },
          {
            step: '03',
            title: 'Seca a toquecitos y cepilla al secar',
            text: 'Presiona sin frotar con papel suave o paño sin pelusa. Cuando estén completamente secas, péinalas una vez hacia arriba con tu cepillito limpio.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Lo que protege tu retención',
        dos: [
          {
            title: 'Lavar tras playa o piscina',
            text: 'El agua salada y el cloro dejan residuos secos que endurecen la base; un enjuague suave con agua limpia al volver marca toda la diferencia.',
          },
          {
            title: 'Dormir boca arriba o en funda de satén',
            text: 'Reduce la fricción mecánica en los extremos exteriores, que suelen ser los primeros en perder densidad.',
          },
          {
            title: 'Agendar tu retoque entre 2 y 3 semanas',
            text: 'Llevar al menos un 40%–50% del set permite trabajar un mantenimiento rápido y conservar la salud de tu pestaña natural.',
          },
        ],
        dontsTitle: 'Hábitos que acortan la vida del set',
        donts: [
          {
            title: 'Desmaquillantes bifásicos o aceites en la zona ocular',
            text: 'Los aceites y mantecas ablandan el punto de unión del adhesivo y provocan desprendimiento prematuro.',
          },
          {
            title: 'Vapor intenso en las primeras 24 horas',
            text: 'Evita saunas, duchas muy calientes o contacto prolongado con humedad extrema justo después de la aplicación.',
          },
          {
            title: 'Tirar, frotar o arrancar extensiones',
            text: 'Siempre retíralas de forma profesional para no debilitar tu folículo natural.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Unas pestañas limpias cada noche no solo se ven más esponjosas: literalmente duran más semanas sobre tu mirada.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'unas-manicura-rusa-soft-gel-acrilico',
    house: 'nails',
    houseLabel: 'Uñas',
    category: 'guias',
    categoryLabel: 'Guías de Uñas',
    title: 'Manicura Rusa, Soft Gel (Gel-X) o Acrílico Esculpido: Guía Honesta para Elegir tu Sistema',
    subtitle: 'Resistencia, flexibilidad, tiempo en cita y forma ideal para que tus manos luzcan impecables con tu ritmo diario.',
    readTime: '6 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-nails.jpg',
    imageAlt: 'Manos cuidadas luciendo manicura Soft Gel en tono nude rosado de brillo espejo',
    imagePosition: 'center 28%',
    houseFeatured: true,
    recommendation: { kind: 'service', id: 'nails-soft-gel' },
    blocks: [
      {
        type: 'paragraph',
        text: 'No todas las uñas buscan lo mismo: una clienta que teclea todo el día necesita un largo cómodo y una base flexible; quien viaja tres semanas busca sellado firme y cero levantamientos. Antes de elegir solo por una foto, conviene conocer cómo trabaja cada sistema sobre tu uña natural.',
      },
      {
        type: 'table',
        id: 'tbl-unas-sistemas',
        caption: 'Tabla 4 · Comparativa de sistemas Amatista Nails',
        headers: [
          'Sistema',
          'Sensación y estructura',
          'Duración aprox.',
          'Tiempo cita',
          'Ideal para',
        ],
        rows: [
          [
            'Manicura Rusa + Gel',
            'Sobre tu largo natural, cutícula limpia en seco y nivelación ligera',
            '2–3 semanas',
            '75 min',
            'Look pulido minimalista y crecimiento limpio cerca de cutícula',
          ],
          [
            'Soft Gel / Gel-X',
            'Extensión ultraligera de gel completo, flexible y cómoda',
            '3–4 semanas',
            '105 min',
            'Largos cortos o medios de aspecto fino sin sensación rígida',
          ],
          [
            'Acrílico Esculpido',
            'Estructura muy firme y resistente al impacto',
            '3–4 semanas (con retoque)',
            '120 min',
            'Largos mayores, uñas que se quiebran fácil o mayor exigencia física',
          ],
          [
            'Retoque y Nivelación',
            'Reequilibra el ápice y renueva el color del crecimiento',
            '2–3 semanas extra',
            '75 min',
            'Cuidar tu uña natural prolongando la inversión anterior',
          ],
        ],
      },
      {
        type: 'heading',
        text: 'Formas que favorecen según tu mano',
      },
      {
        type: 'checklist',
        title: 'Elige la silueta más armoniosa para tu día a día',
        items: [
          {
            label: 'Almendra corta o media',
            text: 'Estiliza los dedos y soporta muy bien los golpes cotidianos al no tener esquinas pronunciadas.',
          },
          {
            label: 'Cuadrada corta (Square / Squoval)',
            text: 'Clásica, editorial y ultra práctica en tonos lechosos, nude o francés delicado.',
          },
          {
            label: 'Ballerina / Coffin',
            text: 'Elegante y protagonista en extensiones medianas o largas; ideal si prefieres estructura más marcada en acrílico o Soft Gel.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'La verdadera manicura de lujo empieza en una cutícula respetada y un sellado impecable que se ve limpio incluso a la segunda semana.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'unas-cuidado-playa-sol-retiro-seguro',
    house: 'nails',
    houseLabel: 'Uñas',
    category: 'cuidados',
    categoryLabel: 'Cuidados & Duración',
    title: 'Uñas Impecables en Clima Tropical: Playa, Protector Solar y Retiro Seguro sin Dañar tu Lámina',
    subtitle: 'Cómo evitar amarillamiento, levantamientos prematuros y el daño silencioso de arrancar el gel en casa.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-nails.jpg',
    imageAlt: 'Detalle de uñas cortas bien esculpidas con acabado brillante y cutícula hidratada',
    imagePosition: 'center 52%',
    recommendation: { kind: 'service', id: 'nails-russian-gel' },
    blocks: [
      {
        type: 'paragraph',
        text: 'En zonas cálidas como Punta Cana y Bávaro, el calor, el mar, el cloro y los protectores solares con color o filtros químicos pueden opacar o teñir ligeramente tonos muy claros como el blanco lechoso o el rosa pálido. A esto se suma el hábito más dañino para la uña natural: despegar el gel a mano.',
      },
      {
        type: 'steps',
        title: 'Tu mantenimiento ideal entre citas',
        items: [
          {
            step: '01',
            title: 'Hidrata la cutícula a diario',
            text: 'Una gota de aceite para cutícula cada noche mantiene flexible la piel alrededor y evita padrastros o grietas por resequedad.',
          },
          {
            step: '02',
            title: 'Enjuaga tus manos tras aplicar protector solar',
            text: 'Muchos protectores solares y autobronceadores contienen pigmentos que pueden manchar el top coat de colores pastel si quedan acumulados horas.',
          },
          {
            step: '03',
            title: 'Respeta tu ventana de retoque o retiro',
            text: 'Al pasar de las 3–4 semanas el peso se desplaza hacia la punta y aumenta el riesgo de palanca o quiebre en la lámina natural.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Sí debes hacer',
        dos: [
          {
            title: 'Usar guantes al limpiar con químicos',
            text: 'Los detergentes y desengrasantes resecan el borde libre y restan brillo al sellado.',
          },
          {
            title: 'Solicitar retiro profesional o con remojo controlado',
            text: 'Protege la queratina superficial de tu uña para que siga fuerte entre cambios de sistema.',
          },
          {
            title: 'Avisar al agendar si traes gel o acrílico previo',
            text: 'Así reservamos el tiempo necesario en la agenda para retirarlo con calma.',
          },
        ],
        dontsTitle: 'Evita siempre',
        donts: [
          {
            title: 'Arrancar o pelar el gel o Soft Gel con los dientes o uñas',
            text: 'Cada tirón se lleva capas reales de tu lámina natural, dejándola delgada y sensible durante meses.',
          },
          {
            title: 'Usar tus uñas como herramientas',
            text: 'Abrir latas o raspar etiquetas fractura la punta y provoca levantamientos invisibles donde entra humedad.',
          },
          {
            title: 'Ignorar una uña levantada con humedad atrapada',
            text: 'Si se desprende una esquina, protégela seca y agenda reparación pronto para cuidar la salud de tu uña.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Una uña sana por debajo es el secreto de que cualquier color se vea caro y dure semanas intacto.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'pedicura-spa-higiene-esterilizacion',
    house: 'nails',
    houseLabel: 'Uñas',
    category: 'rituales',
    categoryLabel: 'Rituales & Higiene',
    title: 'Pedicura Spa en Casa e Higiene Grado Salón: Qué Exigir en Cada Visita',
    subtitle: 'Cómo cuidamos cada instrumento esterilizado en tus servicios a domicilio y qué rutina mantiene tus pies suaves todo el año.',
    readTime: '4 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-nails.jpg',
    imageAlt: 'Presentación impecable de uñas y cuidado spa profesional a domicilio',
    imagePosition: 'center 18%',
    recommendation: { kind: 'service', id: 'nails-spa-pedi' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Un servicio de uñas o pedicura spa en casa ofrece comodidad total, pero la confianza nace de la higiene. Cuando abrimos un kit frente a ti, cada herramienta metálica y cada insumo desechable debe contar una historia clara de limpieza y respeto por tu piel.',
      },
      {
        type: 'checklist',
        title: 'Estándares de higiene que cuidamos en cada cita',
        items: [
          {
            label: 'Instrumentos metálicos desinfectados y esterilizados',
            text: 'Alicates, empujadores y fresas pasan por limpieza rigurosa y esterilización antes de guardarse sellados para tu visita.',
          },
          {
            label: 'Insumos desechables de un solo uso',
            text: 'Limas de cartón, bloques pulidores y palitos de naranjo no se reutilizan entre clientas.',
          },
          {
            label: 'Cuidado gentil de talones y cutícula',
            text: 'Exfoliación progresiva e hidratación profunda sin cortes agresivos que provoquen irritación o efecto rebote de resequedad.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'En el clima cálido de La Altagracia, usar sandalias abiertas y caminar sobre arena reseca rápidamente los talones. Entre citas, aplicar una crema hidratante nutritiva por la noche y secar muy bien entre los dedos después de la playa o piscina mantiene la pedicura impecable y la piel aterciopelada.',
      },
      {
        type: 'quote',
        text: 'El lujo verdadero también se nota en lo que casi no se ve: silencio, orden e higiene impecable desde que abrimos el maletín.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'cosmetica-guia-cuidado-encaje-cabello',
    house: 'cosmetics',
    houseLabel: 'Cosmética',
    category: 'guias',
    categoryLabel: 'Botica Capilar',
    title: 'Cómo Combinar Sérum, Edge Control y Kit de Encaje HD sin Dejar Peso ni Residuos',
    subtitle: 'El orden exacto y la cantidad precisa para lograr brillo espejo en cabello humano y una línea frontal limpia todo el día.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/cosmetics-serum.jpg',
    imageAlt: 'Frasco gotero de sérum capilar ámbar y seda sobre superficie de mármol claro con detalles dorados',
    imagePosition: 'center center',
    houseFeatured: true,
    recommendation: { kind: 'cosmetic', id: 'cosmetics-serum' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Incluso la mejor peluca HD Lace pierde movimiento si se satura de producto. El cabello humano de una pieza no recibe aceites naturales del cuero cabelludo, así que sí agradece hidratación ligera —pero en capas mínimas y en el orden correcto.',
      },
      {
        type: 'table',
        id: 'tbl-cosmetica-capilar',
        caption: 'Tabla 5 · Dosificación exacta de nuestra Botica Capilar',
        headers: [
          'Esencial',
          'Textura / Acabado',
          'Cuándo aplicar',
          'Cantidad ideal',
        ],
        rows: [
          [
            'Sérum Capilar Seda & Amatista',
            'Elixir seco de argán y seda',
            'De medios a puntas tras lavar o al finalizar el peinado',
            '1 a 2 gotas (nunca en el encaje)',
          ],
          [
            'Edge Control Invisible',
            'Fijación flexible sin escamas blancas',
            'Solo en contornos y baby hairs con peine fino',
            'Capa muy delgada',
          ],
          [
            'Kit Cuidado Encaje HD',
            'Melt band + peine + espuma suave',
            'Durante el asentado frontal glueless',
            '1–2 pumps de espuma, banda 10 min',
          ],
        ],
      },
      {
        type: 'steps',
        title: 'Orden de aplicación sin acumulación',
        items: [
          {
            step: '01',
            title: 'Primero asienta la línea frontal',
            text: 'Aplica una capa ligera de espuma sobre el borde del encaje HD y fija con la banda elástica satinada (melt band) durante unos 10 minutos mientras te maquillas.',
          },
          {
            step: '02',
            title: 'Peina los baby hairs con Edge Control',
            text: 'Retira la banda cuando esté completamente seca y define contornos con una cantidad mínima de Edge Control Invisible para evitar residuos opacos.',
          },
          {
            step: '03',
            title: 'Sella las puntas al final',
            text: 'Calienta 1 o 2 gotas del Sérum Capilar Seda & Amatista en tus palmas y pásalas únicamente de medios a puntas para lograr brillo espejo y soltura.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'En cabello virgen y encaje HD, menos producto siempre se traduce en más movimiento, más frescura y más años de vida.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'cosmetica-ritual-piel-labios-sinergia',
    house: 'cosmetics',
    houseLabel: 'Cosmética',
    category: 'cuidados',
    categoryLabel: 'Piel, Spa & Labios',
    title: 'Del Spa a tu Rutina Diaria: Aceite Seco, Bruma Facial y Gloss Nacarado en Clima Cálido',
    subtitle: 'Fórmulas ligeras que respetan la humedad del Caribe y cómo recibirlas con envío US$0 el día de tu cita a domicilio.',
    readTime: '4 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/cosmetics-gloss.jpg',
    imageAlt: 'Lip gloss nacarado en tonos perla, rosa empolvado y miel dorada sobre piedra clara',
    imagePosition: 'center center',
    recommendation: { kind: 'cosmetic', id: 'cosmetics-body-oil' },
    blocks: [
      {
        type: 'paragraph',
        text: 'El clima tropical pide texturas inteligentes: hidratación que deje la piel luminosa al instante, pero sin sensación pegajosa bajo el sol. Nuestra línea de cuerpo y rostro nace precisamente para prolongar esa calma de cabina en tu rutina de cada mañana o antes de dormir.',
      },
      {
        type: 'checklist',
        title: 'Tres gestos que elevan tu ritual diario',
        items: [
          {
            label: 'Bruma Facial Hidratante (antes del sérum o maquillaje)',
            text: 'Un rocío ultrafino con niacinamida suave que refresca la piel al instante después del sol o en espacios con aire acondicionado.',
          },
          {
            label: 'Aceite Corporal Velvet Spa (sobre piel ligeramente húmeda)',
            text: 'Al salir de la ducha, unas gotas de aceite seco en Lavanda & Sándalo o Vainilla Dorada sellan la hidratación con acabado satinado.',
          },
          {
            label: 'Lip Gloss Nacarado (Perla, Rosa Empolvado o Miel Dorada)',
            text: 'Brillo cómodo no pegajoso ideal para llevar en la cartera y complementar cualquier maquillaje minimalista.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Aprovecha la sinergia Maison Amatista',
        dos: [
          {
            title: 'Suma tus cosméticos a tu cita de Masajes, Pestañas o Uñas',
            text: 'Cuando tienes una cita en tu Bolsa, Alexa lleva tus productos directamente el día de tu sesión con envío US$0.',
          },
          {
            title: 'Guarda tus frascos lejos del sol directo',
            text: 'Conservar aceites y gloss en un lugar fresco protege sus aromas botánicos y su textura original.',
          },
        ],
        dontsTitle: 'Detalles a evitar',
        donts: [
          {
            title: 'Aplicar aceite corporal antes de un set de pestañas en el rostro',
            text: 'Déjalo siempre para brazos, escote y piernas, evitando la cercanía de los ojos.',
          },
          {
            title: 'Exceder la dosis de aceite seco',
            text: 'Aplicarlo con la piel todavía ligeramente húmeda duplica su suavidad con la mitad del producto.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Los pequeños gestos diarios —una bruma fresca, un aroma sereno, un brillo cómodo— transforman la rutina en ritual.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'maquillaje-clima-tropical-punta-cana-novias-eventos',
    category: 'cuidados',
    categoryLabel: 'Maquillaje Tropical',
    title: 'Maquillaje en Clima Tropical: Cómo Lograr un Acabado de Novia o Social que Resista la Humedad de Punta Cana',
    subtitle: 'Preparación de piel, para qué sirve el primer y cómo sellar tu maquillaje con spray fijador para bodas y eventos en Cap Cana, Bávaro y Casa de Campo.',
    readTime: '6 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-makeup.jpg',
    imageAlt: 'Retrato editorial de maquillaje luminoso resistente a la humedad tropical junto a brochas oro rosa y sérum',
    imagePosition: 'center 22%',
    house: 'makeup',
    houseLabel: 'Maquillaje',
    featured: false,
    houseFeatured: true,
    recommendation: { kind: 'service', id: 'makeup-bridal' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Si vas a asistir a una boda frente al mar en Cap Cana, celebrar tu propia ceremonia en Uvero Alto o salir a una cena especial en Punta Cana o Casa de Campo, la humedad del Caribe y el viento salino ponen a prueba cualquier base pesada. El secreto de un maquillaje social o de novia impecable no es acumular más polvo, sino construir capas ligeras que se fundan con tu piel.',
      },
      {
        type: 'heading',
        text: '¿Para qué sirve el primer de maquillaje en el Caribe?',
      },
      {
        type: 'paragraph',
        text: 'Muchas clientas nos preguntan para qué sirve el primer de maquillaje cuando ya usan crema hidratante. La hidratación nutre la piel, mientras que el primer crea una película fina de agarre y control: suaviza poros, evita que la base se separe en la zona T con el sudor y reduce la oxidación por calor. En climas húmedos combinamos un primer matificante solo en nariz y frente con uno hidratante ligero en mejillas.',
      },
      {
        type: 'heading',
        text: '¿Cómo se llama el spray para sellar el maquillaje y cuál elegir?',
      },
      {
        type: 'paragraph',
        text: 'El producto para sellar se conoce como spray fijador o setting spray. A diferencia de una bruma facial refrescante, el setting spray contiene polímeros ligeros que enlazan las capas de crema y polvo en una sola película flexible resistente al sudor y a las lágrimas. En bodas de destino aplicamos dos micro-brumas: una después de los productos en crema y otra al concluir el sellado final.',
      },
      {
        type: 'table',
        id: 'tbl-makeup-tropical',
        caption: 'Tabla · Protocolo de capas para maquillaje resistente a humedad tropical',
        headers: ['Paso', 'Qué usar en clima húmedo', 'Qué evitar', 'Beneficio real'],
        rows: [
          ['1. Preparación', 'Limpieza suave, tónico ligero e hidratante en gel', 'Aceites densos o cremas oclusivas antes de la base', 'Evita que la base resbale en 2 horas'],
          ['2. Primer', 'Primer de agarre en zona T y ligero en mejillas', 'Siliconas gruesas en todo el rostro', 'Controla brillo sin acartonar'],
          ['3. Base y sellado', 'Capas finas de larga duración y polvo translúcido fino', 'Polvos con sílice pesada frente a flash', 'Cero efecto flashback en fotos'],
          ['4. Spray fijador', 'Setting spray en dos micro-capas a 25 cm', 'Empapar el rostro con gotas grandes', 'Mantiene piel fresca toda la noche'],
        ],
      },
      {
        type: 'checklist',
        title: 'Checklist 48 horas antes de tu boda o evento',
        items: [
          {
            label: 'Exfoliación suave (no el mismo día)',
            text: 'Exfolia e hidrata 48 horas antes para lograr textura uniforme sin sensibilizar la piel.',
          },
          {
            label: 'Protector solar compatible',
            text: 'Para ceremonias de día en playa, avísanos si llevarás SPF para evitar reflejos blancos en cámara.',
          },
          {
            label: 'Coordinación cabello + maquillaje',
            text: 'Si deseas combinar ondas, peluca HD Lace o pestañas de seda el mismo día, reserva ambos bloques en tu villa.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'En el trópico el maquillaje que dura más siempre es el que respeta tu piel: capas finas, buen primer y sellado inteligente.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'maquillaje-social-quinceanera-automaquillaje-guia',
    category: 'guias',
    categoryLabel: 'Guías de Servicio',
    title: 'Maquillaje Social, Novias, Quinceañera o Clase de Automaquillaje: Cómo Elegir tu Sesión Ideal',
    subtitle: 'Compara tiempos, acabados y precios claros para eventos, graduaciones, sesiones en playa y clases 1 a 1 a domicilio en Punta Cana y La Altagracia.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-makeup.jpg',
    imageAlt: 'Preparación editorial de maquillaje profesional en tocador de mármol marfil con luz natural',
    imagePosition: 'center 25%',
    house: 'makeup',
    houseLabel: 'Maquillaje',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'makeup-social' },
    blocks: [
      {
        type: 'paragraph',
        text: 'No todos los eventos piden la misma técnica ni la misma duración frente al espejo. Un maquillaje para 15 años o una sesión fotográfica frente al mar necesita un diseño de luz distinto al de una cena corporativa, una graduación o un look de novia con prueba previa.',
      },
      {
        type: 'table',
        id: 'tbl-makeup-services',
        caption: 'Tabla · Comparativa de servicios de Amatista Makeup (base Uvero Alto)',
        headers: ['Servicio', 'Duración', 'Ideal para', 'Tarifa ref.'],
        rows: [
          ['Maquillaje Social / Evento', '75 min', 'Cenas, fiestas, graduaciones, vestido negro o gala', 'US$75'],
          ['Novia (Incluye Prueba)', '120 min', 'Bodas de destino en Punta Cana, Cap Cana y Casa de Campo', 'US$185'],
          ['Madrinas e Invitadas', '75 min', 'Damas de honor, madres de novia y grupos en villa', 'US$85'],
          ['Editorial / 15 Años / Fotos', '90 min', 'Quinceañera, sesiones de playa, maternidad y marca', 'US$95'],
          ['Clase de Automaquillaje', '120 min', 'Aprender tu rutina 1 a 1 con tu propio neceser', 'US$110'],
        ],
      },
      {
        type: 'steps',
        title: 'Cómo aprovechar mejor tu cita de maquillaje a domicilio',
        items: [
          {
            step: '01',
            title: 'Prepara un rincón con buena luz natural',
            text: 'Una silla cómoda cerca de una ventana facilita acertar el subtono exacto de base y corrector.',
          },
          {
            step: '02',
            title: 'Ten el rostro limpio e hidratado con suavidad',
            text: 'Evita aplicar aceites densos o cremas con color antes de la llegada de Alexa para optimizar la adherencia.',
          },
          {
            step: '03',
            title: 'Comparte referencias realistas',
            text: 'Indica en la nota de reserva tu vestido, paleta de colores y si prefieres acabado mate satinado o glow suave.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Sí recomendamos',
        dos: [
          {
            title: 'Reservar con antelación para bodas y grupos',
            text: 'Así bloqueamos el tiempo completo de preparación y traslado hacia tu villa o residencia.',
          },
          {
            title: 'Traer tu propio neceser en la clase de automaquillaje',
            text: 'Te enseñamos a aprovechar lo que ya tienes y a invertir solo en los productos clave que te falten.',
          },
        ],
        dontsTitle: 'Evita el mismo día',
        donts: [
          {
            title: 'Depilación facial o faciales agresivos el día del evento',
            text: 'Pueden dejar enrojecimiento o impedir que la base se fije con uniformidad.',
          },
          {
            title: 'Probar un ácido o retinol nuevo 24 horas antes',
            text: 'Prioriza calma e hidratación simple la semana previa a tu celebración.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'El mejor maquillaje no te cambia el rostro: resalta la seguridad con la que llegas a tu noche especial.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'precios-masajes-punta-cana-resort-vs-domicilio',
    category: 'guias',
    categoryLabel: 'Precios & Zonas',
    title: 'Precios de Masajes en Punta Cana: Spa de Resort vs. Servicio Privado a Domicilio',
    subtitle: 'Guía transparente en US$ y RD$ sobre tarifas reales, traslado desde Uvero Alto y horario nocturno frente a los precios habituales de hoteles.',
    readTime: '6 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-massage.jpg',
    imageAlt: 'Ambiente sereno de spa privado a domicilio con camilla vestida de lino limpio y aceites botánicos',
    imagePosition: 'center center',
    house: 'massage',
    houseLabel: 'Masajes',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'massage-relax' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Al buscar precios de masajes en Punta Cana (o “punta cana massage prices”), muchos viajeros y residentes notan una diferencia enorme entre el menú de un spa de resort y una sesión privada en su villa o apartamento. En los hoteles todo incluido suelen añadirse cargos operativos de instalaciones, impuestos y propinas automáticas que elevan el costo final por persona.',
      },
      {
        type: 'paragraph',
        text: 'En Maison Amatista preferimos publicar cada cifra por adelantado en US$ y RD$ (tasa de referencia US$1 = RD$61.50). Alexa lleva camilla profesional, lino limpio y aceites tibios hasta tu espacio, calculando únicamente la tarifa exacta del servicio más el traslado transparente desde Uvero Alto.',
      },
      {
        type: 'table',
        id: 'tbl-massage-prices',
        caption: 'Tabla · Referencia de tarifas publicadas de masajes privados (US$)',
        headers: ['Ritual', 'Duración', 'Tarifa base', 'Depósito 30%'],
        rows: [
          ['Masaje Relajante Amatista', '60 / 90 min', 'US$85 / US$120', 'US$26 / US$36'],
          ['Descontracturante Profundo', '60 / 90 min', 'US$95 / US$135', 'US$29 / US$41'],
          ['Piedras Calientes', '75 min', 'US$110', 'US$33'],
          ['Drenaje Linfático', '60 / 90 min', 'US$100 / US$140', 'US$30 / US$42'],
          ['Ritual en Pareja', '60 / 90 min', 'US$160 / US$225', 'US$48 / US$68'],
        ],
      },
      {
        type: 'checklist',
        title: 'Traslado transparente desde nuestra base en Uvero Alto',
        items: [
          { label: 'Uvero Alto / Macao', text: 'US$0 (incluido en el precio base del servicio).' },
          { label: 'Bávaro / Friusa', text: '+US$20 por visita (Los Corales, El Cortecito y áreas cercanas).' },
          { label: 'Verón / Vista Cana y Higüey', text: '+US$25 en Verón / Vista Cana · +US$30 en Higüey.' },
          { label: 'Punta Cana / Cap Cana', text: '+US$40 por visita (incluye Ciudad Las Canas y Punta Cana Village).' },
          { label: 'La Romana / Bayahíbe / Casa de Campo', text: '+US$65 por visita privada con agenda previa.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Importante sobre horario nocturno: si tu masaje inicia a partir de las 7:00 PM (Lun–Vie 6:00 PM – 11:30 PM · Sáb–Dom 9:00 AM – 11:30 PM), el sistema suma automáticamente +20% de recargo nocturno antes de confirmar tu depósito. Sin sorpresas al finalizar la sesión.',
      },
      {
        type: 'quote',
        text: 'La tranquilidad empieza antes del primer minuto de masaje: cuando sabes exactamente cuánto cuesta, qué incluye y quién tocará tu puerta.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'spa-privado-villas-casa-de-campo-la-romana-bayahibe',
    category: 'cuidados',
    categoryLabel: 'Villas & Destinos',
    title: 'Spa y Belleza Privada en Casa de Campo, La Romana y Bayahíbe: Cómo Coordinar tu Visita en Villa',
    subtitle: 'Combina masajes, uñas, pestañas y maquillaje en tu propia villa sin salir hacia un salón ni pagar traslados por separado.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/massage-stones.jpg',
    imageAlt: 'Piedras de basalto tibias y aceites botánicos preparados para un ritual privado en villa',
    imagePosition: 'center center',
    house: 'massage',
    houseLabel: 'Masajes',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'massage-couples' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Si te hospedas en una villa privada en Casa de Campo, en una residencia en La Romana o frente a la playa en Bayahíbe, trasladarte hasta un salón puede consumir media tarde de tus vacaciones o tu fin de semana. Nuestro servicio móvil extiende su agenda desde Uvero Alto hasta La Romana y Bayahíbe con cita previa.',
      },
      {
        type: 'table',
        id: 'tbl-la-romana-villa',
        caption: 'Tabla · Resumen logístico para visitas en La Romana, Casa de Campo y Bayahíbe',
        headers: ['Aspecto', 'Detalle operativo', 'Beneficio'],
        rows: [
          ['Traslado de zona', '+US$65 desde Uvero Alto', 'Un solo traslado aunque combines varios servicios'],
          ['Buffer en agenda', '75 min ida y vuelta reservados', 'Puntualidad real sin citas apretadas'],
          ['Servicios disponibles', 'Masajes, pestañas, uñas, maquillaje y entrega de pelucas', 'Todo coordinado con una sola firma'],
          ['Pagos para turistas', 'Transferencia RD o coordinación por WhatsApp / IG DM', 'Confirmación directa en español o inglés'],
        ],
      },
      {
        type: 'steps',
        title: 'Tres pasos para armar una tarde de spa en tu villa',
        items: [
          {
            step: '01',
            title: 'Verifica el acceso de visitantes en tu complejo',
            text: 'En Casa de Campo o residenciales privados, basta con registrar los datos de Alexa en garita antes de la hora pautada.',
          },
          {
            step: '02',
            title: 'Elige una terraza sombreada o habitación fresca',
            text: 'Para masajes necesitamos espacio para camilla; para uñas y maquillaje, una mesa y buena iluminación cercana.',
          },
          {
            step: '03',
            title: 'Agrupa cosmética o cuidado capilar sin envío',
            text: 'Si agregas sérum, aceite corporal o gloss en tu Bolsa, Alexa los lleva durante tu cita con envío US$0.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Cuando tu villa se convierte en tu spa privado, tus vacaciones recuperan su ritmo natural.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'masaje-pareja-nocturno-airbnb-villa-punta-cana',
    category: 'cuidados',
    categoryLabel: 'Rituales en Pareja',
    title: 'Masaje en Pareja y Horario Nocturno en tu Airbnb o Villa de Punta Cana y Bávaro',
    subtitle: 'Cómo vivir un ritual privado después de la playa o excursiones, incluyendo disponibilidad nocturna de 7:00 PM a 11:30 PM.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/massage-stones.jpg',
    imageAlt: 'Piedras calientes y toallas de spa dispuestas para un ritual de masaje en pareja al atardecer',
    imagePosition: 'center center',
    house: 'massage',
    houseLabel: 'Masajes',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'massage-couples' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Después de un día de excursión en lancha, golf o sol intenso en Bávaro, Los Corales, Cocotal o Punta Cana, lo último que apetece es vestirse y salir en tráfico para buscar un spa abierto. Por eso nuestro Ritual en Pareja está disponible directamente en tu Airbnb, apartamento o villa, incluso en turno nocturno.',
      },
      {
        type: 'checklist',
        title: '¿Cómo funciona el Ritual en Pareja a domicilio?',
        items: [
          {
            label: 'Duración y tarifa transparente',
            text: '60 min por US$160 o 90 min por US$225 (más traslado de zona desde Uvero Alto). Es una experiencia secuencial curada para disfrutar en privacidad.',
          },
          {
            label: 'Horario vespertino y nocturno real',
            text: 'Lun–Vie de 6:00 PM a 11:30 PM y Sáb–Dom de 9:00 AM a 11:30 PM. Los bloques que inician desde las 7:00 PM aplican +20% nocturno.',
          },
          {
            label: 'Atmósfera inmediata',
            text: 'Llevamos camilla profesional, lino limpio y aceites tibios lavanda-sándalo. Solo recomendamos ducha tibia previa y luces tenues.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Para disfrutarlo al máximo',
        dos: [
          {
            title: 'Reserva 24–48 horas antes en fin de semana',
            text: 'Los bloques nocturnos de viernes y sábado son los primeros en llenarse en temporada alta.',
          },
          {
            title: 'Indica presión y zonas de enfoque',
            text: 'Puedes anotar en el formulario si cada uno prefiere presión suave, media o descontracturante firme.',
          },
        ],
        dontsTitle: 'Evita antes de tu sesión',
        donts: [
          {
            title: 'Cenas muy pesadas o exceso de alcohol',
            text: 'Deja al menos 60 minutos después de comer y mantén buena hidratación con agua.',
          },
          {
            title: 'Exposición solar con quemadura activa',
            text: 'Si la piel está enrojecida por el sol, avísanos para adaptar la técnica y evitar fricción o piedras calientes.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Cerrar el día sin prisas, en silencio y sin salir de tu propia villa es el recuerdo más simple y duradero de Punta Cana.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'guia-spa-privado-uvero-alto-cap-cana',
    category: 'guias',
    categoryLabel: 'Guía Local',
    title: 'Guía de Spa Privado en Uvero Alto, Macao y Cap Cana: Tarifas, Acceso y Servicios Móviles',
    subtitle: 'Traslado US$0 en nuestra base de Uvero Alto / Macao y atención privada a villas en Cap Cana, Ciudad Las Canas y Puntacana Resort & Club.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-massage.jpg',
    imageAlt: 'Espacio de masaje profesional con lino blanco y luz cálida en villa privada del este dominicano',
    imagePosition: 'center center',
    house: 'massage',
    houseLabel: 'Masajes',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'massage-deep' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Uvero Alto y Cap Cana representan los dos extremos de lujo más tranquilos de La Altagracia. Mientras los hoteles de Uvero Alto —cerca del corredor de Playa Macao, Breathless, Dreams Onyx, Excellence y Nickelodeon— ofrecen spas con listas de espera y tarifas elevadas, nuestra base operativa está justo en Uvero Alto, permitiéndote reservar con traslado US$0.',
      },
      {
        type: 'paragraph',
        text: 'En el extremo sur, Cap Cana, Ciudad Las Canas y Puntacana Resort & Club reúnen villas privadas y residencias donde los huéspedes buscan atención discreta, puntual y bilingüe sin salir del residencial.',
      },
      {
        type: 'table',
        id: 'tbl-uvero-capcana',
        caption: 'Tabla · Comparativa operativa Uvero Alto vs. Cap Cana',
        headers: ['Zona', 'Traslado desde base', 'Buffer de agenda', 'Ventaja principal'],
        rows: [
          ['Uvero Alto / Macao', 'US$0 (incluido)', '15 min ida/vuelta', 'Nuestra base: máxima flexibilidad horaria'],
          ['Bávaro / Friusa', '+US$20', '25 min ida/vuelta', 'Ideal para Los Corales, El Cortecito y residenciales'],
          ['Verón / Vista Cana', '+US$25', '35 min ida/vuelta', 'Cobertura directa para villas y urbanizaciones'],
          ['Cap Cana / Punta Cana', '+US$40', '45 min ida/vuelta', 'Atención discreta para villas y Puntacana Resort'],
        ],
      },
      {
        type: 'checklist',
        title: '¿Qué puedes combinar en una misma reserva?',
        items: [
          { label: 'Bienestar terapéutico', text: 'Descontracturante profundo, relajante, piedras calientes o drenaje linfático (60–90 min).' },
          { label: 'Arreglo completo para cenas o bodas', text: 'Pestañas de seda, manicura rusa o Soft Gel, maquillaje social o de novias.' },
          { label: 'Nota para huéspedes de resort', text: 'En propiedades hoteleras, verifica primero si tu resort permite el ingreso de visitantes externos; en villas y Airbnb solo necesitas enviarnos la ubicación exacta y autorización de garita.' },
        ],
      },
      {
        type: 'quote',
        text: 'Estar basados en Uvero Alto nos permite atender rápido el norte de Punta Cana y llegar con puntualidad planificada hasta Cap Cana y La Romana.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'cejas-laminado-henna-visagismo-guia',
    category: 'guias',
    categoryLabel: 'Guías de Servicio',
    title: 'Laminado de Cejas, Henna o Visagismo: Cómo Elegir el Diseño Ideal para tu Rostro',
    subtitle: 'Compara técnicas, duración y precios claros a domicilio en Punta Cana, Uvero Alto, Bávaro, Cap Cana y La Romana para lograr cejas definidas y naturales.',
    readTime: '5 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-brows.jpg',
    imageAlt: 'Retrato editorial de cejas laminadas y peinadas naturalmente con luz cálida de mañana',
    imagePosition: 'center 22%',
    house: 'brows',
    houseLabel: 'Cejas',
    featured: false,
    houseFeatured: true,
    recommendation: { kind: 'service', id: 'brows-lamination-hybrid' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Un diseño de cejas bien ejecutado equilibra toda la expresión del rostro sin endurecer las facciones. No necesitas el mismo protocolo si buscas ordenar vellos rebeldes, rellenar pequeños espacios sin maquillaje diario o simplemente mantener una forma simétrica con visagismo profesional.',
      },
      {
        type: 'paragraph',
        text: 'Antes de tocar un solo vello, Alexa realiza un mapeo personalizado según la estructura ósea de tus ojos, el inicio de tu tabique nasal y el crecimiento natural. Así respetamos el grosor real de tu ceja y evitamos los arcos forzados.',
      },
      {
        type: 'table',
        id: 'tbl-brows-compare',
        caption: 'Tabla · Comparativa de servicios de Amatista Brows (base Uvero Alto)',
        headers: ['Servicio', 'Duración', 'Ideal para', 'Tarifa ref.'],
        rows: [
          ['Diseño + Visagismo y Depilación', '30 min', 'Limpiar y simetrizar tu forma natural sin color', 'US$25'],
          ['Diseño + Henna Natural', '45 min', 'Rellenar claros y definir con efecto sombreado suave', 'US$38'],
          ['Laminado + Nutrición con Queratina', '50 min', 'Vellos finos o rebeldes buscando efecto peinado', 'US$52'],
          ['Ritual Completo (Laminado + Híbrido + Diseño)', '60 min', 'Máxima definición, volumen y tono duradero', 'US$65'],
          ['Combo Mirada (Diseño Cejas + Lash Lift)', '75 min', 'Renovar cejas y pestañas naturales en una sola visita', 'US$68'],
        ],
      },
      {
        type: 'steps',
        title: 'Cómo se realiza tu cita de cejas a domicilio',
        items: [
          {
            step: '01',
            title: 'Higiene y mapeo con visagismo',
            text: 'Limpiamos residuos de protector solar o maquillaje y trazamos la simetría exacta respetando tu arco natural.',
          },
          {
            step: '02',
            title: 'Técnica personalizada según tu tipo de vello',
            text: 'Aplicamos henna natural, tinte híbrido o laminado con nutrición de queratina controlando tiempos al minuto para proteger el folículo.',
          },
          {
            step: '03',
            title: 'Depilación precisa y sellado calmante',
            text: 'Perfilamos el contorno con pinza o cera suave hipoalergénica y finalizamos con bálsamo calmante e indicaciones claras de cuidado.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Sí recomendamos',
        dos: [
          {
            title: 'Dejar crecer las cejas 2 a 3 semanas antes',
            text: 'Contar con tu vello natural completo permite diseñar un arco simétrico y rellenar zonas despobladas con armonía.',
          },
          {
            title: 'Combinar con Lash Lift o maquillaje social',
            text: 'En una misma visita ahorras tiempo y traslado desde Uvero Alto con un marco de mirada totalmente equilibrado.',
          },
        ],
        dontsTitle: 'Evita antes de tu cita',
        donts: [
          {
            title: 'Retinol, ácidos o exfoliantes 5 días antes',
            text: 'Sensibilizan la piel y pueden causar irritación durante la depilación o el laminado.',
          },
          {
            title: 'Recortar vellos en casa el mismo día',
            text: 'Un corte desigual altera la caída natural del laminado y reduce el efecto plumado.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Las cejas más elegantes no parecen dibujadas: acompañan tu expresión natural y te ahorran minutos frente al espejo cada mañana.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'cejas-cuidado-clima-tropical-playa-punta-cana',
    category: 'cuidados',
    categoryLabel: 'Cuidados Tropicales',
    title: 'Cómo Hacer que tu Laminado y Henna de Cejas Duren Más en el Clima de Punta Cana',
    subtitle: 'Reglas reales para las primeras 24 a 48 horas, protección frente al sol, playa y protector solar, y el calendario exacto de retoque en clima húmedo.',
    readTime: '4 min de lectura',
    dateLabel: 'Dic 2026 · Maison Amatista',
    image: 'assets/house-brows.jpg',
    imageAlt: 'Primer plano de cejas naturales perfiladas con piel hidratada bajo luz solar suave del Caribe',
    imagePosition: 'center 25%',
    house: 'brows',
    houseLabel: 'Cejas',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'brows-henna' },
    blocks: [
      {
        type: 'paragraph',
        text: 'La humedad caribeña, el agua salada, el cloro de la piscina y los protectores solares en aceite aceleran la pérdida de pigmento en la henna y debilitan el fijado del laminado si no proteges la zona en los primeros dos días.',
      },
      {
        type: 'checklist',
        title: 'Protocolo esencial frente al sol y la humedad',
        items: [
          { label: 'Primeras 24 horas (laminado y henna)', text: 'Mantén las cejas secas: evita agua directa, vapor de ducha caliente, sauna, piscina y sudoración intensa.' },
          { label: 'Protector solar con precaución', text: 'Aplica SPF alrededor del contorno sin frotar cremas densas ni aceites minerales directamente sobre el pigmento de henna.' },
          { label: 'Hidratación nocturna del vello', text: 'A partir del segundo día, peina con un cepillo limpio (spoolie) y aplica una gota mínima de sérum nutritivo o aceite de ricino ligero si hiciste laminado.' },
          { label: 'Limpieza suave sin desmaquillantes bifásicos', text: 'Usa limpiadores en gel suaves; los desmaquillantes aceitosos arrastran tanto la henna en piel como el tinte híbrido.' },
        ],
      },
      {
        type: 'table',
        id: 'tbl-brows-aftercare',
        caption: 'Tabla · Duración esperada y calendario de retoque en clima cálido',
        headers: ['Tratamiento', 'Duración en piel/vello', 'Retoque sugerido', 'Cuidado clave'],
        rows: [
          ['Diseño con Visagismo', '2 a 3 semanas', 'Cada 2–3 semanas', 'Evitar depilar fuera del arco diseñado'],
          ['Henna Natural', '5–10 días piel · 3–4 sem. vello', 'Cada 3–4 semanas', 'Evitar exfoliantes y limpiadores aceitosos'],
          ['Laminado + Queratina', '5 a 7 semanas', 'Cada 6–8 semanas', 'Peinar a diario e hidratar puntas'],
          ['Laminado + Tinte Híbrido', '5–7 sem. forma · 4–6 sem. vello', 'Cada 6 semanas', '48 h sin playa ni sauna al inicio'],
        ],
      },
      {
        type: 'quote',
        text: 'Respetar las primeras 24 horas y limpiar con suavidad es la diferencia entre unas cejas impecables por una semana o por todo un mes.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
];

const JOURNAL_ARTICLES_EN = [
  {
    id: 'guia-fibras-calidad-cabello',
    category: 'guias',
    categoryLabel: 'Buying Guides',
    title: "Alexa's Candid Guide: Human Hair, Virgin vs. Remy Grades & Choosing Your Ideal Fiber",
    subtitle: 'Learn how to calculate true cost per wear, inspect cuticle alignment, and look past marketing labels.',
    readTime: '7 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/journal-cover.jpg',
    imageAlt: 'Wavy human hair wig resting on a linen stand beside a golden comb and amethyst crystals inside the salon',
    imagePosition: 'center center',
    house: 'hair',
    houseLabel: 'Hair',
    featured: true,
    houseFeatured: true,
    recommendedProductId: 'imperial-bodywave',
    recommendation: { kind: 'hair', id: 'imperial-bodywave' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Choosing your ideal crown is never about chasing a single "universally best" piece—it is about aligning five practical decisions with your daily life: fiber type, cap construction, exact head size, density proportional to length, and securing method. The most common first-time mistake is deciding purely from a styled photograph or price tag without considering cost per wear over the year, your local climate, and how much time you truly enjoy spending on styling.',
      },
      {
        type: 'paragraph',
        text: 'As a rule of thumb, real human hair delivers the most lifelike drape, heat versatility, and longevity, though it calls for a higher initial investment and proper washing, conditioning, and restyling after each cleanse. Synthetic fibers offer grab-and-go ease at a lower upfront cost with baked-in style memory, though they have a shorter lifespan and melt under conventional hot tools. Because the hair industry has no binding standards for many commercial labels—including density percentages or claimed geographic origin—knowing how to read real construction is your finest safeguard.',
      },
      {
        type: 'heading',
        text: '1. Fiber Types: Human, Synthetic, and Hybrid',
      },
      {
        type: 'paragraph',
        text: 'Your first choice shapes how light plays off your hair, how many seasons your piece lasts, and how freely you can switch hairstyles. Choose according to wear frequency, your 12-month budget, and everyday humidity.',
      },
      {
        type: 'paragraph',
        text: 'If you envision wearing your piece occasionally for events or travel, a standard synthetic wig can be convenient and economical. For intensive daily wear, however, constant friction quickly dulls artificial fibers and can require repeated replacements within a year—making a well-kept human hair wig far more rewarding over time.',
      },
      {
        type: 'paragraph',
        text: 'Climate carries two sides worth noting. Standard synthetics hold their curl cleanly in rain or damp air thanks to factory shape memory, while human hair responds to humidity much like biological hair. Yet in warm, tropical sun, heat combined with collar friction triggers irreversible frizz and matting in standard synthetic plastics—whereas treated human hair can always be washed, deeply conditioned, and restored to silkiness.',
      },
      {
        type: 'table',
        id: 'tbl-fibras',
        caption: 'Table 1 · Practical Comparison of Hair Fibers',
        headers: [
          'Fiber Type',
          'Estimated Range',
          'Estimated Lifespan (Frequent Wear)',
          'Heat & Color Tolerance',
          'Visual Movement',
          'Best Suited For',
        ],
        rows: [
          [
            'Human hair',
            'US$180–$3,500+ (RD$11,070–RD$215,250+)',
            '12–24+ months; up to 2–3 years on hand-tied bases worn in rotation',
            'Full heat styling and custom coloring (depending on prior processing)',
            'Soft natural luster, organic drape, and indistinguishable movement',
            'Daily wear, maximum realism, and complete styling freedom',
          ],
          [
            'Standard synthetic',
            'US$30–$500 (RD$1,845–RD$30,750)',
            '4–6 months (3–9 months general range depending on fiber tier)',
            'Zero heat (melts) and cannot be dyed',
            'Weightless, though bright shades under strong light may show uniform shine',
            'Beginners, occasional events, and effortless wash-and-go shapes',
          ],
          [
            'Heat-resistant synthetic',
            'US$30–$600 (RD$1,845–RD$36,900; most US$100–$600)',
            '2–3 months if styled frequently with heat',
            'Low heat only (max 275 °F / ~135 °C); cannot be colored',
            'Reduced artificial sheen; keeps molded wave after washing',
            'Accessible budgets with room for occasional soft restyling',
          ],
          [
            'Hybrid / blend (human + synthetic)',
            'US$50–$1,300 (RD$3,075–RD$79,950; typically US$300–$700)',
            '6–18 months',
            'Low heat (max 275 °F / ~135 °C) with protectant; blended care routine',
            'Close-to-natural texture, airy weight, and strong curl retention',
            'Frequent wearers seeking realism with minimal styling time',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'These figures reflect broad atelier and specialist estimates; true longevity always honors how often you rotate your pieces, your humidity level, and the care formulas you use at home.',
      },
      {
        type: 'heading',
        text: '2. Human Hair Grades: Real Cuticles vs. Marketing Claims',
      },
      {
        type: 'paragraph',
        text: 'Within real human hair, dramatic differences in softness and tangling resistance come down to the state of the cuticle—the outer protective scale of every strand.',
      },
      {
        type: 'checklist',
        title: 'The three true tiers of human hair quality',
        items: [
          {
            label: 'Virgin Hair',
            text: 'The highest tier: collected from hair never chemically dyed, bleached, or permed, keeping cuticles intact and aligned in a single direction. Welcomes color, gentle lifting, and repeated thermal styling for years.',
          },
          {
            label: 'Remy Hair',
            text: 'The minimum standard we recommend at any serious atelier: every cuticle remains intact and oriented root-to-tip so strands glide smoothly without snagging. Offered unprocessed or softly tone-balanced.',
          },
          {
            label: 'Non-Remy Hair (the "100% Human Hair" myth)',
            text: 'Collects mixed strands pointing in opposing directions. Factories often acid-strip the cuticle and coat the hair in heavy silicone; once that gloss washes off, it dries and mats within 3 to 6 months.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Look gently past geographic adjectives such as "European," "Brazilian," "Indian," or "Mongolian." There is no industry certification verifying country of origin; in practice these act as texture nicknames—finer movement vs. thicker strand diameter vs. lush natural wave. Always verify whether the hair is true 100% Remy or Virgin and pass on contradictory claims like "virgin Remy synthetic blend."',
      },
      {
        type: 'quote',
        text: 'A true royal crown is never measured by an exotic adjective on a box—it is proven by how she moves with you and how silky she stays after her tenth wash.',
        author: 'Alexa · Founder of Maison Amatista',
      },
    ],
  },
  {
    id: 'gorros-y-encajes-hd',
    category: 'encaje',
    categoryLabel: 'Lace & Sizing',
    title: 'HD, Swiss & French Lace: The Quiet Science Behind an Undetectable Hairline',
    subtitle: 'Understand internal cap architecture and which lace material balances invisibility and durability best for your lifestyle.',
    readTime: '6 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/journal-lace.jpg',
    imageAlt: 'Editorial beauty portrait showcasing glossy espresso waves with an invisible HD Lace hairline and natural baby hairs',
    imagePosition: 'center 22%',
    house: 'hair',
    houseLabel: 'Hair',
    recommendedProductId: 'bob-parisina',
    recommendation: { kind: 'hair', id: 'bob-parisina' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Your wig’s interior architecture—the cap—determines how natural your parting and temples appear, how cool your scalp stays through the day, and whether sensitive skin feels zero friction.',
      },
      {
        type: 'heading',
        text: 'Cap Construction: From Classic Wefts to Hand-Tied Comfort',
      },
      {
        type: 'table',
        id: 'tbl-gorros',
        caption: 'Table 2 · Internal Cap Construction Guide',
        headers: [
          'Cap Type',
          'Internal Construction',
          'Parting & Hairline',
          'Airflow & Comfort',
          'Tier',
          'Ideal Match',
        ],
        rows: [
          [
            'Classic Wefted / Capless',
            'Machine-sewn hair wefts mounted onto open elastic ribbons',
            'Pre-set crown volume without translucent scalp illusion',
            'Breezy and ventilated, though weft seams may brush sensitive skin',
            '$',
            'First-time wearers, entry budgets, and hot climates',
          ],
          [
            'Monofilament (Part, Crown, or Full)',
            'Fine transparent top mesh with each strand hand-knotted individually',
            'Mimics real skin along the part or crown for multi-directional parting',
            'Pillow-soft across the scalp zone; sides/back remain wefted',
            '$$',
            'Thinning hair, versatile parting, and sensitive scalps',
          ],
          [
            'Lace Front (Ear-to-Ear or Closure)',
            'Sheer 13×4 or 13×6 frontal lace (or 5×5 / 6×6 closure) paired with machine wefts',
            'Imperceptible hairline crafted to sweep cleanly away from the face',
            'Airy at the hairline with structured security through the nape',
            '$$',
            'Everyday elegance, flowing lengths, and refined half-up styles',
          ],
          [
            '360 Lace',
            'Hand-knotted lace ring all around the perimeter with a wefted center',
            'Natural hairline at both forehead and nape',
            'Feather-light along all outer edges',
            '$$$',
            'Polished high ponytails and effortless updos',
          ],
          [
            'Full Lace / 100% Hand-Tied',
            'Every single hair hand-knotted onto a soft full lace or silk base',
            'Total 360-degree realism and unrestricted parting anywhere',
            'Ultimate softness, zero rigid seams, featherweight balance',
            '$$$$',
            'Full medical hair loss, hypersensitive skin, and intricate updos',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Among these designs, Glueless "Wear & Go" constructions remain my everyday favorite: pre-cut HD lace, an internal velvet or satin elastic band, and adjustable nape straps allow you to step into your piece in seconds with zero glue. Skipping harsh adhesives preserves your natural edges and lets you lift your crown off each evening so she lasts years. Keep in mind that T-part lace fronts offer friendlier entry pricing, though they limit styling to a fixed center part.',
      },
      {
        type: 'heading',
        text: 'Lace Materials: Choosing Between Sheerness and Strength',
      },
      {
        type: 'paragraph',
        text: 'Different lace weaves strike different balances between vanishing immediately on bare skin and enduring daily tension or adhesives.',
      },
      {
        type: 'table',
        id: 'tbl-encajes',
        caption: 'Table 3 · Front Lace Material Comparison',
        headers: [
          'Lace Type',
          'Transparency & Complexion Match',
          'Estimated Lace Lifespan',
          'Handling Profile',
        ],
        rows: [
          [
            'HD Lace (High Definition / Film)',
            'Ultra-fine film practically invisible across all skin tones without tinting',
            'Delicate: 2–4 weeks under heavy daily glue; up to ~6 months with gentle glueless wear',
            'Melts instantaneously; always handle with gentle fingertips',
          ],
          [
            'Transparent Lace',
            'Crisp sheer lace in neutral light tone; effortless on fair to light-medium skin',
            'Moderate: 4–6+ weeks with higher adhesive tolerance than HD',
            'Intermediate; pairs smoothly with light lace tint on deeper complexions',
          ],
          [
            'Swiss Lace',
            'Soft, breathable grid offered in nuanced brown tones; blends beautifully when melted',
            'Reliable: 6–12+ weeks with mindful removal',
            'Balanced strength for active weekly rotation',
          ],
          [
            'French Lace',
            'Thicker weave with higher structural resilience',
            'High: 8–12+ weeks under daily active wear',
            'Best when strength outweighs sheer film delicacy',
          ],
        ],
      },
      {
        type: 'quote',
        text: 'If you crave a hairline that disappears in bright daylight without glue or effort, HD Lace paired with an internal elastic melt band is pure quiet luxury.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'talla-densidad-rostro-subtono',
    category: 'encaje',
    categoryLabel: 'Lace & Sizing',
    title: 'Exact Cap Sizing, Balanced Density & Shades Flattering Your Skin Undertone',
    subtitle: 'How to take three gentle tape measurements at home, match density to length, and illuminate your complexion.',
    readTime: '8 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/journal-sizing.jpg',
    imageAlt: 'Champagne tailor measuring tape alongside honey balayage and espresso hair swatches tied in blush-lilac ribbon, brass shears, and amethyst crystals on white marble',
    imagePosition: 'center center',
    house: 'hair',
    houseLabel: 'Hair',
    recommendedProductId: 'miel-balayage',
    recommendation: { kind: 'hair', id: 'miel-balayage' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Most dissatisfaction with a first wig has nothing to do with hair grade—it comes down to an imperfect fit, overwhelming density on the wrong length, or a color that clashes with your natural skin undertone.',
      },
      {
        type: 'heading',
        text: 'Taking Your Three Measurements with Precision',
      },
      {
        type: 'paragraph',
        text: 'Too large a cap bunches and slides backward; too small feels tight at the temples and lifts at the hairline. Before measuring, braid or smooth your natural hair flat against your scalp and use a soft tailor tape snug without pulling:',
      },
      {
        type: 'checklist',
        title: 'The three essential readings',
        items: [
          {
            label: 'Circumference',
            text: 'Rest the tape at the center of your natural front hairline, trace smoothly behind each ear, curve around your nape hairline, and return to the forehead.',
          },
          {
            label: 'Front to Nape',
            text: 'Measure from your center forehead hairline directly over the crown apex down to where hair naturally ends at the nape.',
          },
          {
            label: 'Ear to Ear Over Crown',
            text: 'Measure from just above the top edge of one ear straight across the highest point of your skull to the matching point on the other ear.',
          },
        ],
      },
      {
        type: 'table',
        id: 'tbl-tallas',
        caption: 'Table 4 · Standard Cap Size Reference',
        headers: [
          'Cap Size',
          'Approx. Circumference',
          'Front to Nape',
          'Ear to Ear (Crown)',
          'Typical Fit Profile',
        ],
        rows: [
          [
            'Petite',
            '51–54 cm (20–21.25 in)',
            '32–34.5 cm (12.5–13.5 in)',
            '30.5–33 cm (12–13 in)',
            'Slender contours or petite cranial frames',
          ],
          [
            'Average',
            '54–57 cm (21.25–22.5 in)',
            '34.5–37.5 cm (13.5–14.75 in)',
            '32–34.3 cm (12.5–13.5 in)',
            'Universal standard (fits roughly 90% of guests comfortably)',
          ],
          [
            'Large',
            '57–60 cm (22.5–24 in)',
            '37.8–39.4 cm (14.8–15.5 in)',
            '34–35.6 cm (13.4–14 in)',
            'Broader frames or very thick braided biological hair underneath',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Two quiet rules from our fitting suite: while adjustable nape straps tighten by roughly 2.5 cm (1 inch), never size down hoping a lace cap will "stretch" over time—and if any single dimension such as front-to-nape crosses into the next bracket, always opt up one size.',
      },
      {
        type: 'heading',
        text: 'Balancing Density Against Length & Texture',
      },
      {
        type: 'paragraph',
        text: 'Natural biological hair grows around 100% to 120% density. Use density percentages as visual volume guidance scaled to your length:',
      },
      {
        type: 'table',
        id: 'tbl-densidad',
        caption: 'Table 5 · Recommended Density by Length & Occasion',
        headers: [
          'Density',
          'Visual Impression',
          'Proportioned Lengths',
          'Ideal Occasion',
        ],
        rows: [
          [
            '60%–110% (Light)',
            'Feather-fine and airy with gentle scalp transparency',
            'Pixies & bobs under 30 cm (12 in)',
            'Medical hair loss, fine hair match, or effortless lightness',
          ],
          [
            '120%–130% (Natural)',
            'Mirrors healthy biological hair on its best day',
            'Mid cuts 30–35 cm (12–14 in)',
            'Beginners, office polish, and understated realism',
          ],
          [
            '150% (Medium-Full)',
            'Balanced salon blowout volume without heaviness',
            'Medium-long 40–50 cm (16–20 in)',
            'Our most versatile, foolproof silhouette',
          ],
          [
            '180% (Luxury Full)',
            'Lush movement and rich ends from crown to tip',
            'Flowing 50–60 cm (20–24 in)',
            'Special celebrations, photography, and timeless glamour',
          ],
          [
            '200%–250%+ (Editorial Volume)',
            'Statement body with unmistakable couture presence',
            'Extra-long 65–75 cm (26–30 in)',
            'Bridal portraits, editorial shoots, and dramatic glamour',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'To gauge your everyday hair volume, measure a ponytail gathered at your crown: under 5 cm (2 in) suggests 80%–130%; 5–10 cm (2–4 in) suggests 130%–150%; and over 10 cm (4 in) points to 150%–200%. Remember four golden proportions: longer lengths naturally need higher density so the ends stay opulent rather than wispy; curls amplify visual volume on their own (a 180% curly unit already feels generously full); flat-ironing makes hair appear sleeker and slimmer; and a skilled stylist can always thin a lush piece slightly, whereas strands cannot be added to an under-filled unit.',
      },
      {
        type: 'heading',
        text: 'Texture, Skin Undertones & Facial Harmony',
      },
      {
        type: 'paragraph',
        text: 'Textures span mirror-glass straight (Silky Straight) and natural pressed finishes (Yaki and Kinky Straight), through soft waves (Body Wave, Loose Wave), wet-look ripples (Water Wave), and defined curls (Deep Wave, Deep Curly, Kinky Curly). If you plan to blend your front hairline as leave-out, match the texture to your styled hair—and never dry-brush tight curls, which disrupts curl definition and creates frizz.',
      },
      {
        type: 'paragraph',
        text: 'To brighten your complexion, identify your undertone in natural daylight by checking your inner wrist veins, noticing whether silver or gold flatters you more, or holding a crisp white sheet beside your face: cool complexions (blue-violet veins, rosy hints) glow in ash or platinum blondes, cool chestnuts, jet black, and burgundy; warm or olive complexions (greenish veins, golden warmth) come alive in honey, chocolate, caramel, hazelnut, and auburn; and neutral undertones wear nearly the entire spectrum effortlessly. Whenever in doubt, dimensional rooted shades soften facial features far more gracefully than flat single-tone color.',
      },
      {
        type: 'paragraph',
        text: 'Finally, balance the cut to frame your features: oval contours flatter nearly any silhouette and shine in layered bobs; round faces elongate cleanly by avoiding heavy cheek volume; long faces balance verticality with layered waves and curtain bangs (skipping flat, center-parted long lengths); square jawlines soften with delicate layering starting below the chin; heart-shaped faces blossom from chin length downward; and for diamond or pear contours, we fine-tune forehead, cheekbone, and jawline proportions together during your private consultation.',
      },
      {
        type: 'quote',
        text: 'When tone echoes the warmth of your skin and volume respects your frame, nobody sees a wig—they simply see radiance.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'personalizacion-fijacion-autenticidad',
    category: 'personalizacion',
    categoryLabel: 'Customization',
    title: 'Atelier Customization: Comfort Underlays, Authenticity Checks & Lace Prep Order',
    subtitle: 'What to wear underneath to protect fragile edges, how to verify 100% human hair gently, and the exact order to bleach, pluck, and trim lace.',
    readTime: '6 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/journal-custom.jpg',
    imageAlt: 'Editorial portrait featuring jet-black Bone Straight human hair wig with a sleek middle part and melted invisible HD lace',
    imagePosition: 'center 22%',
    house: 'hair',
    houseLabel: 'Hair',
    recommendedProductId: 'seda-straight',
    recommendation: { kind: 'hair', id: 'seda-straight' },
    blocks: [
      {
        type: 'paragraph',
        text: 'What rests between your scalp and your wig cap matters just as much as the hair itself when it comes to breathability, comfort, and protecting your edges.',
      },
      {
        type: 'heading',
        text: 'Underneath the Cap: Protective Caps & Grip Bands',
      },
      {
        type: 'paragraph',
        text: 'Nylon wig caps sleek down hair finely while breathable mesh caps ventilate thicker braids. For delicate or regenerating scalps, bamboo and soft cotton caps prevent friction. When wearing glueless, a velvet wig grip band cushions full hairlines gently, while a medical silicone grip anchors securely over smooth skin—just avoid stacking bulky bands underneath a snug cap so the front never bulges.',
      },
      {
        type: 'heading',
        text: 'Glueless, Wig Tape, or Liquid Adhesive',
      },
      {
        type: 'paragraph',
        text: 'A tailored glueless cap with our internal elastic band remains the healthiest daily habit for your natural edges. On marathon days where you choose extra hold, wig tape keeps cleanup tidy (give skin a break between multi-day wears), and water-based liquid adhesives are gentler than harsh solvents—always run a 24-hour inner-arm patch test and wait 7–10 minutes until tacky before laying down lace.',
      },
      {
        type: 'heading',
        text: 'Gentle Non-Destructive Authenticity Checks',
      },
      {
        type: 'paragraph',
        text: 'Before trimming lace or removing atelier hangtags (which voids exchanges), inspect authenticity safely: look for soft satin reflection in daylight rather than plastic glare, glide fingers downward and upward to feel cuticle alignment, dip two stray shed hairs into a glass of water (real hair gradually absorbs water and sinks), and test low warmth on one hidden nape strand.',
      },
      {
        type: 'steps',
        title: 'Strict order when customizing a human hair frontal',
        items: [
          {
            step: '01',
            title: 'Bleach the knots first (dark shades only)',
            text: 'Turn the lace inside out over a canvas head and clip hair back cleanly. Mix lightener powder with 20-volume developer (1:1 or 1:2) to a thick frosting paste so it never bleeds onto roots. Dab lightly without pressing, check every 10 minutes (15–30 min typical, never over 45), rinse lace-down, and wash with sulfate-free shampoo. For delicate HD film lace, entrust this step to our salon.',
          },
          {
            step: '02',
            title: 'Pluck the hairline gently',
            text: 'Always customize hair density after bleaching and washing so strands sit naturally. On damp hair, tweeze one or two strands in small zigzag intervals along the front centimeter and temples—stopping while the hairline still looks softly full.',
          },
          {
            step: '03',
            title: 'Trim the excess lace last',
            text: 'Comb all hair straight back with clips and use sharp micro-scissors moving outward from the center forehead toward each ear with tiny organic scallops, always leaving 3 to 5 mm of clean lace ahead of the knots so the edge never frays.',
          },
        ],
      },
    ],
  },
  {
    id: 'ritual-diario-mantenimiento',
    category: 'cuidados',
    categoryLabel: 'Care & Wellness',
    title: 'The Daily Ritual: Do’s & Don’ts So Your Crown Looks Brand New for Years',
    subtitle: 'Effortless washing, low-heat discipline, detangling technique, and silk storage to multiply the life of your hair.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/journal-ritual.jpg',
    imageAlt: 'Champagne satin storage bag, botanical sulfate-free elixir, wide-tooth comb, and amethyst crystals on light marble',
    imagePosition: 'center center',
    house: 'hair',
    houseLabel: 'Hair',
    recommendedProductId: 'rizos-amatista',
    recommendation: { kind: 'hair', id: 'rizos-amatista' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Unhurried, consistent care multiplies your crown’s lifespan and preserves that unmistakable day-one silkiness season after season.',
      },
      {
        type: 'dosDonts',
        dosTitle: 'Royal Care Do’s',
        dos: [
          {
            title: 'Cleanse in cool or lukewarm water',
            text: 'Submerge gently for ~5 minutes and smooth lather downward in one direction without rubbing or twisting the lace.',
          },
          {
            title: 'Choose fiber-appropriate formulas',
            text: 'Nourish virgin human hair with gentle sulfate-free shampoo and lightweight conditioner; keep synthetic fibers crisp with synthetic-specific mists and rinses.',
          },
          {
            title: 'Honor thermal limits',
            text: 'Always mist heat protectant before pressing human hair, and never cross 275 °F (~135 °C) on heat-friendly or hybrid fibers.',
          },
          {
            title: 'Detangle always from ends to roots',
            text: 'Finger-comb or glide a wide-tooth comb upward in gentle sections so hand-tied lace knots stay tight and secure.',
          },
          {
            title: 'Rest your crown on a stand or satin pouch',
            text: 'Remove your glueless piece before sleeping and store her in breathable satin or on a smooth block away from direct sun.',
          },
        ],
        dontsTitle: 'Pitfalls to Always Avoid',
        donts: [
          {
            title: 'Never submerge synthetic wigs in hot water',
            text: 'Hot water warps elastic cap memory, frizzes strands, and permanently erases factory curl patterns.',
          },
          {
            title: 'Skip household fabric softeners',
            text: 'They coat delicate hair fibers with waxy residue that weighs down movement and attracts lint.',
          },
          {
            title: 'Never pull dry tape or glue off skin or lace',
            text: 'Always dissolve adhesive softly with an oil-based remover and a warm cloth so neither your hairline nor fine HD lace tears.',
          },
          {
            title: 'Avoid sleeping loose or tossing pieces folded in drawers',
            text: 'Pillow friction rapidly tangles the nape while crushing the cap ruins forehead lace tension.',
          },
          {
            title: 'Avoid harsh sun or over-processing hair',
            text: 'Because wig strands receive zero natural scalp oils, excessive sun exposure or repeated bleach dries the cuticle permanently.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Caring for your crown with the patience reserved for pure silk is the true secret behind multi-year radiance.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'pelucas-medicas-protesis-craneales',
    category: 'cuidados',
    categoryLabel: 'Care & Wellness',
    title: 'Beauty with Empathy: Medical Wigs & Cranial Prosthesis Guide',
    subtitle: 'What matters most for sensitive scalps during chemotherapy or alopecia recovery—and how to navigate insurance documentation calmly.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/journal-empathy.jpg',
    imageAlt: 'Editorial portrait featuring a soft, lightweight chocolate human-hair bob illuminated by gentle window light and sheer lilac curtains',
    imagePosition: 'center 26%',
    house: 'hair',
    houseLabel: 'Hair',
    recommendedProductId: 'bob-parisina',
    recommendation: { kind: 'hair', id: 'bob-parisina' },
    blocks: [
      {
        type: 'paragraph',
        text: 'When hair loss accompanies chemotherapy, radiation, alopecia areata or totalis, lupus, or scarring conditions, engineering priorities shift completely away from everyday fashion caps.',
      },
      {
        type: 'paragraph',
        text: 'While standard fashion wigs count on biological hair underneath to cushion weft seams, a true medical cranial prosthesis is crafted specifically to rest softly against bare, tender, or hypersensitive skin.',
      },
      {
        type: 'heading',
        text: 'Compassionate Cap Engineering for Sensitive Skin',
      },
      {
        type: 'checklist',
        title: 'Comfort details to prioritize',
        items: [
          {
            label: '100% Hand-Tied Bases',
            text: 'Eliminate stiff machine-sewn weft ridges so every fiber moves weightlessly with zero abrasive friction.',
          },
          {
            label: 'Breathable Monofilament Silk Crowns',
            text: 'Creates a soft scalp illusion across the parting while allowing continuous airflow and cooling comfort.',
          },
          {
            label: 'Hypoallergenic Medical Silicone / PU Panels',
            text: 'Warm subtly against bare skin to anchor the prosthesis softly via body heat without irritating glues.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Medical Reimbursement & Insurance Guidance',
      },
      {
        type: 'paragraph',
        text: 'In countries with private health plans such as the United States, select policies partially or fully reimburse durable medical equipment when a physician writes a prescription specifically for a "Cranial Prosthesis"—not a cosmetic "wig"—accompanied by an ICD diagnosis code, a letter of medical necessity, and billing codes such as HCPCS A9282 (or S8095 / L8499 depending on the insurer).',
      },
      {
        type: 'paragraph',
        text: 'Because specific plans (including Original Medicare or non-medical hair thinning) often carry exclusions, always confirm prior authorization directly with your insurance provider before ordering—our salon gladly provides itemized receipts worded appropriately whenever needed.',
      },
      {
        type: 'quote',
        text: 'In every season of life, you deserve to meet your reflection with calm, dignity, and quiet grace.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'masajes-elegir-ritual-presion',
    house: 'massage',
    houseLabel: 'Massage',
    category: 'guias',
    categoryLabel: 'Spa Guides',
    title: 'How to Choose Your Ideal Massage: Relaxing, Deep Tissue, Hot Stones, Drainage, or Couples',
    subtitle: 'Compare real pressure levels, durations, and wellness benefits so you book the exact at-home ritual your body needs.',
    readTime: '6 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-massage.jpg',
    imageAlt: 'Private at-home spa sanctuary with warmed botanical oils, crisp ivory linen, and soft candlelight',
    imagePosition: 'center 25%',
    houseFeatured: true,
    recommendation: { kind: 'service', id: 'massage-relax' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Booking an at-home massage should feel as effortless as choosing the rest you deserve after a busy week or a long flight into Punta Cana. The most common mistake is booking a gentle relaxing flow when your neck has carried tension for weeks, or asking for heavy pressure when your body really needs rhythmic drainage and lightness.',
      },
      {
        type: 'paragraph',
        text: 'At Amatista Massage we offer five signature rituals designed for distinct physical needs. Here is my candid guide to matching pressure, focus, and duration right from your first visit.',
      },
      {
        type: 'table',
        id: 'tbl-masajes-comparativa',
        caption: 'Table 1 · Amatista Massage At-Home Ritual Comparison',
        headers: [
          'Ritual',
          'Typical Pressure',
          'Duration',
          'Primary Focus',
          'Best Suited For',
        ],
        rows: [
          [
            'Amethyst Relaxing Massage',
            'Light to medium',
            '60 or 90 min',
            'Nervous-system calm & deeper rest',
            'Daily stress, poor sleep, or a first at-home massage',
          ],
          [
            'Deep Tissue Release',
            'Medium to firm',
            '60 or 90 min',
            'Upper back, neck, shoulders & knots',
            'Chronic tension, desk posture, or workout recovery',
          ],
          [
            'Hot Stone Ritual',
            'Enveloping medium',
            '75 min',
            'Heated basalt stones & lavender-sandalwood oil',
            'Stiff muscles, chilly AC tension & deep reset',
          ],
          [
            'Lymphatic Wellness Drainage',
            'Very gentle & rhythmic',
            '60 or 90 min',
            'Fluid retention, circulation & body lightness',
            'Tired legs, post-flight swelling, or tropical heat',
          ],
          [
            'Couples Sanctuary Ritual',
            'Customizable',
            '60 or 90 min',
            'Private sequential duo ritual in your home or villa',
            'Anniversaries, weekend unwinds, or East-Zone stays',
          ],
        ],
      },
      {
        type: 'heading',
        text: '60, 75, or 90 Minutes? Picking the Right Length',
      },
      {
        type: 'paragraph',
        text: 'A 60-minute session covers the full body smoothly when tension is mild, or lets us concentrate deeply on back, neck, and legs. If you carry shoulder tightness and also want to slow your mind down completely, 90 minutes transforms the visit by giving every zone unhurried attention. Our Hot Stone Ritual runs 75 minutes so heated basalt glides steadily and safely across key meridians.',
      },
      {
        type: 'checklist',
        title: 'What Alexa brings directly to your door',
        items: [
          {
            label: 'Cushioned, sanitized professional table',
            text: 'Stable frame with ergonomic face cradle, ready for any quiet bedroom or breezy living space.',
          },
          {
            label: 'Fresh, single-visit spa linen',
            text: 'Crisp sheets and clean towels prepared exclusively for your appointment.',
          },
          {
            label: 'Warmed botanical oils & aromatherapy',
            text: 'Satin-finish botanical blends scented with soft lavender and sandalwood that absorb cleanly without heavy residue.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'The best massage is never the most painful one—it is the one that slows your breathing within the very first ten minutes.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'masaje-nocturno-preparacion-hogar',
    house: 'massage',
    houseLabel: 'Massage',
    category: 'rituales',
    categoryLabel: 'At-Home Rituals',
    title: 'How to Prepare Your Space for an At-Home Massage & How Night Hours Work',
    subtitle: 'Three simple steps to turn your bedroom or villa into a private suite, plus Uvero Alto travel fees and +20% night pricing.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/massage-stones.jpg',
    imageAlt: 'Smooth warmed basalt stones arranged beside aromatic botanical oil and rolled linen towel',
    imagePosition: 'center center',
    recommendation: { kind: 'service', id: 'massage-stones' },
    blocks: [
      {
        type: 'paragraph',
        text: 'The quiet luxury of an at-home massage is what happens afterward: zero driving, zero traffic—just stepping directly from the table into a calm evening or deep sleep. Three small details beforehand make the entire session feel seamless.',
      },
      {
        type: 'steps',
        title: 'Your room ready in 3 steps',
        items: [
          {
            step: '01',
            title: 'Clear roughly a 2 × 2.5 meter floor area',
            text: 'This gives plenty of space to unfold the table and move smoothly around you. Keep A/C or fan at a gentle, comfortable temperature.',
          },
          {
            step: '02',
            title: 'Dim the lights and silence notifications',
            text: 'Drawn curtains or a warm lamp signal your body to rest immediately. A calm instrumental playlist adds an effortless spa feel.',
          },
          {
            step: '03',
            title: 'Set out a glass of water & share gate notes',
            text: 'Hydration supports muscle recovery. If you live inside a gated residence or villa (Bávaro, Cap Cana, Vista Cana, or Cocotal), include entry and parking notes when booking.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Hours, Travel from Uvero Alto & Night Rate (+20%)',
      },
      {
        type: 'paragraph',
        text: 'We operate Monday–Friday from 6:00 PM to 11:30 PM and Saturday–Sunday from 9:00 AM to 11:30 PM. Massages starting at 7:00 PM or later carry an automatic +20% night rate surcharge, clearly itemized before you pay your 30% deposit. Travel fees calculate from our Uvero Alto base (Uvero Alto/Macao included US$0, Bávaro/Friusa +US$20, Verón/Vista Cana +US$25, Higüey +US$30, Punta Cana/Cap Cana +US$40, and La Romana/Bayahíbe +US$65), automatically blocking travel buffers on the master calendar.',
      },
      {
        type: 'dosDonts',
        dosTitle: 'What I always recommend',
        dos: [
          {
            title: 'Take a warm shower beforehand',
            text: 'Rinses away thick sunscreen or lotions so warmed botanical oils glide smoothly and nourish skin.',
          },
          {
            title: 'Speak up about pressure anytime',
            text: 'Light, medium, or firm—or shifting focus to a sore shoulder—real-time feedback ensures a tailored session.',
          },
          {
            title: 'Keep 20 unhurried minutes afterward',
            text: 'Stand up slowly, sip water, and skip bright screens to extend deep nighttime calm.',
          },
        ],
        dontsTitle: 'What to avoid right before or after',
        donts: [
          {
            title: 'Eating a heavy meal right before',
            text: 'Wait 60 to 90 minutes after a large meal so lying face-down feels completely comfortable.',
          },
          {
            title: 'Scheduling intense workouts immediately after',
            text: 'Let your relaxed muscles settle and save heavy training for the next morning.',
          },
          {
            title: 'Skipping villa security notes',
            text: 'Confirming gate access in advance prevents delays and protects your full session time.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'When the room is quiet and the linen is already waiting for you, the entire night shifts pace.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'masaje-seguridad-contraindicaciones',
    house: 'massage',
    houseLabel: 'Massage',
    category: 'cuidados',
    categoryLabel: 'Care & Wellness',
    title: 'Safe At-Home Massage: Contraindications, Pregnancy & What to Share Before Your Visit',
    subtitle: 'Thoughtful wellness starts by listening to your body. See when to soften pressure, skip heat, or reschedule calmly.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-massage.jpg',
    imageAlt: 'Bright, serene at-home therapeutic massage setup with crisp clean linens',
    imagePosition: 'center 45%',
    recommendation: { kind: 'service', id: 'massage-lymphatic' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Massage is one of the gentlest ways to release stress and muscular fatigue, yet certain health stages call for modifying pressure, skipping heat, or waiting for medical clearance before we begin.',
      },
      {
        type: 'table',
        id: 'tbl-masaje-seguridad',
        caption: 'Table 2 · Quick Safety Checklist Before Booking',
        headers: [
          'Situation',
          'Recommendation',
          'Ritual Guidance',
          'Booking Note',
        ],
        rows: [
          [
            'Fever or active infection',
            'Postpone visit',
            'Skip all massage styles until fully recovered',
            'We gladly reschedule once you feel well',
          ],
          [
            'Acute injury, bruising, or recent surgery',
            'Consult doctor / avoid area',
            'Skip deep tissue and hot stones over the site',
            'Share approximate date and exact area',
          ],
          [
            'Pregnancy',
            'Specialized adaptation',
            'Avoid abdominal pressure & intense heat; very gentle care only with medical OK',
            'Include gestational weeks in your notes',
          ],
          [
            'Pronounced varicose veins',
            'Avoid direct pressure',
            'Skip firm strokes over sensitive vein areas',
            'Note the zone so we work gently around it',
          ],
          [
            'Fresh beach sunburn',
            'Wait until redness calms',
            'Avoid warm oils, friction, and basalt stones',
            'Important in tropical sun—let us know ahead',
          ],
        ],
      },
      {
        type: 'checklist',
        title: 'Helpful wellness notes to include at booking',
        items: [
          {
            label: 'Focus areas & sensitive zones',
            text: 'For example: “neck and shoulders,” “skip right ankle,” or “no scalp work please.”',
          },
          {
            label: 'Skin allergies or scent sensitivities',
            text: 'If your skin reacts to fragrance or essential oils, we can use a softer neutral oil base.',
          },
          {
            label: 'Relevant medical context',
            text: 'Uncontrolled blood pressure, pregnancy, circulatory issues, or recent surgery are kept confidential so every stroke stays safe.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Respecting your body’s boundaries is part of true luxury: knowing what to avoid is what makes rest genuinely restorative.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'pestanas-clasicas-hibridas-volumen-lifting',
    house: 'lashes',
    houseLabel: 'Lashes',
    category: 'guias',
    categoryLabel: 'Lash Guides',
    title: 'Classic, Hybrid, Soft Volume, or Lash Lift: Choosing the Best Set for Your Eye Shape',
    subtitle: 'A practical editorial guide to silk extensions and keratin lifts that flatter your eyes without weighing down natural lashes.',
    readTime: '6 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-lashes.jpg',
    imageAlt: 'Editorial close-up showcasing featherlight silk and hybrid lash extensions with a natural finish',
    imagePosition: 'center 24%',
    houseFeatured: true,
    recommendation: { kind: 'service', id: 'lashes-hybrid' },
    blocks: [
      {
        type: 'paragraph',
        text: 'A truly refined lash set never feels heavy or masks your natural features. The secret is selecting a style that honors your natural lash strength, flatters your eye shape, and fits how you actually live—office, beach, gym, or evenings out.',
      },
      {
        type: 'table',
        id: 'tbl-pestanas-estilos',
        caption: 'Table 3 · Amatista Lashes Service Comparison',
        headers: [
          'Service',
          'Technique',
          'Visual Finish',
          'Visit Time',
          'Suggested Refill',
        ],
        rows: [
          [
            'Silk Classic Lashes',
            '1 extension per 1 natural lash',
            'Clean elegance, like effortless mascara',
            '90 min',
            'Every 2–3 weeks',
          ],
          [
            'Atelier Hybrid Set',
            'Blend of classics + soft fans',
            'Textured editorial fullness with soft lift',
            '105 min',
            'Every 2–3 weeks',
          ],
          [
            'Soft Russian Volume',
            'Handcrafted airy volume fans',
            'Plush, expressive yet weightless frame',
            '120 min',
            'Every 2–3 weeks',
          ],
          [
            'Lash Lift & Tint',
            'Keratin curl on your natural lashes',
            'Awake, lifted gaze with zero extensions',
            '60 min',
            'Every 6–8 weeks',
          ],
          [
            '2–3 Week Refill',
            'Gentle lash bath + precision infill',
            'Restored symmetry & retention',
            '60 min',
            'Per natural lash cycle',
          ],
        ],
      },
      {
        type: 'heading',
        text: 'Mapping Harmony for Your Eye Shape',
      },
      {
        type: 'checklist',
        title: 'Flattering designs without overdoing length',
        items: [
          {
            label: 'Almond eyes',
            text: 'Nearly every map flatters; a subtle Cat Eye softly elongates the outer corner with elegance.',
          },
          {
            label: 'Round or prominent eyes',
            text: 'A gentle open-to-outer sweep balances width and softens symmetry without opening too tall in the center.',
          },
          {
            label: 'Hooded or smaller eyes',
            text: 'Refined lifted curls (such as C+ or soft D) clear the mobile lid and visually brighten your gaze.',
          },
          {
            label: 'Sensitive eyes or minimal makeup routines',
            text: 'Silk Classic extensions or a Keratin Lash Lift & Tint look crisp and featherlight from morning to night.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'When curl and length respect your natural lashes, nobody asks where you got them done—they just ask if you came back from vacation.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'pestanas-retencion-clima-tropical-higiene',
    house: 'lashes',
    houseLabel: 'Lashes',
    category: 'cuidados',
    categoryLabel: 'Care & Retention',
    title: 'Making Your Lashes Last in Punta Cana: Hygiene, Beach Days & First 24 Hours',
    subtitle: 'Humidity, sea salt, and facial oils all test lash adhesive. Follow this easy routine to keep every fan fluffy and healthy.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-lashes.jpg',
    imageAlt: 'Defined eyes with clean, separated silk lash extensions in soft natural daylight',
    imagePosition: 'center 48%',
    recommendation: { kind: 'service', id: 'lashes-refill' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Living or vacationing in the Caribbean plays by different rules for lash retention. Sweat, salty breeze, SPF, and rich creams gradually weaken adhesive bonds if left sitting along the lash line. Surprisingly, the biggest retention mistake is skipping washes out of fear they will fall out.',
      },
      {
        type: 'steps',
        title: '30-second daily lash bath',
        items: [
          {
            step: '01',
            title: 'Apply an oil-free lash cleanser',
            text: 'With eyes closed, sweep a soft cloud of foam downward with a clean lash brush from lid to tips.',
          },
          {
            step: '02',
            title: 'Rinse gently with cool water',
            text: 'Skip harsh direct shower spray; cup fresh water in your hands to remove salt, sweat, and residue completely.',
          },
          {
            step: '03',
            title: 'Pat dry and brush once fully dry',
            text: 'Blot gently without rubbing using a lint-free towel, then comb upward once dry with your clean spoolie.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Habits that protect retention',
        dos: [
          {
            title: 'Rinse after the beach or pool',
            text: 'Sea salt and chlorine leave crusty residue that stiffens fans; a quick fresh-water rinse makes a dramatic difference.',
          },
          {
            title: 'Sleep on your back or a satin pillowcase',
            text: 'Cuts down mechanical friction along outer corners, which usually shed earliest.',
          },
          {
            title: 'Book refills every 2 to 3 weeks',
            text: 'Arriving with 40%–50% retention keeps maintenance quick and supports long-term natural lash health.',
          },
        ],
        dontsTitle: 'Habits that shorten lash wear',
        donts: [
          {
            title: 'Oil-based cleansers or bi-phase removers around eyes',
            text: 'Oils and rich balms soften adhesive bonds and cause premature shedding.',
          },
          {
            title: 'Heavy steam in the first 24 hours',
            text: 'Skip saunas, piping-hot showers, and intense steam right after your appointment.',
          },
          {
            title: 'Rubbing, tugging, or pulling extensions',
            text: 'Always book a gentle professional removal to protect your natural follicles.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Clean lashes every night do not just stay fluffier—they literally last weeks longer.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'unas-manicura-rusa-soft-gel-acrilico',
    house: 'nails',
    houseLabel: 'Nails',
    category: 'guias',
    categoryLabel: 'Nail Guides',
    title: 'Russian Manicure, Soft Gel (Gel-X), or Sculpted Acrylic: An Honest Guide to Each System',
    subtitle: 'Strength, flexibility, visit time, and flattering shapes so your hands stay polished through everyday life.',
    readTime: '6 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-nails.jpg',
    imageAlt: 'Polished hands wearing mirror-shine rosy nude Soft Gel manicure',
    imagePosition: 'center 28%',
    houseFeatured: true,
    recommendation: { kind: 'service', id: 'nails-soft-gel' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Not every manicure serves the same routine: typing all day calls for a flexible, comfortable length, while three weeks of travel demands durable sealing with zero lifting. Knowing how each system performs on your natural nail helps you pick beyond a trend photo.',
      },
      {
        type: 'table',
        id: 'tbl-unas-sistemas',
        caption: 'Table 4 · Amatista Nails System Comparison',
        headers: [
          'System',
          'Feel & Structure',
          'Approx. Wear',
          'Visit Time',
          'Best For',
        ],
        rows: [
          [
            'Russian Manicure & Gel',
            'On your natural length, dry cuticle prep & light builder coat',
            '2–3 weeks',
            '75 min',
            'Minimalist clean finish & tight grow-out near the cuticle',
          ],
          [
            'Soft Gel / Gel-X',
            'Featherlight full-cover gel extension, flexible & comfy',
            '3–4 weeks',
            '105 min',
            'Short to medium refined lengths without stiff weight',
          ],
          [
            'Sculpted Acrylic',
            'Ultra-firm architecture resistant to impact',
            '3–4 weeks (with refill)',
            '120 min',
            'Longer lengths, brittle nails, or hands-on schedules',
          ],
          [
            'Builder Gel Refill',
            'Rebalances apex & refreshes color at grow-out',
            '2–3 extra weeks',
            '75 min',
            'Protecting your natural nail while extending your set',
          ],
        ],
      },
      {
        type: 'heading',
        text: 'Choosing Your Most Flattering Nail Shape',
      },
      {
        type: 'checklist',
        title: 'Silhouettes that balance elegance & practicality',
        items: [
          {
            label: 'Short or medium almond',
            text: 'Visually elongates fingers and shrugs off everyday bumps thanks to soft tapered sides.',
          },
          {
            label: 'Short square / squoval',
            text: 'Timeless, editorial, and ultra-practical in milky whites, soft nudes, or micro-French tips.',
          },
          {
            label: 'Ballerina / coffin',
            text: 'Chic and statement-making on medium to longer extensions in sculpted acrylic or Soft Gel.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'True luxury nails begin with calm cuticle care and crisp sealing that still looks tailored in week two.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'unas-cuidado-playa-sol-retiro-seguro',
    house: 'nails',
    houseLabel: 'Nails',
    category: 'cuidados',
    categoryLabel: 'Care & Longevity',
    title: 'Flawless Nails in Tropical Weather: Beach, Sunscreen & Safe Gel Removal',
    subtitle: 'Prevent yellowing, premature lifting, and the hidden plate damage caused by peeling gel off at home.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-nails.jpg',
    imageAlt: 'Close-up of short glossy sculpted nails with nourished cuticles',
    imagePosition: 'center 52%',
    recommendation: { kind: 'service', id: 'nails-russian-gel' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Across Punta Cana and Bávaro, bright sun, saltwater, chlorine, and tinted or chemical sunscreens can subtly dull or yellow light shades like milky white and pale blush. Pair that with the single most damaging habit—peeling gel off by hand—and natural nails quickly feel thin and sore.',
      },
      {
        type: 'steps',
        title: 'Easy upkeep between appointments',
        items: [
          {
            step: '01',
            title: 'Hydrate cuticles every night',
            text: 'One drop of cuticle oil before bed keeps surrounding skin supple and prevents dry hangnails.',
          },
          {
            step: '02',
            title: 'Rinse palms after applying SPF',
            text: 'Certain sunscreens and self-tanners carry pigments that gradually stain pastel top coats if left sitting for hours.',
          },
          {
            step: '03',
            title: 'Stay inside your 2–3 week refill window',
            text: 'Past week three or four, grown-out weight shifts forward and raises leverage risk or breaks.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Always do',
        dos: [
          {
            title: 'Wear gloves for household cleaning',
            text: 'Detergents and degreasers dry out the free edge and dull mirror top coats.',
          },
          {
            title: 'Choose gentle soak-off or pro removal',
            text: 'Keeps the upper keratin layers of your natural nail intact between sets.',
          },
          {
            title: 'Mention prior gel or acrylic when booking',
            text: 'So we reserve unhurried soak-off time inside your appointment slot.',
          },
        ],
        dontsTitle: 'Always skip',
        donts: [
          {
            title: 'Peeling or picking off gel and Soft Gel',
            text: 'Every peeled flake lifts real layers of natural nail plate that take months to grow back.',
          },
          {
            title: 'Using nails as tools',
            text: 'Popping cans or scraping stickers stresses the tip and invites hairline lifting.',
          },
          {
            title: 'Ignoring a lifted edge trapping moisture',
            text: 'Keep it clean and dry and schedule a quick repair to protect natural nail health.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'A healthy nail plate underneath is the real secret behind colors that look expensive for weeks.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'pedicura-spa-higiene-esterilizacion',
    house: 'nails',
    houseLabel: 'Nails',
    category: 'rituales',
    categoryLabel: 'Rituals & Hygiene',
    title: 'At-Home Spa Pedicures & Salon-Grade Sterilization: What to Expect Every Visit',
    subtitle: 'How we care for sanitized tools in every mobile nail visit and keep feet soft year-round in coastal weather.',
    readTime: '4 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-nails.jpg',
    imageAlt: 'Immaculate professional manicure and spa pedicure presentation at home',
    imagePosition: 'center 18%',
    recommendation: { kind: 'service', id: 'nails-spa-pedi' },
    blocks: [
      {
        type: 'paragraph',
        text: 'An at-home manicure or spa pedicure delivers unmatched ease, yet peace of mind begins with hygiene. When we open our kit beside you, every metal implement and single-use tool should reflect crisp salon-grade sanitation.',
      },
      {
        type: 'checklist',
        title: 'Hygiene standards we uphold at every visit',
        items: [
          {
            label: 'Disinfected & sterilized metal implements',
            text: 'Nippers, pushers, and bits are thoroughly cleaned, sterilized, and sealed fresh before arriving at your home.',
          },
          {
            label: 'Single-use disposable files & buffers',
            text: 'Cardboard files, buffers, and orangewood sticks are never reused between guests.',
          },
          {
            label: 'Gentle heel & cuticle refinement',
            text: 'Progressive exfoliation and rich moisture with zero aggressive cutting that triggers rough rebound dryness.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Open sandals and beach sand across La Altagracia dry heels rapidly. Between spa pedicures, a nourishing evening cream and drying carefully between toes after swimming keep gel glossy and skin velvet-soft.',
      },
      {
        type: 'quote',
        text: 'Real luxury also shows in what rarely grabs headlines: calm order, quiet care, and spotless hygiene the moment we open our case.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'cosmetica-guia-cuidado-encaje-cabello',
    house: 'cosmetics',
    houseLabel: 'Cosmetics',
    category: 'guias',
    categoryLabel: 'Hair Apothecary',
    title: 'How to Layer Serum, Edge Control & HD Lace Kit Without Buildup or Weight',
    subtitle: 'The exact order and tiny amounts that give human hair mirror shine and keep HD lace melt spotless all day.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/cosmetics-serum.jpg',
    imageAlt: 'Amber dropper bottle of silk hair serum resting on light marble beside golden accents',
    imagePosition: 'center center',
    houseFeatured: true,
    recommendation: { kind: 'cosmetic', id: 'cosmetics-serum' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Even the finest HD Lace wig loses bounce when overloaded with heavy products. Because wig hair receives zero natural scalp oils, it loves featherlight nourishment—applied strictly in minimal layers and the right sequence.',
      },
      {
        type: 'table',
        id: 'tbl-cosmetica-capilar',
        caption: 'Table 5 · Hair Apothecary Dosage Guide',
        headers: [
          'Essential',
          'Texture / Finish',
          'When to Apply',
          'Ideal Amount',
        ],
        rows: [
          [
            'Silk & Amethyst Hair Serum',
            'Dry argan-silk elixir',
            'Mid-lengths to ends after washing or styling',
            '1 to 2 drops (never on lace)',
          ],
          [
            'Invisible Hold Edge Control',
            'Flexible hold, zero white flakes',
            'Edges & baby hairs only with fine brush',
            'Whisper-thin layer',
          ],
          [
            'HD Lace Care Ritual Kit',
            'Melt band + comb + gentle mousse',
            'During glueless hairline setting',
            '1–2 pumps mousse, band 10 min',
          ],
        ],
      },
      {
        type: 'steps',
        title: 'Clean layering order',
        items: [
          {
            step: '01',
            title: 'Set the HD lace melt first',
            text: 'Smooth a light layer of mousse across the hairline and secure the satin-elastic melt band for about 10 minutes while finishing makeup.',
          },
          {
            step: '02',
            title: 'Define baby hairs with Edge Control',
            text: 'Once dry, lift the band and sculpt edges lightly with Invisible Hold Edge Control to avoid dull flaky buildup.',
          },
          {
            step: '03',
            title: 'Seal ends last',
            text: 'Warm 1–2 drops of Silk & Amethyst Hair Serum between palms and glide only through mid-lengths and ends for effortless mirror shine.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'On virgin hair and HD lace, less product always translates into lighter movement, cleaner freshness, and extra years of wear.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'cosmetica-ritual-piel-labios-sinergia',
    house: 'cosmetics',
    houseLabel: 'Cosmetics',
    category: 'cuidados',
    categoryLabel: 'Skin, Spa & Lips',
    title: 'From Spa to Everyday Ritual: Dry Oil, Botanical Mist & Pearl Gloss in Warm Climates',
    subtitle: 'Featherlight textures crafted for Caribbean humidity—and how to bundle them with US$0 shipping on your appointment day.',
    readTime: '4 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/cosmetics-gloss.jpg',
    imageAlt: 'Pearl sheen lip gloss shades in pearl, dusty rose, and golden honey on pale stone',
    imagePosition: 'center center',
    recommendation: { kind: 'cosmetic', id: 'cosmetics-body-oil' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Warm tropical air calls for smart textures: hydration that leaves skin luminous immediately without sticky heaviness under the sun. Our body and face essentials bring the quiet calm of our spa rituals directly into your morning and evening routine.',
      },
      {
        type: 'checklist',
        title: 'Three simple gestures to elevate daily care',
        items: [
          {
            label: 'Hydrating Botanical Mist (before serum or makeup)',
            text: 'An ultrafine floral spray with gentle niacinamide that cools and refreshes skin after sunshine or dry A/C.',
          },
          {
            label: 'Velvet Spa Body Oil (over lightly damp skin)',
            text: 'Right after showering, a few drops of dry oil in Lavender & Sandalwood or Golden Vanilla lock in a soft satin sheen.',
          },
          {
            label: 'Pearl Sheen Lip Gloss (Pearl, Dusty Rose, or Golden Honey)',
            text: 'Cushiony, non-sticky shine designed to pair effortlessly with minimal makeup.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Enjoy Maison Amatista synergy',
        dos: [
          {
            title: 'Bundle essentials with your Massage, Lash, or Nail visit',
            text: 'When you have an appointment in your Bag, Alexa brings your products on visit day with US$0 shipping.',
          },
          {
            title: 'Store bottles away from direct sun',
            text: 'Keeping oils and gloss in a cool drawer preserves botanical aroma and silky texture.',
          },
        ],
        dontsTitle: 'Quick reminders to avoid',
        donts: [
          {
            title: 'Applying body oil near your eyes before lashes',
            text: 'Reserve dry oil for arms, collarbone, and legs, keeping the eye contour completely clean.',
          },
          {
            title: 'Using too much oil at once',
            text: 'Applying to slightly damp skin doubles satin softness using half the product.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Small daily gestures—a cool mist, a serene scent, a cushiony gloss—turn ordinary routines into quiet rituals.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'maquillaje-clima-tropical-punta-cana-novias-eventos',
    category: 'cuidados',
    categoryLabel: 'Tropical Makeup',
    title: 'Tropical-Climate Makeup: How to Keep Bridal & Event Glam Luminous in Punta Cana Humidity',
    subtitle: 'Skin prep, what makeup primer actually does, and how to lock everything down with setting spray for weddings and events in Cap Cana, Bávaro, and Casa de Campo.',
    readTime: '6 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-makeup.jpg',
    imageAlt: 'Editorial portrait of luminous humidity-resistant makeup beside rose-gold brushes and glass serum bottle',
    imagePosition: 'center 22%',
    house: 'makeup',
    houseLabel: 'Makeup',
    featured: false,
    houseFeatured: true,
    recommendation: { kind: 'service', id: 'makeup-bridal' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Whether you are walking down the aisle on a Cap Cana beach, hosting a wedding weekend in Uvero Alto, or dressing for dinner in Punta Cana or Casa de Campo, Caribbean humidity and ocean breeze quickly test heavy foundations. Long-lasting tropical bridal or social makeup relies on breathable thin layers rather than caking on extra powder.',
      },
      {
        type: 'heading',
        text: 'What Does Makeup Primer Do in Humid Weather?',
      },
      {
        type: 'paragraph',
        text: 'Moisturizer nourishes the skin, while primer creates a thin gripping and smoothing veil between skincare and complexion products. It helps minimize separation around the T-zone, softens texture, and slows heat-triggered oxidation. In tropical weather we pair a gentle oil-control primer strictly on the nose and forehead with a lightweight hydrating primer on the cheeks.',
      },
      {
        type: 'heading',
        text: 'How Setting Spray Locks Makeup Without Heaviness',
      },
      {
        type: 'paragraph',
        text: 'Unlike a simple refreshing facial mist, setting spray uses featherlight polymers that knit cream and powder layers into one flexible, sweat-resistant film. For destination weddings we mist two ultra-fine layers: one right after cream products and a final seal after translucent powder.',
      },
      {
        type: 'table',
        id: 'tbl-makeup-tropical-en',
        caption: 'Table · Tropical humidity-proof layering protocol',
        headers: ['Step', 'Use in Humid Weather', 'Avoid', 'Key Benefit'],
        rows: [
          ['1. Skin prep', 'Gentle cleanse, toner & lightweight gel moisturizer', 'Heavy occlusive oils right before foundation', 'Stops foundation from slipping'],
          ['2. Primer', 'Gripping primer in T-zone, light veil on cheeks', 'Thick silicone layers across entire face', 'Controls shine without stiffness'],
          ['3. Base & powder', 'Thin long-wear layers & finely milled translucent powder', 'Heavy silica powders under flash', 'Zero flashback in photos'],
          ['4. Setting spray', 'Two fine mists from 25 cm (10 in)', 'Drenching skin in heavy droplets', 'Fresh, seamless wear all night'],
        ],
      },
      {
        type: 'checklist',
        title: '48-Hour Wedding & Event Prep Checklist',
        items: [
          {
            label: 'Gentle exfoliation 48h prior (not day-of)',
            text: 'Smooth texture two days ahead so skin stays calm and evenly hydrated on event morning.',
          },
          {
            label: 'Flash-friendly SPF notice',
            text: 'For daytime beach ceremonies, let us know if you plan to wear SPF so we prevent white cast in photography.',
          },
          {
            label: 'Coordinate hair + makeup together',
            text: 'Bundle HD Lace wig prep, soft waves, or silk lashes with your bridal or guest makeup visit directly in your villa.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'In the tropics, the longest-lasting makeup is always the one that respects your skin: thin layers, smart primer, and balanced setting.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'maquillaje-social-quinceanera-automaquillaje-guia',
    category: 'guias',
    categoryLabel: 'Service Guides',
    title: 'Social Glam, Bridal, Quinceañera, or Self-Makeup Lesson: Choosing Your Ideal Session',
    subtitle: 'Compare duration, finishes, and published USD pricing for destination weddings, photoshoots, graduations, and 1-on-1 at-home lessons in Punta Cana.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-makeup.jpg',
    imageAlt: 'Editorial makeup brushes, serum dropper, and natural window light on an ivory marble vanity',
    imagePosition: 'center 25%',
    house: 'makeup',
    houseLabel: 'Makeup',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'makeup-social' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Different occasions call for different lighting strategies and session times. Beach photography or a quinceañera shoot requires flash-tested dimension, whereas a rehearsal dinner, graduation, or destination wedding benefits from tailored longevity and prep.',
      },
      {
        type: 'table',
        id: 'tbl-makeup-services-en',
        caption: 'Table · Amatista Makeup published menu (Uvero Alto base)',
        headers: ['Service', 'Duration', 'Best For', 'Ref. Rate'],
        rows: [
          ['Social & Event Glam', '75 min', 'Dinners, galas, graduations, evenings out', 'US$75'],
          ['Bridal Makeup (Trial Included)', '120 min', 'Destination weddings in Punta Cana, Cap Cana & Casa de Campo', 'US$185'],
          ['Bridal Party & Guests', '75 min', 'Bridesmaids, mothers of the bride & villa groups', 'US$85'],
          ['Editorial / Quinceañera / Shoot', '90 min', 'Beach shoots, maternity, quinceañeras & brand work', 'US$95'],
          ['Private Self-Makeup Lesson', '120 min', 'Hands-on 1-on-1 coaching with your own makeup bag', 'US$110'],
        ],
      },
      {
        type: 'steps',
        title: 'How to Get the Best Result from an In-Villa Makeup Visit',
        items: [
          {
            step: '01',
            title: 'Set a chair near natural window light',
            text: 'Daylight ensures seamless undertone matching across face, neck, and shoulders.',
          },
          {
            step: '02',
            title: 'Arrive with a clean, lightly hydrated face',
            text: 'Skip heavy facial oils or tinted moisturizers before Alexa arrives for optimal grip.',
          },
          {
            step: '03',
            title: 'Share your dress palette and finish preference',
            text: 'Note whether you prefer soft matte satin or luminous tropical glow inside your booking form.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'We Recommend',
        dos: [
          {
            title: 'Book early for wedding weekends & groups',
            text: 'That secures uninterrupted travel and prep blocks to your villa or resort residence.',
          },
          {
            title: 'Bring your own everyday kit to a private lesson',
            text: 'We show you how to use what you already own and only suggest essential upgrades.',
          },
        ],
        dontsTitle: 'Skip on Event Day',
        donts: [
          {
            title: 'Facial waxing or aggressive extractions day-of',
            text: 'These can leave redness or disrupt smooth foundation adhesion.',
          },
          {
            title: 'Introducing new acids or retinols 24h before',
            text: 'Keep skincare calm and hydrating during the week leading up to your event.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Great makeup never hides who you are—it highlights the calm confidence you carry into a memorable evening.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'precios-masajes-punta-cana-resort-vs-domicilio',
    category: 'guias',
    categoryLabel: 'Pricing & Zones',
    title: 'Punta Cana Massage Prices: Resort Spa vs. Private At-Home Service',
    subtitle: 'Transparent USD & DOP rate breakdown including Uvero Alto base travel fees and evening/night massage hours compared with typical resort menus.',
    readTime: '6 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-massage.jpg',
    imageAlt: 'Calm private in-villa massage table draped in crisp linen with warmed botanical oils',
    imagePosition: 'center center',
    house: 'massage',
    houseLabel: 'Massage',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'massage-relax' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Travelers researching Punta Cana massage prices quickly spot a wide gap between all-inclusive resort spas and private mobile massage in their villa or Airbnb. Resort spa menus commonly layer facility overhead, taxes, and automatic service charges on top of the headline price.',
      },
      {
        type: 'paragraph',
        text: 'Maison Amatista publishes every rate upfront in both USD and DOP (ref. US$1 = RD$61.50). Alexa brings a portable spa table, fresh linens, and warmed botanical oils right to your door—just your selected ritual plus the clear travel fee from Uvero Alto.',
      },
      {
        type: 'table',
        id: 'tbl-massage-prices-en',
        caption: 'Table · Published private massage rates (USD)',
        headers: ['Ritual', 'Duration', 'Base Rate', '30% Deposit'],
        rows: [
          ['Amethyst Relaxing Massage', '60 / 90 min', 'US$85 / US$120', 'US$26 / US$36'],
          ['Deep Tissue Release', '60 / 90 min', 'US$95 / US$135', 'US$29 / US$41'],
          ['Hot Stone Ritual', '75 min', 'US$110', 'US$33'],
          ['Lymphatic Wellness Drainage', '60 / 90 min', 'US$100 / US$140', 'US$30 / US$42'],
          ['Couples Sanctuary Ritual', '60 / 90 min', 'US$160 / US$225', 'US$48 / US$68'],
        ],
      },
      {
        type: 'checklist',
        title: 'Clear Zone Travel Fees from Our Uvero Alto Base',
        items: [
          { label: 'Uvero Alto / Macao', text: 'US$0 (included in the base service price).' },
          { label: 'Bávaro / Friusa', text: '+US$20 per visit (including Los Corales & El Cortecito).' },
          { label: 'Verón / Vista Cana & Higüey', text: '+US$25 Verón / Vista Cana · +US$30 Higüey.' },
          { label: 'Punta Cana / Cap Cana', text: '+US$40 per visit (Ciudad Las Canas & Punta Cana Village).' },
          { label: 'La Romana / Bayahíbe / Casa de Campo', text: '+US$65 per private scheduled visit.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Nighttime massage hours: appointments beginning at 7:00 PM or later (Mon–Fri 6:00 PM – 11:30 PM · Sat–Sun 9:00 AM – 11:30 PM) automatically calculate a +20% night surcharge before you confirm your 30% hold. Zero hidden add-ons at the door.',
      },
      {
        type: 'quote',
        text: 'Relaxation begins before the first minute on the table—when pricing, arrival time, and privacy are crystal clear.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'spa-privado-villas-casa-de-campo-la-romana-bayahibe',
    category: 'cuidados',
    categoryLabel: 'Villas & Destinations',
    title: 'Private In-Villa Massage & Beauty in Casa de Campo, La Romana & Bayahíbe',
    subtitle: 'Bundle massage, nails, lashes, and makeup inside your private villa without leaving the estate or paying separate transfers.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/massage-stones.jpg',
    imageAlt: 'Heated basalt stones and botanical massage oil prepared for a private villa spa session',
    imagePosition: 'center center',
    house: 'massage',
    houseLabel: 'Massage',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'massage-couples' },
    blocks: [
      {
        type: 'paragraph',
        text: 'If you are staying at a private villa in Casa de Campo, a residence in La Romana, or along the beach in Bayahíbe, driving out to a salon can take half an afternoon. Maison Amatista brings mobile wellness and beauty straight to your villa by advance appointment.',
      },
      {
        type: 'table',
        id: 'tbl-la-romana-villa-en',
        caption: 'Table · Logistics overview for La Romana, Casa de Campo & Bayahíbe',
        headers: ['Detail', 'How It Works', 'Benefit'],
        rows: [
          ['Zone travel fee', '+US$65 from Uvero Alto', 'Transparent flat transfer per scheduled visit'],
          ['Calendar buffer', '75 min travel blocked each way', 'Punctual arrival without rushed back-to-backs'],
          ['Available services', 'Massage, lashes, nails, makeup & wig delivery', 'One trusted specialist across 6 disciplines'],
          ['International guests', 'DR transfer or WhatsApp / IG DM concierge', 'Bilingual ES/EN booking coordination'],
        ],
      },
      {
        type: 'steps',
        title: 'Three Steps to Arrange an In-Villa Spa Afternoon',
        items: [
          {
            step: '01',
            title: 'Pre-register visitor gate access',
            text: 'For Casa de Campo or gated estates, simply leave Alexa’s visitor details with security ahead of your appointment time.',
          },
          {
            step: '02',
            title: 'Pick a shaded terrace or cool room',
            text: 'Massage uses open space for a portable table; nails and makeup pair best with a small table and daylight.',
          },
          {
            step: '03',
            title: 'Add cosmetics with US$0 delivery',
            text: 'Serum, body oil, or pearl lip gloss added to your Bag arrive with Alexa on session day at zero shipping cost.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'When your villa becomes your private spa, vacation finally moves at the pace it was meant to.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'masaje-pareja-nocturno-airbnb-villa-punta-cana',
    category: 'cuidados',
    categoryLabel: 'Couples Rituals',
    title: 'Couples & Nighttime Massage in Your Punta Cana Airbnb or Bávaro Villa',
    subtitle: 'Enjoy a quiet restorative ritual after beach days or excursions, with real evening & night availability from 7:00 PM to 11:30 PM.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/massage-stones.jpg',
    imageAlt: 'Warm basalt stones and folded spa linens arranged for an evening couples massage ritual',
    imagePosition: 'center center',
    house: 'massage',
    houseLabel: 'Massage',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'massage-couples' },
    blocks: [
      {
        type: 'paragraph',
        text: 'After a full day on a catamaran, golf course, or beach in Bávaro, Los Corales, Cocotal, or Punta Cana, dressing up and sitting in traffic for a spa slot is the last thing you want. Our Couples Sanctuary Ritual comes directly to your Airbnb, condo, or villa—including evening and night hours.',
      },
      {
        type: 'checklist',
        title: 'How the At-Home Couples Ritual Works',
        items: [
          {
            label: 'Transparent duration & rate',
            text: '60 min for US$160 or 90 min for US$225 (plus transparent zone travel fee from Uvero Alto). Structured as a curated sequential duo experience in full privacy.',
          },
          {
            label: 'Evening & late-night slots',
            text: 'Mon–Fri 6:00 PM – 11:30 PM and Sat–Sun 9:00 AM – 11:30 PM. Slots starting at 7:00 PM+ automatically apply the +20% night rate.',
          },
          {
            label: 'Complete setup brought to you',
            text: 'We carry a professional spa table, crisp linen, and warmed lavender-sandalwood botanical oils. Just take a warm shower beforehand and dim the lights.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Best Practices',
        dos: [
          {
            title: 'Reserve 24–48h ahead for weekends',
            text: 'Friday and Saturday night slots fill earliest during peak Punta Cana travel weeks.',
          },
          {
            title: 'Share pressure preferences in advance',
            text: 'Note whether each guest prefers soft, medium, or firm deep-tissue pressure in the booking notes.',
          },
        ],
        dontsTitle: 'Avoid Right Before Your Session',
        donts: [
          {
            title: 'Heavy meals or alcohol right beforehand',
            text: 'Give yourself about 60 minutes after dinner and drink plenty of water.',
          },
          {
            title: 'Active sunburn with hot stones',
            text: 'Let us know if skin is sun-sensitive so we adjust oil glides and skip heat.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'Ending a sunny Punta Cana day in total quiet inside your own villa is one of the simplest luxuries of any trip.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'guia-spa-privado-uvero-alto-cap-cana',
    category: 'guias',
    categoryLabel: 'Local Guide',
    title: 'Uvero Alto, Macao & Cap Cana Private Spa Guide: Travel Fees, Access & Mobile Care',
    subtitle: 'US$0 travel fee from our Uvero Alto / Macao base and discreet in-villa visits across Cap Cana, Ciudad Las Canas, and Puntacana Resort & Club.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-massage.jpg',
    imageAlt: 'Sunlit private villa massage setup with clean white linens in eastern Dominican Republic',
    imagePosition: 'center center',
    house: 'massage',
    houseLabel: 'Massage',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'massage-deep' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Uvero Alto and Cap Cana anchor the quietest coastal corridors in La Altagracia. While resorts along Uvero Alto and Playa Macao—near Breathless, Dreams Onyx, Excellence, and Nickelodeon—carry high spa markups, our operating base sits right in Uvero Alto, giving local residents and villa guests US$0 travel.',
      },
      {
        type: 'paragraph',
        text: 'To the south, Cap Cana, Ciudad Las Canas, and Puntacana Resort & Club offer serene private villas where travelers prefer discreet, punctual, bilingual care without leaving the community.',
      },
      {
        type: 'table',
        id: 'tbl-uvero-capcana-en',
        caption: 'Table · Uvero Alto vs. Cap Cana mobile service overview',
        headers: ['Zone', 'Travel from Base', 'Buffer Blocked', 'Key Advantage'],
        rows: [
          ['Uvero Alto / Macao', 'US$0 (included)', '15 min each way', 'Our home base: maximum slot flexibility'],
          ['Bávaro / Friusa', '+US$20', '25 min each way', 'Fast access to Los Corales, El Cortecito & condos'],
          ['Verón / Vista Cana', '+US$25', '35 min each way', 'Direct coverage for villas and residential communities'],
          ['Cap Cana / Punta Cana', '+US$40', '45 min each way', 'Discreet in-villa care including Puntacana Resort'],
        ],
      },
      {
        type: 'checklist',
        title: 'What You Can Coordinate in One Visit',
        items: [
          { label: 'Therapeutic wellness', text: 'Deep tissue, relaxing amethyst massage, hot stone ritual, or lymphatic drainage (60–90 min).' },
          { label: 'Full event & wedding prep', text: 'Silk lash extensions, Russian manicure or Soft Gel, social glam, or bridal makeup.' },
          { label: 'Resort visitor note', text: 'Staying inside a hotel? Please confirm first whether your resort permits outside visitor entry. Private villas and Airbnbs simply share gate access and exact location.' },
        ],
      },
      {
        type: 'quote',
        text: 'Operating from Uvero Alto keeps northern Punta Cana US$0 travel while delivering scheduled punctuality all the way to Cap Cana and La Romana.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'cejas-laminado-henna-visagismo-guia',
    category: 'guias',
    categoryLabel: 'Service Guides',
    title: 'Brow Lamination, Henna, or Face Mapping: Choosing the Right Design for Your Face',
    subtitle: 'Compare techniques, wear time, and published at-home rates across Punta Cana, Uvero Alto, Bávaro, Cap Cana, and La Romana for naturally balanced brows.',
    readTime: '5 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-brows.jpg',
    imageAlt: 'Editorial close-up portrait of softly feathered laminated eyebrows in warm morning daylight',
    imagePosition: 'center 22%',
    house: 'brows',
    houseLabel: 'Brows',
    featured: false,
    houseFeatured: true,
    recommendation: { kind: 'service', id: 'brows-lamination-hybrid' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Thoughtful brow design balances your entire expression without looking harsh or drawn-on. The right protocol depends on whether you want to lift unruly hairs, softly fill sparse gaps without daily pencil, or simply keep a symmetrical natural arch through precision face mapping.',
      },
      {
        type: 'paragraph',
        text: 'Before removing a single hair, Alexa maps key landmarks using your eye bone structure, nose bridge, and natural growth pattern—preserving your real fullness and avoiding overly thin or forced arches.',
      },
      {
        type: 'table',
        id: 'tbl-brows-compare-en',
        caption: 'Table · Amatista Brows Service Menu Comparison (from Uvero Alto)',
        headers: ['Service', 'Duration', 'Best For', 'Rate'],
        rows: [
          ['Precision Brow Mapping & Shaping', '30 min', 'Clean, symmetrical natural shape without tint', 'US$25'],
          ['Brow Shaping & Natural Henna Tint', '45 min', 'Soft shaded fullness over sparse areas', 'US$38'],
          ['Brow Lamination & Keratin Nourish', '50 min', 'Feathered, lifted styling for fine or unruly hairs', 'US$52'],
          ['Full Brow Ritual (Lamination + Hybrid Tint)', '60 min', 'Maximum definition, volume, and lasting color', 'US$65'],
          ['Eye Frame Duo (Brow Design + Lash Lift)', '75 min', 'Refreshing brows & natural lashes in one visit', 'US$68'],
        ],
      },
      {
        type: 'steps',
        title: 'What Happens During Your At-Home Brow Visit',
        items: [
          {
            step: '01',
            title: 'Cleansing & custom face mapping',
            text: 'We gently remove sunscreen or makeup residue and draft exact symmetry markers tailored to your natural arch.',
          },
          {
            step: '02',
            title: 'Hair-safe treatment tailored to your goals',
            text: 'Natural henna, long-wear hybrid tint, or keratin lamination is timed carefully to protect every hair follicle.',
          },
          {
            step: '03',
            title: 'Gentle shaping & soothing finish',
            text: 'We refine the outline with tweezers or hypoallergenic soft wax and seal with a calming balm plus simple aftercare rules.',
          },
        ],
      },
      {
        type: 'dosDonts',
        dosTitle: 'Recommended',
        dos: [
          {
            title: 'Let brows grow for 2 to 3 weeks prior',
            text: 'Having full natural hair gives Alexa the canvas needed to build a balanced arch and conceal gaps harmoniously.',
          },
          {
            title: 'Bundle with Lash Lift or social glam',
            text: 'Combine brow styling with a keratin lash lift or event makeup in one visit to save travel time and fees from Uvero Alto.',
          },
        ],
        dontsTitle: 'Avoid before your appointment',
        donts: [
          {
            title: 'Retinol, exfoliating acids, or peels 5 days prior',
            text: 'Active resurfacing ingredients sensitize the skin and increase redness during waxing or lamination.',
          },
          {
            title: 'Trimming brow hairs at home the same day',
            text: 'Uneven trims interrupt the upward drape of lamination and soften the feathered effect.',
          },
        ],
      },
      {
        type: 'quote',
        text: 'The most flattering brows never look painted on—they frame your expression effortlessly and save you time every morning.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
  {
    id: 'cejas-cuidado-clima-tropical-playa-punta-cana',
    category: 'cuidados',
    categoryLabel: 'Tropical Care',
    title: 'How to Make Brow Lamination & Henna Last Longer in Punta Cana’s Climate',
    subtitle: 'First 24–48 hour dry rules, protecting tint from ocean salt, pool chlorine, and sunscreen oils, and realistic touch-up intervals for humid weather.',
    readTime: '4 min read',
    dateLabel: 'Dec 2026 · Maison Amatista',
    image: 'assets/house-brows.jpg',
    imageAlt: 'Close-up of naturally shaped brows and hydrated skin in soft Caribbean daylight',
    imagePosition: 'center 25%',
    house: 'brows',
    houseLabel: 'Brows',
    featured: false,
    houseFeatured: false,
    recommendation: { kind: 'service', id: 'brows-henna' },
    blocks: [
      {
        type: 'paragraph',
        text: 'Caribbean humidity, ocean salt, pool chlorine, and oil-rich sunscreens fade henna skin stain faster and loosen brow lamination hold if you skip simple first-48-hour care.',
      },
      {
        type: 'checklist',
        title: 'Sun, Beach & Humidity Protection Checklist',
        items: [
          { label: 'First 24 hours (lamination & henna)', text: 'Keep brows completely dry: avoid direct shower water, steam, sauna, swimming, and heavy sweating.' },
          { label: 'Apply sunscreen carefully', text: 'Smooth SPF around the brow perimeter instead of rubbing thick creams or mineral oils across fresh henna stain.' },
          { label: 'Nightly brushing & light nourishment', text: 'From day two onward, comb upward with a clean spoolie and use a tiny drop of nourishing serum or light oil after lamination.' },
          { label: 'Gentle oil-free cleansing', text: 'Stick to mild gel cleansers—bi-phase oil removers lift both henna skin stain and hybrid tint prematurely.' },
        ],
      },
      {
        type: 'table',
        id: 'tbl-brows-aftercare-en',
        caption: 'Table · Expected Wear Time & Touch-Up Schedule in Warm Climates',
        headers: ['Treatment', 'Expected Wear', 'Suggested Touch-Up', 'Key Care Rule'],
        rows: [
          ['Precision Brow Mapping', '2 to 3 weeks', 'Every 2–3 weeks', 'Avoid tweezing outside the mapped arch'],
          ['Natural Henna Tint', '5–10 days skin · 3–4 wks hair', 'Every 3–4 weeks', 'Skip scrubs & oil-based cleansers'],
          ['Keratin Lamination', '5 to 7 weeks', 'Every 6–8 weeks', 'Brush daily & hydrate tips lightly'],
          ['Lamination + Hybrid Tint', '5–7 wks lift · 4–6 wks hair', 'Every 6 weeks', 'Skip beach/sauna for initial 48h'],
        ],
      },
      {
        type: 'quote',
        text: 'Honoring the first 24 dry hours and gentle cleansing is the difference between brows lasting a week or a full effortless month.',
        author: 'Alexa · Maison Amatista',
      },
    ],
  },
];

