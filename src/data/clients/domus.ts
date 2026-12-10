import {
  createProviderInfo,
  SHARED_BANK_ACCOUNT,
} from "@/data/shared/provider";
import type { LuxuryProposalData } from "@/types/proposal";

const FINANCIAL_SUMMARY = {
  subtotal: 58700125,
  discountRate: 0.09,
  discountAmount: 5283011,
  discountedSubtotal: 53417114,
  ivaRate: 0.19,
  ivaAmount: 10149252,
  total: 63566366,
  grossTotalWithoutDiscount: 69853149,
  totalSavings: 6286783,
  advance50Percent: 31783183,
  balance50Percent: 31783183,
} as const;

export const domusProposal: LuxuryProposalData = {
  slug: "domus",
  template: "luxury",
  metadata: {
    quoteNumber: "MEGA-20261978",
    projectTitle: "Actualización de CCTV y Control de Ingresos",
    date: "22 de noviembre de 2026",
    validityDays: 20,
    client: {
      building: "Edificio Domus",
      attention: "Sandra Novoa",
      audience: "Consejo de Administración y Copropietarios",
      address: "Calle 19a #104a-53, Bogotá D.C.",
      stratum: "Estrato 6",
    },
    provider: createProviderInfo("MEGA-20261978", "el Edificio Domus"),
  },
  hero: {
    eyebrow: "Control de Accesos y Seguridad · Bogotá",
    titlePrefix: "Ingreso Ágil, ",
    titleHighlight: "Seguro y Autónomo",
    titleSuffix: " para el Edificio Domus",
    summary:
      "Una solución completa y estética para el edificio: residentes que pueden ingresar con la lectura de placas o por la puerta peatonal en segundos; visitantes que solo pueden ingresar con autorización del residente y registro facial y de placas, ventanilla segura para domicilios y estación de trabajo para el vigilante.",
    highlights: [
      "Autonomía en ingresos y accesos peatonales o vehiculares, aun si el guarda está en otro lugar o desarrollando otra labor.",
      "Recepción segura de paquetes y domicilios sin tener que abrir la puerta principal.",
      "Software central permanente para las puertas controladas, vehículos y registro de visitantes.",
      "Tecnología adaptable para añadir más cámaras y ampliar los sistemas actuales de análogos a IP. Grabaciones de sistemas de control de acceso y vehicular hasta por 30 días.",
    ],
    facadeImage: "/images/clients/domus/hero-facade.webp",
    facadeAlt:
      "Fachada del Edificio Domus con proyección de cámaras LPR y lectores faciales",
    facadeCaption: "Cobertura Integral de Accesos",
  },
  heroMetrics: [
    {
      id: "faciales",
      value: 14,
      label: "Lectores Faciales de Acceso",
      detail:
        "Reconocimiento del rostro en segundos para entrar y salir sin demoras",
      accent: "cyan",
    },
    {
      id: "lpr",
      value: 2,
      label: "Cámaras de Lectura de Placas",
      detail:
        "Identifican la placa del vehículo de día o de noche sin encandilarse",
      accent: "gold",
    },
    {
      id: "puertas",
      value: 9,
      label: "Puertas Controladas con Facial",
      detail: "Entrada principal, lobby, parqueaderos, ascensores y escaleras",
      accent: "emerald",
    },
    {
      id: "respaldo",
      value: 30,
      suffix: " días",
      label: "Respaldo de Grabaciones",
      detail:
        "Grabaciones de sistemas de control de acceso y vehicular hasta por 30 días",
      accent: "gold",
    },
  ],
  beforeAfter: [
    {
      id: "ventanilla-domicilios",
      badge: "01 · Recepción y Domicilios",
      title: "Ventanilla Segura para Domicilios y Correspondencia",
      location: "Recepción Piso 1 — Edificio Domus",
      beforeTitle: "Situación Actual",
      beforeSummary:
        "Buzón de madera abierto y cables a la vista en portería; el guarda debe abrir la puerta principal cada vez que recibe un paquete.",
      afterTitle: "Solución Propuesta",
      afterSummary:
        "Ventanilla moderna con marco oscuro y apertura hacia adentro, acompañada de un lector facial exclusivo para domiciliarios sin abrir la puerta exterior.",
      impactMetric:
        "No se abre un portón tan grande y pesado solo para recibir pedidos; ahora serán recibidos a través de una ventanilla que le da seguridad al conjunto y al guarda, dejando la puerta únicamente para ingresos con dimensiones grandes.",
      addedValueNote:
        "Valor agregado MEGASEGURIDAD: la gestión y adecuación de la ventanilla la realizará MEGASEGURIDAD sin costo adicional.",
      beforeImage: "/images/clients/domus/before-after/domicilios-before.webp",
      afterImage: "/images/clients/domus/before-after/domicilios-after.webp",
      beforeAlt:
        "Recepción actual del Edificio Domus con buzón de madera y cableado expuesto",
      afterAlt:
        "Propuesta de ventanilla de seguridad moderna con marco oscuro en recepción Domus",
      mode: "slider",
    },
    {
      id: "intercomunicador-fermax",
      badge: "02 · Presentación de la Fachada",
      title: "Reubicación Limpia del Citófono Peatonal",
      location: "Fachada de Acceso Peatonal",
      beforeTitle: "Situación Actual",
      beforeSummary:
        "Citófono Fermax desgastado con un botón improvisado pegado con silicona, que afecta la presentación de la entrada y falla con frecuencia.",
      afterTitle: "Solución Propuesta",
      afterSummary:
        "Se retira el equipo antiguo, se resana la pared y se traslada el módulo de citofonía frente al punto de atención para recibir visitas y domicilios con orden.",
      impactMetric: "Entrada limpia, ordenada y acorde al edificio",
      beforeImage: "/images/clients/domus/before-after/fermax-before.webp",
      afterImage: "/images/clients/domus/before-after/fermax-after.webp",
      beforeAlt:
        "Citófono Fermax actual con pulsador improvisado pegado con silicona",
      afterAlt:
        "Muro exterior limpio tras retiro y reubicación estética del citófono",
      beforeBadge: "Antes · Estado Actual",
      afterBadge: "Después · Solución Domus",
      mode: "split",
    },
    {
      id: "autonomia-vehicular",
      badge: "03 · Comodidad para Residentes",
      title: "Ingreso y Salida Vehicular sin Esperar al Guarda",
      location: "Acceso Piso 1 y Salida Vehicular Sótano",
      beforeTitle: "Situación Actual",
      beforeSummary:
        "Al contar con un solo guarda por turno, cuando está atendiendo en sótanos o administración, los residentes deben esperar para que les abran el portón.",
      afterTitle: "Solución Propuesta",
      afterSummary:
        "Lectura automática de placas para vehículos autorizados y lectores faciales instalados sobre los pedestales actuales para visitantes y salida rápida.",
      impactMetric: "Se conservan las bases y estética existentes",
      beforeImage: "/images/clients/domus/zones/pedestal-modernizado.webp",
      afterImage: "/images/clients/domus/zones/salida-vehicular-sotano.webp",
      beforeAlt:
        "Pedestal existente modernizado con lector facial sin alterar fachada",
      afterAlt:
        "Salida vehicular sur en sótano con lector facial sobre base existente reutilizada",
      beforeBadge: "Pedestal Modernizado",
      afterBadge: "Salida Sótano Autónoma",
      mode: "split",
    },
  ],
  zones: {
    eyebrow: "Recorrido por Áreas del Edificio",
    title: "Cobertura Completa por Zonas",
    subtitle:
      "Así se distribuyen los 14 lectores faciales, 5 electroimanes, 6 brazos hidráulicos, 5 botones sin contacto y 12 botones de emergencia en todo el edificio.",
    blueprint: {
      image: "/images/clients/domus/blueprint-sotano.webp",
      alt: "Plano arquitectónico de ubicación de faciales, esclusa, LPR, botones de emergencia, UPS y estaciones de control",
      eyebrow: "Plano de Distribución · Sótano 1 y Recepción",
      title: "Mapa General de Equipos en el Edificio",
      description:
        "Ubicación general de los 14 lectores faciales, la esclusa de ascensores, los botones de emergencia en sótanos, las cámaras de placas vehiculares y los equipos de respaldo y cómputo en portería.",
    },
    zones: [
      {
        id: "porteria-domicilios",
        number: "01",
        name: "Acceso Principal y Domicilios",
        shortLabel: "Portería",
        headline:
          "Ingreso independiente para residentes y entregas sin abrir el lobby",
        description:
          "Separamos el control de acceso para los residentes del de visitantes y domiciliarios gracias a la instalación de dos lectores faciales exclusivos para residentes (uno de ingreso y uno de salida), lo que facilita el reconocimiento sin requerir esperas por personas que se encuentren en proceso de registro y autorización para ingresar, quienes se anuncian separados de la puerta principal y mediante un lector facial destinado únicamente a su control y registro.",
        currentPain:
          "Hoy el guarda debe abrir manualmente para cada domicilio y los residentes dependen de que esté en recepción para entrar o salir.",
        solutionFlow: [
          "Lector facial exclusivo para residentes: ingreso inmediato sin esperar al guarda.",
          "Lector dedicado para domiciliarios junto a la ventanilla interna de entrega.",
          "Lector facial de salida para residentes (los visitantes siguen saliendo bajo control de portería).",
          "Brazo hidráulico y electroimán que aseguran un cierre suave, firme y completo de la puerta.",
        ],
        hardwareSummary: [
          {
            label: "Lectores Faciales",
            quantity: "3 equipos (Entrada, Domicilios y Salida)",
          },
          {
            label: "Cierre Automático",
            quantity: "Electroimán y brazo hidráulico en puerta principal",
          },
          {
            label: "Puesto de Portería",
            quantity:
              "3 monitores para visualización de cámaras actuales y nuevas junto con un portátil para la gestión de registro de visitantes",
          },
        ],
        gallery: [
          {
            src: "/images/clients/domus/zones/porteria-entrada.webp",
            caption:
              "Ingreso principal: lectores faciales independientes para residentes y domiciliarios",
            alt: "Puerta principal en madera y vidrio del Edificio Domus con lectores faciales",
          },
          {
            src: "/images/clients/domus/zones/porteria-salida.webp",
            caption:
              "Salida peatonal autónoma con brazo hidráulico y lector facial interior",
            alt: "Vista interior de salida peatonal con brazo hidráulico y lector facial",
          },
        ],
      },
      {
        id: "esclusa-ascensores",
        number: "02",
        name: "Esclusa de Ascensores y Pasillos",
        shortLabel: "Ascensores",
        headline: "Doble puerta controlada tipo esclusa hacia los ascensores",
        description:
          "Se resguarda el paso entre la recepción y los ascensores mediante dos puertas que no abren libremente sin autorización, manteniendo un acabado limpio en el lobby.",
        currentPain:
          "Las puertas entre recepción y ascensores permanecían abiertas o sin un control real que impidiera el paso libre.",
        solutionFlow: [
          "Sistema de esclusa para 3 puertas que coordina el cierre automático entre la recepción y los pasillos.",
          "Validación facial tanto para entrar a los ascensores como para salir hacia la recepción.",
          "Botones infrarrojos sin contacto (basta acercar la mano) para abrir cómodamente desde el interior.",
        ],
        hardwareSummary: [
          {
            label: "Control de Esclusa",
            quantity: "Tarjeta coordinadora + sensores de puerta",
          },
          {
            label: "Apertura Sin Contacto",
            quantity: "5 botones infrarrojos en acero inoxidable",
          },
          {
            label: "Cierre Seguro",
            quantity: "Electroimanes y brazos hidráulicos",
          },
        ],
        gallery: [
          {
            src: "/images/clients/domus/zones/ascensores-lobby.webp",
            caption:
              "Lobby principal hacia zona de ascensores conservando el diseño interior",
            alt: "Lobby del Edificio Domus con acceso controlado hacia ascensores",
          },
          {
            src: "/images/clients/domus/zones/ascensores-pasillo.webp",
            caption:
              "Pasillo interno de ascensores con botón sin contacto y brazo hidráulico",
            alt: "Pasillo interno junto a ascensores con puerta controlada y sensor sin contacto",
          },
        ],
      },
      {
        id: "accesos-vehiculares",
        number: "03",
        name: "Accesos y Salidas Vehiculares",
        shortLabel: "Vehicular",
        headline:
          "Lectura automática de placas aprovechando los pedestales actuales",
        description:
          "Control ágil en la portería vehicular del primer piso y en la entrada hacia el sótano, combinando cámaras lectoras de placas para residentes y reconocimiento facial para visitantes.",
        currentPain:
          "Los visitantes se anunciaban por citófono sin quedar registrados y los residentes debían esperar en rampa para entrar o salir.",
        solutionFlow: [
          "2 cámaras inteligentes que leen la placa automáticamente al acercarse, incluso de noche con luces altas.",
          "Registro automático de vehículos autorizados y visitantes directamente en el sistema de portería.",
          "Se reutilizan los pedestales metálicos actuales para instalar los lectores faciales sin romper muros ni alterar la fachada.",
        ],
        hardwareSummary: [
          {
            label: "Cámaras de Placas",
            quantity: "2 cámaras de intemperie resistentes a golpes",
          },
          {
            label: "Licencias de Placas",
            quantity: "2 canales integrados en el sistema principal",
          },
          {
            label: "Pedestales y Salidas",
            quantity: "Lectores faciales con caja protectora metálica",
          },
        ],
        gallery: [
          {
            src: "/images/clients/domus/zones/vehicular-sotano.webp",
            caption:
              "Acceso vehicular al sótano: cámara de placas para residentes y lector facial para visitantes",
            alt: "Acceso vehicular hacia sótano con lectura de placas y lector facial en pedestal",
          },
          {
            src: "/images/clients/domus/zones/vehicular-piso1.webp",
            caption:
              "Acceso vehicular primer piso con pedestal reutilizado y lectura de placas",
            alt: "Acceso vehicular primer piso del Edificio Domus",
          },
          {
            src: "/images/clients/domus/zones/salida-vehicular-sotano.webp",
            caption:
              "Salida vehicular sur desde sótano con reconocimiento facial para salir sin esperas",
            alt: "Rampa de salida vehicular del sótano con lector facial",
          },
        ],
      },
      {
        id: "sotanos-emergencia",
        number: "04",
        name: "Sótanos, Parqueaderos y Emergencias",
        shortLabel: "Sótanos",
        headline: "Control de subida a apartamentos y botones de emergencia",
        description:
          "Cierre controlado entre los parqueaderos, las escaleras y el hall de ascensores en sótanos, respaldado por 12 botones de emergencia y supervisión desde portería.",
        currentPain:
          "La puerta de madera en primer piso y los accesos desde el sótano permitían subir sin verificación individual ni aviso en portería.",
        solutionFlow: [
          "Validación facial obligatoria para pasar de parqueaderos o sótanos hacia los ascensores de apartamentos.",
          "Protección de la puerta de madera y salidas a escaleras con electroimán y botón sin contacto.",
          "12 botones rojos de emergencia ubicados estratégicamente para liberar las puertas de inmediato ante cualquier eventualidad.",
        ],
        hardwareSummary: [
          {
            label: "Botones de Emergencia",
            quantity: "12 unidades tipo hongo de alta resistencia",
          },
          {
            label: "Red de Largo Alcance",
            quantity: "7 distribuidores de red especiales para sótanos",
          },
          {
            label: "Protección de Equipos",
            quantity: "14 cajas metálicas con llave para lectores",
          },
        ],
        gallery: [
          {
            src: "/images/clients/domus/zones/sotano-ascensores.webp",
            caption:
              "Ascensores en sótano: validación facial individual antes de subir a apartamentos",
            alt: "Hall de ascensores en sótano con dos lectores de reconocimiento facial",
          },
          {
            src: "/images/clients/domus/zones/sotano-puerta.webp",
            caption:
              "Puerta desde sótano con lector facial y botón de emergencia tipo hongo",
            alt: "Acceso desde sótano equipado con lector facial y botón de emergencia rojo",
          },
          {
            src: "/images/clients/domus/zones/parqueaderos-puerta-1.webp",
            caption:
              "Puertas hacia parqueaderos con electroimán, botón sin contacto y registro facial",
            alt: "Puertas de acceso a parqueaderos con botón sin contacto y electroimán",
          },
        ],
      },
    ],
  },
  engineeringPillars: [
    {
      id: "lpr-wdr",
      title: "Cámaras de Placas con Visión Nocturna",
      model: "Referencia DS-TCG405-E · Antideslumbrante",
      metric: "Resistencia a Lluvia y Golpes",
      description:
        "Óptica especial que evita que las luces altas de los vehículos encandilen la cámara en las rampas, protegida contra lluvia exterior e intentos de vandalismo.",
      accent: "gold",
    },
    {
      id: "poe-sotanos",
      title: "Señal Estable en Todos los Sótanos",
      model: "7 Equipos de Red + Cableado 100% Cobre",
      metric: "Hasta 250 m de Alcance",
      description:
        "Cableado certificado 100% en cobre y equipos de distribución de largo alcance para llevar energía y señal hasta los sótanos sin fallas ni caídas de voltaje.",
      accent: "cyan",
    },
    {
      id: "hikcentral-core",
      title: "Sistema Centralizado Sin Mensualidades",
      model: "Software HikCentral · Grabador 4K + Respaldo UPS",
      metric: "16 Puertas · Respaldo Eléctrico",
      description:
        "Licencias permanentes que no generan pagos mensuales recurrentes, con grabación continua en disco de 6TB y dos plantas UPS de respaldo ante cortes de energía.",
      accent: "emerald",
    },
  ],
  categories: [
    {
      id: "biometria-acceso",
      name: "Reconocimiento Facial y Cierre de Puertas",
      shortName: "Facial y Puertas",
      tagline:
        "14 lectores faciales, cajas protectoras metálicas, electroimanes, esclusa, brazos hidráulicos y botones de emergencia.",
      accent: "cyan",
    },
    {
      id: "hikcentral-control",
      name: "Software Central y Equipos de Portería",
      shortName: "Software y Cómputo",
      tagline:
        "Licencias permanentes para 16 puertas y visitantes, monitor de 32 pulgadas de uso continuo y 2 portátiles Dell Core i7.",
      accent: "gold",
    },
    {
      id: "lpr-videovigilancia",
      name: "Cámaras de Placas y Grabación de Video",
      shortName: "Placas y Video",
      tagline:
        "2 cámaras lectoras de placas, cámara adicional para portería, grabador de 16 canales y disco de almacenamiento de 6TB.",
      accent: "emerald",
    },
    {
      id: "infraestructura-ups",
      name: "Cableado, Red de Sótanos y Respaldo Eléctrico",
      shortName: "Red y Respaldo UPS",
      tagline:
        "2 plantas UPS de respaldo, 7 equipos de red para sótanos, cableado 100% cobre y tubería metálica con accesorios.",
      accent: "cyan",
    },
    {
      id: "ingenieria-implementacion",
      name: "Instalación, Configuración y Puesta en Marcha",
      shortName: "Instalación",
      tagline:
        "Mano de obra completa, trabajo limpio respetando acabados, configuración del sistema, activación de licencias y pruebas.",
      accent: "gold",
    },
  ],
  items: [
    {
      id: 1,
      ref: "DS-1LN5E-E/E-Plug",
      description: "Bobina Cable UTP 305m Cat 5E 100% Cobre Interior, Gris",
      quantity: 4,
      unitPrice: 452372,
      totalPrice: 1809488,
      category: "infraestructura-ups",
      imagePath: "/images/products/utp-cat5e.webp",
    },
    {
      id: 2,
      ref: "DS-1LN6-UE-W-Plug",
      description:
        "Bobina Cable UTP 305m Cat 6 100% Cobre Interior, 24 AWG, Blanco",
      quantity: 1,
      unitPrice: 523125,
      totalPrice: 523125,
      category: "infraestructura-ups",
      imagePath: "/images/products/utp-cat6.webp",
    },
    {
      id: 3,
      ref: "Botón Emergencia Hongo",
      description:
        "Botón de emergencia enclavado (tipo hongo) plástico alta resistencia",
      quantity: 12,
      unitPrice: 42300,
      totalPrice: 507600,
      category: "biometria-acceso",
      imagePath: "/images/products/boton-emergencia.webp",
    },
    {
      id: 4,
      ref: "DS-K4H255S + DS-K4H255LZ",
      description:
        "Chapa magnética 600 Lbs (272 Kg) con soporte L/Z original Hikvision",
      quantity: 5,
      unitPrice: 103883,
      totalPrice: 519415,
      category: "biometria-acceso",
      imagePath: "/images/products/electroiman-600.webp",
      datasheetLabel: "Ficha Técnica Platina DS-K4H255-LZ",
      datasheetUrl: "/specs/ds-k4h255-lz.pdf",
    },
    {
      id: 5,
      ref: "Cable Neopreno 2x20 x 200m",
      description:
        "Rollo de cable encauchetado neopreno 2x20 x 200 metros 100% cobre",
      quantity: 6,
      unitPrice: 231933,
      totalPrice: 1391598,
      category: "infraestructura-ups",
      imagePath: "/images/products/cable-neopreno.webp",
    },
    {
      id: 6,
      ref: "DS-UPS3000-X",
      description:
        "UPS 3000 VA / 1800 W, pantalla LCD, protección sobrecarga, 6 tomas NEMA",
      quantity: 2,
      unitPrice: 1318761,
      totalPrice: 2637522,
      category: "infraestructura-ups",
      imagePath: "/images/products/ups-3kva.webp",
      datasheetLabel: "Ficha Técnica UPS 3KVA",
      datasheetUrl: "/specs/ds-ups3000-x.pdf",
      highlight: true,
    },
    {
      id: 7,
      ref: "DS-K7P07",
      description:
        "Pulsador sin contacto infrarrojo, acero inoxidable, LED indicador, 12V",
      quantity: 5,
      unitPrice: 50000,
      totalPrice: 250000,
      category: "biometria-acceso",
      imagePath: "/images/products/boton-notouch.webp",
      datasheetLabel: "Ficha Técnica Botón Sin Contacto DS-K7P07",
      datasheetUrl: "/specs/ds-k7p07.pdf",
    },
    {
      id: 8,
      ref: "DS-2CD1327G3-LIU",
      description:
        "Cámara Turret IP 2MP ColorVu 3.0 Luz Híbrida 30m, lente 2.8mm, AcuSense, IP67",
      quantity: 1,
      unitPrice: 240898,
      totalPrice: 240898,
      category: "lpr-videovigilancia",
      imagePath: "/images/products/camara-colorvu.webp",
      datasheetLabel: "Ficha Técnica Cámara ColorVu DS-2CD1327G3-LIU",
      datasheetUrl: "/specs/ds-2cd1327g3-liu.pdf",
    },
    {
      id: 9,
      ref: "DS-TCG405-E",
      description:
        "Cámara Inteligente LPR/ANPR 4MP, varifocal motorizado 3.1-6mm, IP67, IK10",
      quantity: 2,
      unitPrice: 2591433,
      totalPrice: 5182866,
      category: "lpr-videovigilancia",
      imagePath: "/images/products/camara-lpr.webp",
      datasheetLabel: "Ficha Técnica LPR 4MP",
      datasheetUrl: "/specs/ds-tcg405-e.pdf",
      highlight: true,
    },
    {
      id: 10,
      ref: "WD60PURZ",
      description:
        'Disco duro 6TB Western Digital Purple SATA 3.5" especial para almacenamiento y respaldo de registros de control de acceso y LPR',
      quantity: 1,
      unitPrice: 1312200,
      totalPrice: 1312200,
      category: "lpr-videovigilancia",
      imagePath: "/images/products/hdd-6tb.webp",
    },
    {
      id: 11,
      ref: "DS-K1T342MFWX-E1",
      description:
        "Terminal Reconocimiento Facial IP65, WiFi/PoE, 1.500 rostros, 3.000 huellas/tarjetas",
      quantity: 14,
      unitPrice: 720292,
      totalPrice: 10084088,
      category: "biometria-acceso",
      imagePath: "/images/products/terminal-facial.webp",
      highlight: true,
    },
    {
      id: 12,
      ref: "HikCentral-P-VSS/Base",
      description:
        "Licencia Base HikCentral Professional para plataforma base para gestión de control de acceso y LPR (0CH base)",
      quantity: 1,
      unitPrice: 314925,
      totalPrice: 314925,
      category: "hikcentral-control",
      imagePath: "/images/products/licencia-hikcentral.webp",
    },
    {
      id: 13,
      ref: "HikCentral-P-ACS-16Door",
      description:
        "Licencia HikCentral Professional control de acceso hasta 16 puertas (Promo)",
      quantity: 1,
      unitPrice: 3900706,
      totalPrice: 3900706,
      category: "hikcentral-control",
      imagePath: "/images/products/licencia-hikcentral.webp",
      highlight: true,
    },
    {
      id: 14,
      ref: "HikCentral-P-Visitor/Module",
      description:
        "Módulo de expansión gestión de visitantes para HikCentral Professional",
      quantity: 1,
      unitPrice: 2401298,
      totalPrice: 2401298,
      category: "hikcentral-control",
      imagePath: "/images/products/licencia-hikcentral.webp",
    },
    {
      id: 15,
      ref: "HikCentral-P-VSS-1CH/ANPR",
      description:
        "Licencia por canal cámara ANPR lectura de placas en HikCentral Professional",
      quantity: 2,
      unitPrice: 859802,
      totalPrice: 1719604,
      category: "hikcentral-control",
      imagePath: "/images/products/licencia-hikcentral.webp",
    },
    {
      id: 16,
      ref: "DS-7616NI-Q2/16P",
      description:
        "Videograbador NVR 8MP (4K) / 16 Canales IP / 16 Puertos PoE+ (150W) / H.265+",
      quantity: 1,
      unitPrice: 1513701,
      totalPrice: 1513701,
      category: "lpr-videovigilancia",
      imagePath: "/images/products/nvr-16ch.webp",
      highlight: true,
    },
    {
      id: 17,
      ref: "Protector Metálico Facial",
      description: "Protector metálico resistente con chapa para terminal facial",
      quantity: 14,
      unitPrice: 120000,
      totalPrice: 1680000,
      category: "biometria-acceso",
      imagePath: "/images/products/protector-facial.webp",
    },
    {
      id: 18,
      ref: "Caja Acme León 20x20x12",
      description:
        "Caja metálica de paso 20 x 20 x 12 cm para protección de conexiones",
      quantity: 7,
      unitPrice: 45927,
      totalPrice: 321489,
      category: "infraestructura-ups",
      imagePath: "/images/products/caja-paso.webp",
    },
    {
      id: 19,
      ref: "Mano de Obra Sistema",
      description:
        "Instalación, configuración HikCentral, activación licencias y pruebas",
      quantity: 1,
      unitPrice: 11912284,
      totalPrice: 11912284,
      category: "ingenieria-implementacion",
      imagePath: "/images/products/mano-obra.webp",
      highlight: true,
    },
    {
      id: 20,
      ref: 'Tubería EMT 1/2"',
      description: 'Tubería EMT de 1/2" con accesorios de conexión y fijación',
      quantity: 50,
      unitPrice: 17496,
      totalPrice: 874800,
      category: "infraestructura-ups",
      imagePath: "/images/products/tuberia-emt.webp",
    },
    {
      id: 21,
      ref: "B-LOCK BL-IL03",
      description: "Tarjeta de esclusa control de acceso para 3 puertas",
      quantity: 1,
      unitPrice: 378965,
      totalPrice: 378965,
      category: "biometria-acceso",
      imagePath: "/images/products/tarjeta-esclusa.webp",
    },
    {
      id: 22,
      ref: "DC6085L",
      description:
        "Brazo hidráulico cierrapuertas para puertas de 100 a 120 kls",
      quantity: 6,
      unitPrice: 98415,
      totalPrice: 590490,
      category: "biometria-acceso",
      imagePath: "/images/products/brazo-hidraulico.webp",
    },
    {
      id: 23,
      ref: "WK-PS210-V2",
      description:
        "Switch PoE 8 puertos 10/100 Mbps + 2 Uplink, 30W/puerto, alcance extendido",
      quantity: 7,
      unitPrice: 107773,
      totalPrice: 754411,
      category: "infraestructura-ups",
      imagePath: "/images/products/switch-poe.webp",
    },
    {
      id: 24,
      ref: "DHI-LM32-F200N",
      description:
        'Monitor Industrial LED 32" Full HD (1920x1080), HDMI/VGA/USB',
      quantity: 1,
      unitPrice: 787878,
      totalPrice: 787878,
      category: "hikcentral-control",
      imagePath: "/images/products/monitor-32.webp",
      datasheetLabel: 'Ficha Técnica Monitor 32"',
    },
    {
      id: 25,
      ref: "LYCM200",
      description: "Contacto magnético cableado liviano para puerta/esclusa",
      quantity: 5,
      unitPrice: 6561,
      totalPrice: 32805,
      category: "biometria-acceso",
      imagePath: "/images/products/contacto-magnetico.webp",
    },
    {
      id: 26,
      ref: "PORTÁTIL",
      description:
        'DELL PRO-15 PV15250. Intel Core i7 1355U, 16GB DDR5, 512GB SSD, Pantalla 15,6" FHD HDMI, Windows 11 Profesional (Licencia Windows 11 Pro 64 Bits)',
      quantity: 2,
      unitPrice: 3528985,
      totalPrice: 7057969,
      category: "hikcentral-control",
      imagePath: "/images/products/portatil-dell.webp",
      highlight: true,
    },
  ],
  financialSummary: FINANCIAL_SUMMARY,
  clarifications: {
    priorityLabel: "ACLARACIONES CONTRACTUALES Y OPERATIVAS",
    items: [
      {
        number: 1,
        text: "Descuento comercial del 9,0% (-$5.283.011) aplicado antes de liquidar el IVA (Art. 454 E.T.), determinando una base gravable de $53.417.114 y un total neto de $63.566.366 IVA incluido bajo esquema de pago 50% anticipo / 50% contraentrega.",
      },
      {
        number: 2,
        text: "Delimitación de alcance técnico (Cláusula 6): MEGASEGURIDAD suministra, instala y deja totalmente operativa la plataforma de control de acceso peatonal y vehicular; la operación, monitoreo y gestión de videovigilancia corresponden de manera exclusiva a la empresa de seguridad y vigilancia privada contratada por la copropiedad.",
      },
      {
        number: 3,
        text: "Jornadas de registro para residentes: se realizarán 3 jornadas de 4 horas cada una empezando el viernes 11 de diciembre de 2026; las fechas de las siguientes jornadas serán definidas por el Consejo según la aceptación y cumplimiento de los residentes en la primera jornada.",
      },
      {
        number: 4,
        text: "Coordinación de fin de año: las jornadas de trabajo deberán coordinarse previamente con la administración, teniendo en cuenta los días festivos y las restricciones propias de la temporada de fin de año.",
      },
    ],
  },
  schedule: {
    totalWeeks: 4,
    totalDays: 28,
    defaultStartDate: "2026-12-10",
    introNote:
      "Implementación en 4 semanas calendario (10 de diciembre de 2026 al 6 de enero de 2027) para los 14 dispositivos faciales, 2 cámaras ANPR, cámara y ventana de domiciliarios, software y capacitación.",
    storageNote:
      "Entregaremos los equipos y materiales al edificio, el cual debe disponer de un área segura y controlada donde puedan permanecer resguardados mientras se ejecuta la instalación.",
    timeDistribution: [
      { label: "Infraestructura", percentage: 50, accent: "cyan" },
      { label: "Instalación", percentage: 25, accent: "emerald" },
      { label: "Software y entrega", percentage: 25, accent: "gold" },
    ],
    ganttActivities: [
      {
        id: "trazado",
        label: "Trazado y definición de rutas",
        phase: "infraestructura",
        weeks: [1],
      },
      {
        id: "tuberia",
        label: "Instalación de tubería y canalización",
        phase: "infraestructura",
        weeks: [1, 2],
      },
      {
        id: "cajas",
        label: "Instalación de cajas de paso",
        phase: "infraestructura",
        weeks: [1, 2],
      },
      {
        id: "utp",
        label: "Tendido de cableado UTP",
        phase: "infraestructura",
        weeks: [1, 2],
      },
      {
        id: "switches",
        label: "Conexión de switches Gigabit de 8 puertos",
        phase: "infraestructura",
        weeks: [2],
      },
      {
        id: "conectividad",
        label: "Pruebas de conectividad",
        phase: "infraestructura",
        weeks: [2],
      },
      {
        id: "faciales",
        label: "Instalación de 14 dispositivos faciales",
        phase: "instalacion",
        weeks: [3],
      },
      {
        id: "anpr",
        label: "Instalación de 2 cámaras ANPR",
        phase: "instalacion",
        weeks: [3],
      },
      {
        id: "software",
        label: "Instalación del software",
        phase: "software",
        weeks: [4],
      },
      {
        id: "integracion",
        label: "Configuración e integración",
        phase: "software",
        weeks: [4],
      },
      {
        id: "funcionamiento",
        label: "Pruebas de funcionamiento",
        phase: "software",
        weeks: [4],
      },
      {
        id: "capacitacion",
        label: "Capacitación del personal",
        phase: "software",
        weeks: [4],
      },
      {
        id: "entrega",
        label: "Puesta en marcha y entrega",
        phase: "software",
        weeks: [4],
      },
    ],
    milestones: [
      { dayOffset: 6, label: "Avance de infraestructura", percentage: 25 },
      {
        dayOffset: 13,
        label: "Finalización de infraestructura",
        percentage: 50,
      },
      {
        dayOffset: 20,
        label: "Instalación de dispositivos faciales y cámaras ANPR",
        percentage: 75,
      },
      {
        dayOffset: 27,
        label: "Puesta en marcha, capacitación y entrega",
        percentage: 100,
      },
    ],
    milestonesFootnote:
      "Porcentajes referenciales del tiempo programado; no corresponden al avance físico certificado ni al valor económico del contrato.",
    facialDistribution: [
      { location: "Ingreso y salida vehicular", quantity: 4 },
      { location: "Ingreso principal", quantity: 3 },
      { location: "Puertas tipo espejo", quantity: 2 },
      { location: "Ascensores Sótano", quantity: 2 },
      { location: "Puertas auxiliares", quantity: 3 },
    ],
    generalConsiderations: [
      "El cronograma contempla cuatro semanas calendario consecutivas y está sujeto a la disponibilidad de las áreas de intervención, autorizaciones de ingreso, coordinación con la administración del Edificio Domus y condiciones técnicas existentes.",
      "Las jornadas de trabajo deberán coordinarse previamente con la administración, teniendo en cuenta los días festivos y las restricciones de fin de año. La instalación de las dos cámaras ANPR se programa en la tercera semana, junto con los dispositivos faciales.",
      "La programación de la entrega definitiva está condicionada a la disponibilidad de los equipos, la infraestructura habilitada y la validación de las pruebas de funcionamiento.",
    ],
    startRequirements: [
      "Contrato firmado.",
      "Otro sí firmado.",
      "Aceptación de la propuesta económica adjunta.",
      "Habeas Data impreso de las personas que se van a enrolar.",
      "Pago del anticipo del proyecto (50% del valor total neto para inicio de obra).",
    ],
    weeks: [
      {
        weekNumber: 1,
        title: "Trazado de Rutas y Canalización Inicial",
        phaseLabel: "Fase 1 · Infraestructura",
        phaseAccent: "cyan",
        startDayOffset: 0,
        endDayOffset: 6,
        deliverable: "Avance de infraestructura (Hito 25%)",
        activities: [
          "Inspección, trazado y definición de rutas de telecomunicaciones.",
          "Inicio de instalación de tubería, canalizaciones y cajas de paso.",
          "Inicio de tendido de cableado estructurado UTP por las rutas habilitadas.",
        ],
      },
      {
        weekNumber: 2,
        title: "Cableado UTP, Switches Gigabit y Conectividad",
        phaseLabel: "Fase 1 · Infraestructura",
        phaseAccent: "cyan",
        startDayOffset: 7,
        endDayOffset: 13,
        deliverable:
          "Infraestructura de telecomunicaciones instalada, organizada y operativa para la conexión de equipos (Hito 50%)",
        activities: [
          "Continuación de tendido de cableado estructurado UTP e identificación, organización y terminación de puntos de red.",
          "Instalación y conexión de switches Gigabit Ethernet de 8 puertos.",
          "Verificación de continuidad, enlaces y conectividad de red.",
        ],
      },
      {
        weekNumber: 3,
        title:
          "Montaje de 14 Faciales, 2 Cámaras ANPR y Ventana de Domicilios",
        phaseLabel: "Fase 2 · Instalación",
        phaseAccent: "emerald",
        startDayOffset: 14,
        endDayOffset: 20,
        deliverable:
          "14 dispositivos faciales, 2 cámaras ANPR, cámara para visitantes y ventana de domiciliarios instalados y conectados (Hito 75%)",
        activities: [
          "Montaje, conexión eléctrica y conexión de red de los 14 dispositivos de reconocimiento facial según distribución por puntos de control.",
          "Instalación, orientación y conexión de las 2 cámaras ANPR, así como pruebas preliminares de comunicación y funcionamiento.",
          "Instalación de cámara para domiciliarios y visitantes, y diseño e implementación de ventana para domiciliarios.",
        ],
      },
      {
        weekNumber: 4,
        title: "Software, Integración, Capacitación y Puesta en Marcha",
        phaseLabel: "Fase 3 · Software y Entrega",
        phaseAccent: "gold",
        startDayOffset: 21,
        endDayOffset: 27,
        deliverable:
          "Sistema de control de acceso configurado, integrado y operativo, con el personal designado capacitado (Hito 100%)",
        activities: [
          "Instalación del software de administración, configuración e integración de dispositivos faciales y cámaras ANPR, y parametrización de perfiles, permisos y horarios.",
          "Pruebas integrales de funcionamiento y verificación de registros y eventos de acceso.",
          "Capacitación al personal administrativo y de seguridad designado por el Edificio Domus, puesta en marcha definitiva y entrega formal del proyecto.",
        ],
      },
    ],
    commitments: {
      enrollmentSessions: {
        title: "3 Jornadas de Registro (4 horas c/u)",
        description:
          "Se realizarán 3 jornadas de registro para los residentes de 4 horas cada una, empezando el viernes 11 de diciembre de 2026. Se dejará espacio para que el Consejo decida las fechas de las siguientes jornadas según la aceptación y cumplimiento de los residentes en la primera jornada; en la última jornada se capacitará a la administración y al equipo de seguridad.",
      },
      addedValueWindow: {
        title: "Adecuación de Ventanilla (Valor Agregado)",
        description:
          "MEGASEGURIDAD realizará la gestión y adecuación de la ventanilla de domicilios como valor agregado sin costo adicional, dentro de la programación del cronograma.",
      },
      cybersecurity: {
        title: "Compromiso de Ciberseguridad por Escrito",
        description:
          "MEGASEGURIDAD asume por escrito la instalación de la última versión estable de firmware en todos los dispositivos, el cambio total de contraseñas de fábrica por claves robustas entregadas en sobre sellado a la administración y revisiones periódicas de actualización durante la garantía.",
      },
      postSaleSupport: {
        title: "Soporte Técnico Posventa Preferencial",
        priceLabel: "$300.000 COP / mes",
        description:
          "Servicio exclusivo para clientes con tarifa preferencial por una mensualidad de $300.000 COP, que incluye atención inmediata ante contingencias y reemplazo de piezas o componentes de hasta $100.000 COP sin costo adicional.",
      },
      projectCloseout: {
        title: "Entregables de Cierre y Fichas Técnicas",
        description:
          "Incluye planos récord (as-built) de ubicación de equipos y cableado, manuales de usuario, licenciamiento de HikCentral registrado formalmente a nombre del Edificio Domus, acta de entrega de credenciales y dos sesiones de capacitación técnica (vigilancia y administración). Las fichas técnicas oficiales de fábrica de todos los equipos serán entregadas en idioma inglés o español, según disponibilidad del fabricante.",
      },
      alertsAndSiren: {
        title: "Alertas en Portería y Sirena Opcional",
        description:
          "La plataforma HikCentral Professional gestiona las alertas de cruce de línea y analítica de video mediante ventanas emergentes automáticas en pantalla, alarmas sonoras directas en el monitor de portería y notificaciones al personal de seguridad. No obstante, si el Consejo requiere la sirena estroboscópica física audible en el puesto de guardia, se suministra conectada a las salidas de relé del sistema.",
      },
    },
  },
  commercialTerms: {
    paymentScheme: {
      badge: "50% / 50% · DTO. 9.0%",
      title: "Esquema de Forma de Pago (50% / 50%)",
      subtitle:
        "Descuento comercial del 9,0% aplicado antes de IVA (Art. 454 E.T.)",
      taxNote:
        "El descuento comercial (-$5.283.011, equivalente al 9,0% del subtotal bruto) se aplica antes de liquidar el IVA, determinando una base gravable de $53.417.114 y un IVA del 19% de $10.149.252, para un valor total neto de $63.566.366 IVA incluido.",
      bankAccount: SHARED_BANK_ACCOUNT,
      phases: [
        {
          step: "01",
          percentage: "50%",
          title: "Primer Pago — Anticipo de Inicio",
          amount: FINANCIAL_SUMMARY.advance50Percent,
          note: "El proyecto dará inicio únicamente con la firma del contrato y el pago del 50% del valor total neto mediante transferencia o consignación a la cuenta corriente de MEGASEGURIDAD LTDA.",
        },
        {
          step: "02",
          percentage: "50%",
          title: "Segundo Pago — Saldo Contraentrega",
          amount: FINANCIAL_SUMMARY.balance50Percent,
          note: "El 50% restante se pagará al terminar la obra contra suscripción del acta de entrega y recibo a satisfacción.",
        },
      ],
    },
    warranty: {
      duration: "Equipos 2 Años · Instalación 1 Año",
      description:
        "Garantía de dos (2) años sobre los equipos suministrados y un (1) año sobre la instalación y mano de obra a partir de la entrega a satisfacción.",
      exclusions:
        "No cubre daños por fluctuaciones eléctricas ni por manipulación de equipos por parte de terceros sin previa autorización de MEGASEGURIDAD LTDA.",
    },
    validity: {
      days: 20,
      description:
        "Esta cotización tiene una validez de veinte (20) días calendario a partir del 22/11/2026.",
    },
    scopeDelimitation: {
      title: "Delimitación de Alcance Técnico (Cláusula 6)",
      description:
        "MEGASEGURIDAD suministra, instala y deja totalmente operativa la plataforma de control de acceso peatonal y vehicular; la operación, monitoreo y gestión de videovigilancia corresponden de manera exclusiva a la empresa de seguridad y vigilancia privada contratada por la copropiedad.",
    },
  },
};
