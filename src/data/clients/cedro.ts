import { createProviderInfo, SHARED_BANK_ACCOUNT } from "@/data/shared/provider";
import type { IntegralLuxuryProposalData } from "@/types/proposal";

export const cedroProposal: IntegralLuxuryProposalData = {
  slug: "cedro",
  template: "integral-luxury",
  metadata: {
    quoteNumber: "MEGA-202602-RCC",
    projectTitle:
      "Modernización Integral de Seguridad Electrónica, CCTV IP y Control de Acceso Biométrico",
    date: "21 de diciembre de 2026",
    validityDays: 20,
    client: {
      building: "Conjunto Residencial Cedro Verde",
      attention: "Consejo de Administración",
      audience: "Consejo de Administración y Copropietarios",
      address: "Bogotá D.C., Colombia",
      stratum: "Propiedad Horizontal Residencial",
    },
    provider: createProviderInfo(
      "MEGA-202602-RCC",
      "el Conjunto Residencial Cedro Verde"
    ),
  },
  clientLogoPath: "/images/clients/cedro/logo-cedro-verde.webp",
  propertyStats:
    "321 apartamentos · 4 torres · 2 niveles de sótano · 21 bicicleteros",
  heroEyebrow: "Cotización N.º MEGA-202602-RCC · Garantía de Precio Fijo",
  heroTitle: "Modernización Integral de Seguridad Electrónica,",
  heroHighlight: "CCTV IP y Control de Acceso Biométrico",
  heroSummary:
    "Presentación ejecutiva para el Consejo de Administración y Copropietarios del Conjunto Residencial Cedro Verde. Solución llave en mano con 100% de cobertura verificada en planos, auditoría real en central OMT y garantía contractual de precio fijo.",
  heroMetrics: [
    {
      id: "cctv-ip",
      value: 75,
      suffix: " Cámaras 4MP",
      label: "Cobertura CCTV IP Nueva",
      detail: "+ 5 NVR dedicados y 7 discos duros",
      accent: "emerald",
    },
    {
      id: "faciales",
      value: 39,
      suffix: " Terminales",
      label: "Control Biométrico Facial",
      detail: "12 de 10.000 usuarios + 27 de 1.500",
      accent: "cyan",
    },
    {
      id: "red-fibra",
      value: 1,
      displayOverride: "1 km Fibra",
      label: "Infraestructura y Red PoE",
      detail: "12 switches PoE + tubería EMT/SCH40",
      accent: "cyan",
    },
    {
      id: "plazo",
      value: 90,
      suffix: " Días",
      label: "Plazo de Ejecución",
      detail: "12 semanas · Esquema 50% / 50%",
      accent: "gold",
    },
  ],
  cctvDiagnostic: {
    totalReported: 81,
    operationalCount: 60,
    operationalPercent: 74.1,
    stableCount: 58,
    intermittentCount: 2,
    intermittentNote: "192.168.1.18 y 192.168.1.4",
    outOfServiceCount: 21,
    outOfServicePercent: 25.9,
    explicitFailures: 13,
    missingOrBlack: 8,
    monitors: [
      {
        monitor: "Sup. Izq. (AOC 5×5)",
        active: "24",
        activeTone: "ok",
        failures: "1",
        finding: "Sótanos, parqueaderos y ANPR; 1 en NO VIDEO.",
      },
      {
        monitor: "Inf. Izq. (Samsung)",
        active: "17",
        activeTone: "ok",
        failures: "1",
        finding: "Perimetrales, rampa visitantes y lobby; 1 sin conexión.",
      },
      {
        monitor: "Sup. Der. (Caixun 4×4)",
        active: "12",
        activeTone: "warn",
        failures: "4",
        finding:
          "Fila inferior completa sin video (3 NO LINK + 1 Hikvision).",
      },
      {
        monitor: "Inf. Der. (Lumixen 5×5)",
        active: "7",
        activeTone: "fail",
        failures: "7 + 11",
        finding:
          "Activas D6 (juegos) y D7 (gym); 7 caídas fijas de red y 11 vacíos/negros.",
      },
    ],
    alerts: [
      {
        id: "escaleras-abiertas",
        severity: "critical",
        title: "3 Escaleras Abiertas desde Plazoleta hacia Sótanos",
        description:
          "Accesos en recepción/portería, vestier/mantenimiento y zona BBQ sin cerramiento ni control. Se incluyen 3 puertas en vidrio templado con zócalo, bisagra hidráulica, electroimán y control facial.",
      },
      {
        id: "cableado-expuesto",
        severity: "warning",
        title: "Cableado Expuesto, Obsolescencia y Puntos Ciegos",
        description:
          "Cámaras con más de 10 años, cableado sin tubería EMT, empalmes en cinta y cámara del ascensor Torre 2 inoperativa hace ~6 meses. Migración a red IP profesional con 1 km de fibra óptica y tubería EMT.",
      },
      {
        id: "cuarto-herramientas",
        severity: "warning",
        title: "Cuarto de Herramientas y Zonas Comunes sin Trazabilidad",
        description:
          "Hurtos previos de herramientas por llaves compartidas. Se implementa control biométrico facial diferenciado en 4 torres, gimnasio (24h mayores de edad), kínder, salón de juegos y alerta sonora en cuarto de bombas.",
      },
      {
        id: "protocolo-incendios",
        severity: "compliance",
        title: "Protocolo Normativo Contra Incendios",
        description:
          "Todas las puertas controladas contarán con botón No Touch, liberación local de emergencia y desbloqueo remoto general desde recepción ante cualquier eventualidad.",
      },
    ],
    comparison: [
      {
        current: "60/81 cámaras operativas (25,9% sin cobertura) y red inestable",
        proposed: "75 cámaras IP 4MP nuevas, 5 NVR dedicados y 1 km de fibra óptica",
      },
      {
        current: "3 escaleras abiertas desde plazoleta hacia sótanos sin control",
        proposed: "3 puertas en vidrio templado con zócalo, bisagra hidráulica, electroimán y facial",
      },
      {
        current: "Acceso vehicular sin esclusa, manual y con guarda fijo en caseta",
        proposed: "Reubicación de talanquera, doble validación (Placa + Rostro) y centralización OMT",
      },
      {
        current: "Llaves compartidas sin trazabilidad en zonas comunes y torres",
        proposed: "39 terminales biométricas faciales con perfiles diferenciados y protocolo incendio",
      },
    ],
  },
  vehicularFocus: {
    eyebrow: "02 · Foco Crítico Operativo",
    title: "Problemática del Acceso Vehicular y Solución de Esclusa",
    subtitle:
      "El acceso vehicular representa hoy la mayor vulnerabilidad operativa y el mayor sobrecosto en vigilancia física debido a equipos fuera de servicio y un diseño físico que anula la esclusa.",
    problems: [
      {
        title: "6 meses fuera de servicio",
        detail:
          "Lectores faciales, cámaras LPR (placas) y antenas TAG inoperativos por fallas de software, cajas de conexión y tubería colapsada.",
      },
      {
        title: 'Efecto "Trencito" (Sin Esclusa)',
        detail:
          "La talanquera y el portón están demasiado pegados, anulando la función de esclusa y permitiendo el ingreso pegado de vehículos no autorizados.",
      },
      {
        title: "Operación manual y sobrecosto",
        detail:
          "Se sostiene con minuta en papel y un guarda fijo en la caseta vehicular.",
      },
      {
        title: "Equipos en desuso",
        detail:
          "Pedestal ZK de placas obsoleto que debe retirarse; además de retos de lectura por vidrios polarizados.",
      },
    ],
    solutions: [
      {
        title: "Reubicación física de talanquera",
        detail:
          "Separación respecto al portón para conformar una esclusa vehicular real (ver plano CV-008).",
      },
      {
        title: "Reductores de velocidad y señalización",
        detail:
          "Control de flujo en ingreso y salida vehicular con demarcación clara para residentes y visitantes.",
      },
      {
        title: "Doble validación (Placa + Rostro)",
        detail:
          "Priorizada especialmente en la salida vehicular para impedir hurtos de vehículos.",
      },
      {
        title: "Optimización de vigilancia",
        detail:
          "Al habilitar intercomunicación facial con portería y centralización en OMT, se libera el guarda fijo de la caseta vehicular.",
      },
    ],
    evidences: [
      {
        id: "ev-af-vehicular",
        code: "AF-08-007 / 013",
        title: "Salida e Ingreso Vehicular — Propuesta de Mejoramiento",
        subtitle: "Comparativo visual Antes y Después",
        description:
          "Comparativo visual de salida e ingreso vehicular con propuesta de reubicación de talanquera, señalización de seguridad y validación biométrica/ANPR.",
        imagePath: "/images/clients/cedro/anexos/af-vehicular.webp",
        width: 1023,
        height: 723,
        metrics: [
          { label: "Esclusa", value: "Talanquera separada", tone: "emerald" },
          { label: "Validación", value: "Placa + Rostro", tone: "cyan" },
        ],
      },
      {
        id: "ev-cv008",
        code: "CV-008",
        title: "Recepción, Acceso Vehicular y Traslado de Talanquera",
        subtitle: "Plano técnico arquitectónico",
        description:
          "2 cámaras ANPR, traslado de talanquera, servidor central, 4 pantallas, 6 faciales existentes y 3 propuestos + botón No Touch.",
        imagePath: "/images/clients/cedro/planos/cv008.webp",
        width: 1024,
        height: 724,
        metrics: [
          { label: "ANPR", value: "2", tone: "cyan" },
          { label: "Faciales", value: "6 exist. + 3 prop.", tone: "emerald" },
          { label: "Central OMT", value: "4 pantallas", tone: "gold" },
        ],
      },
    ],
  },
  blueprints: [
    {
      id: "cv001",
      code: "CV-001",
      title: "Plano CV-001 · Sótano General",
      subtitle: "Cobertura CCTV y 8 Faciales en Torres",
      description:
        "9 cámaras existentes, 5 domos PTZ de apoyo, 2 cámaras fijas IP propuestas y 8 estaciones faciales de acceso a torres con electroimán y brazo hidráulico.",
      imagePath: "/images/clients/cedro/planos/cv001.webp",
      width: 1280,
      height: 905,
      metrics: [
        { label: "Existentes", value: "9", tone: "neutral" },
        { label: "Domos apoyo", value: "5", tone: "cyan" },
        { label: "IP Fijas", value: "2", tone: "gold" },
        { label: "Faciales", value: "8", tone: "emerald" },
      ],
    },
    {
      id: "cv002",
      code: "CV-002",
      title: "Plano CV-002 · Semisótano General",
      subtitle: "Cobertura CCTV y 10 Faciales en Torres",
      description:
        "11 cámaras existentes, 3 domos PTZ de apoyo, 3 cámaras fijas IP propuestas y 10 estaciones faciales de acceso a torres con electroimán y brazo hidráulico.",
      imagePath: "/images/clients/cedro/planos/cv002.webp",
      width: 1280,
      height: 905,
      metrics: [
        { label: "Existentes", value: "11", tone: "neutral" },
        { label: "Domos apoyo", value: "3", tone: "cyan" },
        { label: "IP Fijas", value: "3", tone: "gold" },
        { label: "Faciales", value: "10", tone: "emerald" },
      ],
    },
    {
      id: "cv006",
      code: "CV-006",
      title: "Plano CV-006 · Torre 1",
      subtitle: "Acceso Biométrico y CCTV Torre 1",
      description:
        "1 cámara existente, 1 domo de apoyo Wi-Fi/IP y 2 estaciones faciales de acceso con electroimán y brazo hidráulico.",
      imagePath: "/images/clients/cedro/planos/cv006.webp",
      width: 1024,
      height: 724,
      metrics: [
        { label: "Existentes", value: "1", tone: "neutral" },
        { label: "Domos apoyo", value: "1", tone: "cyan" },
        { label: "Faciales", value: "2", tone: "emerald" },
      ],
    },
    {
      id: "cv003",
      code: "CV-003",
      title: "Plano CV-003 · Torre 2",
      subtitle: "Acceso Biométrico y CCTV Torre 2",
      description:
        "1 cámara existente, 1 domo de apoyo Wi-Fi/IP y 2 estaciones faciales de acceso con electroimán y brazo hidráulico.",
      imagePath: "/images/clients/cedro/planos/cv003.webp",
      width: 1280,
      height: 905,
      metrics: [
        { label: "Existentes", value: "1", tone: "neutral" },
        { label: "Domos apoyo", value: "1", tone: "cyan" },
        { label: "Faciales", value: "2", tone: "emerald" },
      ],
    },
    {
      id: "cv004",
      code: "CV-004",
      title: "Plano CV-004 · Torre 3",
      subtitle: "Acceso Biométrico y CCTV Torre 3",
      description:
        "1 cámara existente, 1 domo de apoyo Wi-Fi/IP y 2 estaciones faciales de acceso con electroimán y brazo hidráulico.",
      imagePath: "/images/clients/cedro/planos/cv004.webp",
      width: 1280,
      height: 905,
      metrics: [
        { label: "Existentes", value: "1", tone: "neutral" },
        { label: "Domos apoyo", value: "1", tone: "cyan" },
        { label: "Faciales", value: "2", tone: "emerald" },
      ],
    },
    {
      id: "cv007",
      code: "CV-007",
      title: "Plano CV-007 · Torre 4",
      subtitle: "Acceso Biométrico y CCTV Torre 4",
      description:
        "1 cámara existente, 1 domo de apoyo Wi-Fi/IP y 2 estaciones faciales de acceso con electroimán y brazo hidráulico.",
      imagePath: "/images/clients/cedro/planos/cv007.webp",
      width: 1024,
      height: 724,
      metrics: [
        { label: "Existentes", value: "1", tone: "neutral" },
        { label: "Domos apoyo", value: "1", tone: "cyan" },
        { label: "Faciales", value: "2", tone: "emerald" },
      ],
    },
    {
      id: "cv005",
      code: "CV-005",
      title: "Plano CV-005 · Bicicleteros (12 al 21)",
      subtitle: "Sótano / Semisótano Torre 3",
      description:
        "2 cámaras existentes, 8 domos PTZ de apoyo, 2 cámaras fijas IP propuestas y 4 estaciones faciales de acceso.",
      imagePath: "/images/clients/cedro/planos/cv005.webp",
      width: 1280,
      height: 905,
      metrics: [
        { label: "Existentes", value: "2", tone: "neutral" },
        { label: "Domos apoyo", value: "8", tone: "cyan" },
        { label: "IP Fijas", value: "2", tone: "gold" },
        { label: "Faciales", value: "4", tone: "emerald" },
      ],
    },
    {
      id: "cv008",
      code: "CV-008",
      title: "Plano CV-008 · Recepción y Vehicular",
      subtitle: "Portería, Esclusa y Central OMT",
      description:
        "Ubicación de cámaras ANPR, traslado propuesto de talanquera, estaciones faciales (6 existentes + 3 propuestas), servidor y central de monitoreo.",
      imagePath: "/images/clients/cedro/planos/cv008.webp",
      width: 1024,
      height: 724,
      metrics: [
        { label: "ANPR", value: "2", tone: "cyan" },
        { label: "Faciales", value: "9 totales", tone: "emerald" },
        { label: "Central", value: "OMT + Servidor", tone: "gold" },
      ],
    },
    {
      id: "cv009",
      code: "CV-009",
      title: "Plano CV-009 · Kínder / Salón Niños",
      subtitle: "Control de Acceso Peatonal Kínder",
      description:
        "1 control de acceso facial propuesto, 1 botón No Touch y 1 cámara domo IP/Wi-Fi propuesta.",
      imagePath: "/images/clients/cedro/planos/cv009.webp",
      width: 1024,
      height: 724,
      metrics: [
        { label: "Facial", value: "1", tone: "emerald" },
        { label: "No Touch", value: "1", tone: "gold" },
        { label: "Domo IP", value: "1", tone: "cyan" },
      ],
    },
  ],
  beforeAfterAnexos: [
    {
      id: "af_vehicular",
      code: "AF-08-007 / 013",
      title: "Acceso Vehicular (Antes y Después)",
      subtitle: "Adecuación de esclusa, talanquera y señalización",
      description:
        "Comparativo visual de salida e ingreso vehicular con propuesta de reubicación de talanquera, señalización y control de acceso automatizado.",
      imagePath: "/images/clients/cedro/anexos/af-vehicular.webp",
      width: 1023,
      height: 723,
    },
    {
      id: "af_escaleras",
      code: "AF-07-012 / 019",
      title: "Escaleras hacia Sótano",
      subtitle: "Cerramiento en vidrio templado + control biométrico",
      description:
        "Cerramiento propuesto con puerta en vidrio templado, electroimán, brazo hidráulico y terminal facial.",
      imagePath: "/images/clients/cedro/anexos/af-escaleras.webp",
      width: 1023,
      height: 723,
    },
    {
      id: "af_kinder",
      code: "AF-07-001",
      title: "Acceso Zona Kínder",
      subtitle: "Control biométrico y bloqueo por reservas activas",
      description:
        "Implementación de control facial, electroimán y brazo hidráulico en puerta de acceso al kínder.",
      imagePath: "/images/clients/cedro/anexos/af-kinder.webp",
      width: 1023,
      height: 723,
    },
    {
      id: "af_torre4",
      code: "AF-07-015 / 016",
      title: "Acceso Principal Torre 4",
      subtitle: "Cerramiento en vidrio templado y terminal facial",
      description:
        "Puerta en vidrio templado con control facial de entrada y salida en lobby de Torre 4.",
      imagePath: "/images/clients/cedro/anexos/af-torre4.webp",
      width: 1023,
      height: 723,
    },
    {
      id: "af_sotano_torre",
      code: "AF-07-013",
      title: "Acceso de Sótano a Torre",
      subtitle: "Cierre automático y validación biométrica",
      description:
        "Adecuación de puerta existente con brazo hidráulico, electroimán y lector facial.",
      imagePath: "/images/clients/cedro/anexos/af-sotano-torre.webp",
      width: 1023,
      height: 723,
    },
    {
      id: "af_ingreso_sotanos",
      code: "AF-07-014 / 017",
      title: "Ingreso de Sótanos a Torres (Doble Hoja)",
      subtitle: "Control biométrico sobre puertas existentes",
      description:
        "Puertas metálicas de doble hoja equipadas con electroimán, brazo hidráulico y terminal facial.",
      imagePath: "/images/clients/cedro/anexos/af-ingreso-sotanos.webp",
      width: 1023,
      height: 723,
    },
  ],
  investmentSystems: [
    {
      id: "01",
      name: "Control de Acceso Biométrico",
      category: "hw",
      isTop3: true,
      subtotal: 43967721,
      percentage: 25.8,
      accentColor: "#10B981",
      bullets: [
        "12 terminales faciales alta capacidad (DS-K1T673DWX-E1, 10.000 usuarios).",
        "27 terminales faciales (DS-K1T343MWX, 1.500 usuarios).",
        "18 electroimanes de alta retención con soporte en Z/L.",
        "1 controladora peatonal (2 puertas) + sensor de apertura y buzzer sonoro en cuarto de bombas.",
      ],
    },
    {
      id: "03",
      name: "Sistema de Videovigilancia (CCTV IP)",
      category: "hw",
      isTop3: true,
      subtotal: 40636737,
      percentage: 23.9,
      accentColor: "#059669",
      bullets: [
        "75 cámaras IP 4MP (DS-2CD1343G2-LIU).",
        "5 grabadores NVR.",
        "7 discos duros dedicados.",
      ],
    },
    {
      id: "02",
      name: "Infraestructura, Canalización y Red",
      category: "hw",
      isTop3: true,
      subtotal: 35203543,
      percentage: 20.7,
      accentColor: "#38BDF8",
      bullets: [
        "1 km de fibra óptica (6 o 12 hilos).",
        "12 switches PoE (8 + 4).",
        "Cableado UTP Cat 5, cable neopreno, cable dúplex, tubería EMT, ICH 40 / SCH40, canastilla y 60+ cajas técnicas.",
      ],
    },
    {
      id: "04",
      name: "Instalación, Puesta en Marcha y Acompañamiento",
      category: "obra",
      isTop3: false,
      subtotal: 21140000,
      percentage: 12.4,
      accentColor: "#D4AF37",
      bullets: [
        "Instalación integral y reemplazo de faciales actuales de entradas por equipos de 10.000 usuarios.",
        "Tendido, fusión, manejo y certificación operativa de la fibra óptica.",
        "Configuración, pruebas integrales y acompañamiento a la Administración para enrolamiento de residentes.",
      ],
    },
    {
      id: "05",
      name: "Central de Monitoreo y Respaldo Eléctrico",
      category: "hw",
      isTop3: false,
      subtotal: 15080396,
      percentage: 8.9,
      accentColor: "#A78BFA",
      bullets: [
        "1 servidor de gestión dedicado (32 GB RAM, 1 TB almacenamiento, Ryzen 7 / Core i7, pantalla y periféricos).",
        "4 monitores profesionales Dahua de 32 pulgadas.",
        "3 UPS y 5 gabinetes rack (1 principal + 4 auxiliares) con multitomas.",
      ],
    },
    {
      id: "06",
      name: "Adecuación Física (Puertas de Vidrio)",
      category: "obra",
      isTop3: false,
      subtotal: 14117649,
      percentage: 8.3,
      accentColor: "#F87171",
      bullets: [
        "3 puertas en vidrio templado completas con zócalo, bisagra hidráulica y electroimán (cierre de escaleras abiertas a sótanos).",
        "1 adecuación física de puerta en vidrio para ingreso controlado desde zonas comunes.",
      ],
    },
  ],
  financialSummary: {
    subtotal: 170146046,
    ivaRate: 0.19,
    ivaAmount: 32327749,
    total: 202473795,
    advance50Percent: 101236898,
    balance50Percent: 101236897,
    apartmentsCount: 321,
    totalPerApartment: 630759,
    installmentPerApartment: 315380,
    top3Percentage: 70.4,
  },
  schedule: {
    totalDays: 90,
    totalWeeks: 12,
    defaultStartDate: "2027-01-07",
    holidayNote:
      "Inicio por defecto proyectado el jueves 7 de enero de 2027 (siguiente día hábil al Día de Reyes, 6 de enero). Si se toma el primer día hábil posterior al puente festivo colombiano por Ley Emiliani (lunes 11/01/2027), la ventana equivalente es 12 de enero al 12 de abril de 2027.",
    originalReferenceNote:
      "Rango de referencia de la propuesta original: 28/11/2026 → 26/02/2027 (90 días calendario exactos).",
    phases: [
      {
        id: "fase-1",
        code: "Fase 1",
        title: "Diagnóstico y Replanteo",
        weeks: [1, 2],
        accent: "cyan",
        deliverables: [
          "Auditoría punto a punto en sitio.",
          "Validación de rutas de fibra óptica.",
          "Replanteo de 39 puntos faciales y 75 cámaras IP.",
          "Suscripción de acta de inicio.",
        ],
      },
      {
        id: "fase-2",
        code: "Fase 2",
        title: "Infraestructura, EMT y Fibra",
        weeks: [2, 3, 4, 5],
        accent: "cyan",
        deliverables: [
          "Tendido de 1 km de fibra óptica y canastilla.",
          "Instalación de tubería EMT/SCH40 y 60+ cajas técnicas.",
          "Montaje de 5 gabinetes rack y 12 switches PoE.",
        ],
      },
      {
        id: "fase-3",
        code: "Fase 3",
        title: "Puertas de Vidrio y Esclusa",
        weeks: [4, 5, 6],
        accent: "gold",
        deliverables: [
          "Instalación de 3 puertas en vidrio templado hacia sótanos.",
          "Adecuación de puerta de acceso desde zonas comunes.",
          "Reubicación de talanquera vehicular y montaje de electroimanes.",
        ],
      },
      {
        id: "fase-4",
        code: "Fase 4",
        title: "Montaje CCTV IP y Biométricos",
        weeks: [6, 7, 8, 9],
        accent: "emerald",
        deliverables: [
          "Instalación de 75 cámaras IP 4MP y 39 terminales faciales.",
          "Montaje de 5 NVR y 7 discos duros dedicados.",
          "Puesta en sitio de servidor central, 4 monitores de 32\" y 3 UPS.",
        ],
      },
      {
        id: "fase-5",
        code: "Fase 5",
        title: "Configuración y Protocolo Incendios",
        weeks: [9, 10, 11],
        accent: "emerald",
        deliverables: [
          "Integración total en plataforma central de gestión.",
          "Activación de doble validación vehicular (Placa + Rostro).",
          "Pruebas de liberación automática por emergencia y botón No Touch.",
        ],
      },
      {
        id: "fase-6",
        code: "Fase 6",
        title: "Enrolamiento y Entrega Final",
        weeks: [11, 12],
        accent: "gold",
        deliverables: [
          "Acompañamiento a la Administración en registro de residentes.",
          "Capacitación operativa a guardas y personal de central OMT.",
          "Entrega documental y acta de recibo a satisfacción.",
        ],
      },
    ],
  },
  commercialTerms: {
    paymentSchemeTitle: "Esquema de Forma de Pago (50% / 50%)",
    paymentSchemeSubtitle:
      "Hitos claros alineados al inicio de obra y al acta de recibo a satisfacción del Conjunto Residencial Cedro Verde.",
    taxNote:
      "IVA 19% calculado sobre base gravable de $170.146.046 COP conforme al Art. 454 del Estatuto Tributario.",
    validityNote:
      "Validez de la oferta: 20 días calendario contados desde el 21 de diciembre de 2026.",
    bankAccount: {
      ...SHARED_BANK_ACCOUNT,
      nit: "860.072.115-7",
    },
    guarantee: {
      title: "Garantía de Ejecución Integral y Precio Fijo",
      statement:
        "MEGASEGURIDAD LTDA. garantiza la ejecución integral y puesta en funcionamiento del proyecto por el valor total ofertado, sin generar costos adicionales para el Conjunto Residencial Cedro Verde si durante la instalación se requieren mayores cantidades de cableado, canalización, conectores, accesorios o materiales necesarios para cumplir el alcance contratado.",
      exclusionNote:
        "Aplica a materiales de instalación; no comprende equipos activos adicionales a las cantidades establecidas en la propuesta.",
    },
    phases: [
      {
        step: "01",
        percentage: "50%",
        title: "Anticipo",
        amount: 101236898,
        note: "A la firma del contrato para inicio de obra.",
      },
      {
        step: "02",
        percentage: "50%",
        title: "Saldo Final",
        amount: 101236897,
        note: "Contra entrega y acta de recibo a satisfacción.",
      },
    ],
  },
};
