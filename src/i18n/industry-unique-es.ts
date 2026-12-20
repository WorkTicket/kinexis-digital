export interface IndustryUniqueEs {
  leadFlowTitle: string;
  leadFlow: string;
  objectionsTitle: string;
  objections: readonly string[];
  pagesTitle: string;
  pages: readonly string[];
  esPagesList: readonly string[];
}

export const INDUSTRY_UNIQUE_ES: Record<string, IndustryUniqueEs> = {
  plumbing: {
    leadFlowTitle: "Cómo llegan las llamadas de plomería desde el celular",
    leadFlow:
      "Un dueño de casa con agua saliendo debajo del fregadero o un drenaje tapado no lee textos largos: busca en el celular, revisa si atiendes su código postal y toca el número. Separar emergencias de fugas de cambios planificados de calentador evita que el cliente dude si tomas su trabajo.",
    objectionsTitle: "Dudas reales antes de llamar a un plomero",
    objections: [
      "¿Atienden emergencias hoy o solo con cita programada?",
      "¿Trabajan con licencia estatal y seguro vigente para inspecciones?",
      "¿Cambian calentadores de tanque y sin tanque o solo reparan fugas?",
    ],
    pagesTitle: "Páginas clave para un sitio de plomería",
    pages: [
      "Reparación de fugas y tuberías con botón de llamada y horario honesto",
      "Destape de drenajes y línea principal de alcantarillado",
      "Instalación y reemplazo de calentadores de agua",
      "Caso real de plomería (Preferred Plumbing Solutions) y zona cubierta",
    ],
    esPagesList: ["Reparación de fugas", "Destape de drenajes", "Calentadores de agua", "Línea de alcantarillado", "Zona de plomería", "Contacto rápido"],
  },
  hvac: {
    leadFlowTitle: "Dos ritmos distintos: sin frío en julio y cambio de equipo",
    leadFlow:
      "Las búsquedas de aire acondicionado y calefacción cambian cada temporada. En olas de calor la llamada es urgente por diagnóstico; en primavera y otoño el propietario compara eficiencia, garantía de instalación y planes de mantenimiento antes de agendar.",
    objectionsTitle: "Objeciones frecuentes del cliente de HVAC",
    objections: [
      "¿Cobran tarifa de diagnóstico o la acreditan si apruebo la reparación?",
      "¿Reparan mi marca actual o solo empujan a comprar equipo nuevo?",
      "¿Cuál es la ventana real de llegada cuando la casa está sin aire?",
    ],
    pagesTitle: "Estructura recomendada para sitios de aire y calefacción",
    pages: [
      "Reparación de aire acondicionado con síntomas claros y teléfono fijo",
      "Reparación y revisión de calefacción antes del invierno",
      "Reemplazo de sistemas HVAC, bombas de calor y mini-splits",
      "Planes de afinación estacional y calidad de aire interior",
    ],
    esPagesList: ["Reparación de AC", "Calefacción y hornos", "Reemplazo de HVAC", "Mini-splits y bombas", "Mantenimiento estacional", "Zona de servicio"],
  },
  electrical: {
    leadFlowTitle: "Seguridad, permisos y proyectos de carga en electricidad",
    leadFlow:
      "Quien huele cable quemado o tiene un breaker que salta llama por seguridad inmediata; quien cotiza un panel de 200 amperios o un cargador Nivel 2 para auto eléctrico quiere confirmar licencia de maestro electricista y coordinación con inspección municipal.",
    objectionsTitle: "Qué verifica un propietario antes de contratar electricista",
    objections: [
      "¿El trabajo incluye permisos municipales e inspección aprobada?",
      "¿Pueden evaluar si mi panel actual aguanta un cargador EV o generador?",
      "¿Aceptan reparaciones chicas de circuitos y tomacorrientes?",
    ],
    pagesTitle: "Páginas esenciales para contratistas eléctricos",
    pages: [
      "Actualización de paneles eléctricos y reemplazo de cajas obsoletas",
      "Instalación de cargadores EV en cochera y cálculo de carga",
      "Diagnóstico de fallas, circuitos muertos y tomacorrientes GFCI",
      "Generadores de respaldo e iluminación residencial o comercial",
    ],
    esPagesList: ["Paneles de 200A", "Cargadores EV", "Reparación eléctrica", "Generadores de respaldo", "Iluminación y circuitos", "Licencias y zona"],
  },
  roofing: {
    leadFlowTitle: "Goteras urgentes frente a inspecciones por granizo y reemplazo",
    leadFlow:
      "Después de una tormenta el propietario recibe visitas de puerta en puerta y desconfía. Un sitio de techado que muestra fotos reales de cuadrilla, proceso de inspección documentada y limpieza con imán genera confianza antes de subir a la escalera.",
    objectionsTitle: "Preguntas clave del cliente de techado",
    objections: [
      "¿Reparan goteras puntuales y tapajuntas o solo venden techos nuevos?",
      "¿Entregan reporte fotográfico honesto antes de abrir reclamo al seguro?",
      "¿Qué materiales instalan: teja asfáltica, metal o techo plano?",
    ],
    pagesTitle: "Mapa de páginas para una empresa de techos",
    pages: [
      "Reparación de goteras, chimeneas y tapajuntas dañados",
      "Reemplazo completo de techo por tipo de material",
      "Inspección por tormenta y documentación fotográfica",
      "Canaletas, ventilación de cumbrera y galería de trabajos locales",
    ],
    esPagesList: ["Reparación de techos", "Reemplazo completo", "Daño por tormenta", "Techos metálicos", "Canaletas y fascia", "Galería y zona"],
  },
  landscaping: {
    leadFlowTitle: "Separar diseño de patios y muros de las rutas recurrentes",
    leadFlow:
      "Un proyecto de patio de adoquines o muro de contención se decide en semanas mirando fotos locales; un corte semanal o limpieza de primavera se decide por disponibilidad de ruta. Mezclar ambos en la misma página frena las dos conversiones.",
    objectionsTitle: "Dudas comunes al contratar paisajismo",
    objections: [
      "¿Hacen obra dura (patios, drenaje, muros) o solo mantenimiento de césped?",
      "¿En qué época tienen espacio en calendario para proyectos grandes?",
      "¿Atienden propiedades comerciales, HOA o solo residenciales?",
    ],
    pagesTitle: "Páginas que mejor convierten en paisajismo",
    pages: [
      "Patios de adoquines, muros de contención y cocinas exteriores",
      "Nivelación, drenaje francés y manejo de agua pluvial",
      "Mantenimiento estacional, mantillo y siembra de césped",
      "Caso real de paisajismo (A1 Property Services) y zona atendida",
    ],
    esPagesList: ["Patios y hardscape", "Muros de contención", "Drenaje y nivelación", "Mantenimiento estacional", "Caso A1 Property", "Área de cobertura"],
  },
  "pressure-washing": {
    leadFlowTitle: "Comparación visual de superficies y cotización sin fricción",
    leadFlow:
      "Los clientes de lavado a presión buscan fotos limpias de antes y después en concreto, revestimiento y techos, y quieren saber que no vas a dañar su siding ni sus plantas con presión excesiva.",
    objectionsTitle: "Objeciones antes de agendar lavado exterior",
    objections: [
      "¿Usan lavado suave (soft wash) en techos y vinilo para no dañar?",
      "¿Pueden cotizar entrada de concreto, fachada y patio en un solo paquete?",
      "¿Protegen jardines y cerraduras exteriores durante el proceso?",
    ],
    pagesTitle: "Páginas recomendadas para lavado a presión",
    pages: [
      "Lavado suave de casas (soft wash) para vinilo, estuco y ladrillo",
      "Limpieza de concreto, entradas de auto y sellado de adoquines",
      "Limpieza de techos sin alta presión y lavado comercial",
      "Formulario corto con superficie aproximada y guía de precios",
    ],
    esPagesList: ["Soft wash de casas", "Limpieza de concreto", "Lavado de techos", "Patios y cercas", "Lavado comercial", "Cotización rápida"],
  },
  "garage-doors": {
    leadFlowTitle: "Auto atrapado en la cochera: velocidad de respuesta primero",
    leadFlow:
      "Un resorte roto o un cable descarrilado bloquea la salida del carro al trabajo. Esa búsqueda ocurre desde el celular frente a la puerta atascada y exige teléfono visible, disponibilidad del día y piezas comunes en la camioneta.",
    objectionsTitle: "Qué pregunta quien llama por puerta de garaje",
    objections: [
      "¿Traen resortes de torsión y rodillos en la camioneta para arreglar hoy?",
      "¿Reparan abridores de cadena y correa o solo cambian la unidad?",
      "¿Cuánto tarda la instalación de una puerta nueva aislada?",
    ],
    pagesTitle: "Páginas esenciales para puertas de garaje",
    pages: [
      "Cambio de resortes rotos y cables fuera de carril el mismo día",
      "Reparación e instalación de motores y abridores inteligentes",
      "Reemplazo de puertas residenciales aisladas y estilos de panel",
      "Servicio comercial de cortinas metálicas y cobertura por ciudad",
    ],
    esPagesList: ["Resortes rotos", "Abridores y motores", "Puertas nuevas", "Puertas descarriladas", "Servicio comercial", "Urgencias y zona"],
  },
  painting: {
    leadFlowTitle: "Preparación de superficie, limpieza diaria y muestras reales",
    leadFlow:
      "El propietario que cotiza pintura interior, exterior o gabinetes teme manchas, capas delgadas y retrasos. Un sitio que explica tu preparación (lijado, sellado, calafateo, imprimador) y muestra acabados reales filtra clientes que solo buscan lo más barato.",
    objectionsTitle: "Dudas típicas antes de pedir presupuesto de pintura",
    objections: [
      "¿Incluyen reparación de paneles de yeso, calafateo y primer en la cotización?",
      "¿Qué marcas de pintura usan y cómo protegen pisos y muebles?",
      "¿Cuántos días toma pintar una casa o renovar gabinetes de cocina?",
    ],
    pagesTitle: "Páginas clave para contratistas de pintura",
    pages: [
      "Pintura interior de habitaciones, techos y molduras",
      "Pintura exterior con preparación para clima local",
      "Acabado de gabinetes de cocina con sistema de aspersión",
      "Pintura comercial, galería por proyecto y calendario de estimados",
    ],
    esPagesList: ["Pintura interior", "Pintura exterior", "Gabinetes de cocina", "Pintura comercial", "Galería de acabados", "Pedir estimado"],
  },
  remodeling: {
    leadFlowTitle: "Proyectos de alto valor: proceso transparente y galería real",
    leadFlow:
      "Nadie contrata una remodelación de cocina o baño por impulso en cinco minutos. El propietario revisa fotos de obra terminada, verifica cómo manejas permisos, cronograma y órdenes de cambio, y compara si trabajas en su rango de alcance.",
    objectionsTitle: "Qué frena a un cliente antes de agendar visita de remodelación",
    objections: [
      "¿Manejan diseño, permisos y subcontratistas bajo un solo contrato?",
      "¿Qué rango mínimo de proyecto aceptan (baños, cocinas, sótanos)?",
      "¿Cómo evitan sorpresas de presupuesto y retrasos de materiales?",
    ],
    pagesTitle: "Páginas fundamentales para remodeladores",
    pages: [
      "Remodelación de cocinas con distribución, gabinetes y cubiertas",
      "Remodelación de baños completos y duchas a medida",
      "Sótanos terminados, ampliaciones y renovación integral",
      "Proceso paso a paso, portafolio real y formulario de alcance",
    ],
    esPagesList: ["Cocinas a medida", "Baños completos", "Sótanos y ampliaciones", "Proceso de obra", "Portafolio real", "Consulta de proyecto"],
  },
  "junk-removal": {
    leadFlowTitle: "Precios por volumen de camión y recolección sin sorpresas",
    leadFlow:
      "Quien limpia una cochera, una mudanza o una herencia quiere saber qué artículos te llevas, cómo calculas la carga en el camión y si puedes pasar esta misma semana sin dejar escombros atrás.",
    objectionsTitle: "Preguntas rápidas en retiro de escombros y chatarra",
    objections: [
      "¿Cómo cotizan: por fracción de camión o por artículo individual?",
      "¿Qué materiales sí reciben y cuáles están restringidos por norma?",
      "¿Hacen vaciado completo de propiedades, mudanzas y obra?",
    ],
    pagesTitle: "Páginas que generan reservas en retiro de chatarra",
    pages: [
      "Retiro residencial de muebles, electrodomésticos y cochera",
      "Vaciado completo de casas, herencias y propiedades en renta",
      "Retiro de escombros de construcción y demolición ligera",
      "Guía de artículos aceptados, tarifas por carga y reserva rápida",
    ],
    esPagesList: ["Retiro residencial", "Vaciado de propiedades", "Escombros de obra", "Artículos aceptados", "Precios por volumen", "Agendar recolección"],
  },
  "tree-care": {
    leadFlowTitle: "Riesgo de caída, seguro comprobable y poda técnica",
    leadFlow:
      "Un árbol inclinado sobre el techo después de viento fuerte exige respuesta rápida; una poda o retiro planificado exige prueba de seguro de responsabilidad civil, protección del césped y equipo adecuado para espacios estrechos.",
    objectionsTitle: "Preocupaciones reales al contratar servicio de árboles",
    objections: [
      "¿Cuentan con seguro de responsabilidad civil y compensación laboral?",
      "¿Incluyen trituración de tocón y retiro total de ramas?",
      "¿Atienden árboles caídos por tormenta sin dañar cercas ni techos?",
    ],
    pagesTitle: "Páginas recomendadas para arboristas y poda",
    pages: [
      "Retiro seguro de árboles peligrosos y espacios reducidos",
      "Poda sanitaria, aclareo de copa y mantenimiento preventivo",
      "Emergencias por tormenta y despeje de ramas caídas",
      "Destoconado (stump grinding), seguro vigente y zona atendida",
    ],
    esPagesList: ["Retiro de árboles", "Poda técnica", "Emergencias por tormenta", "Destoconado", "Seguros y equipo", "Zona de cobertura"],
  },
};
