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
    featured: true,
    recommendedProductId: 'imperial-bodywave',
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
    recommendedProductId: 'bob-parisina',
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
    recommendedProductId: 'miel-balayage',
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
    recommendedProductId: 'seda-straight',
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
    recommendedProductId: 'rizos-amatista',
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
    recommendedProductId: 'bob-parisina',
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
    featured: true,
    recommendedProductId: 'imperial-bodywave',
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
    recommendedProductId: 'bob-parisina',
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
    recommendedProductId: 'miel-balayage',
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
    recommendedProductId: 'seda-straight',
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
    recommendedProductId: 'rizos-amatista',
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
    recommendedProductId: 'bob-parisina',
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
];

