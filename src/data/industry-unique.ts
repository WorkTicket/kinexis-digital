export type IndustryUniqueCopy = {
  leadFlowTitle: string;
  leadFlow: string;
  objectionsTitle: string;
  objections: string[];
  pagesTitle: string;
  pages: string[];
};

export const INDUSTRY_UNIQUE_EN: Record<string, IndustryUniqueCopy> = {
  plumbing: {
    leadFlowTitle: "How plumbing leads actually arrive",
    leadFlow: "A leak caller is standing in water and will tap the first shop that shows a phone and a service window. A drain caller wants to know if you cable or camera. A heater shopper will read repair versus replacement. Preferred Plumbing Solutions in Spirit Lake keeps the emergency callback above the fold and gives radiant, tankless, drains, and hydronics their own inquiry paths. Copy that split only when those jobs are real offers.",
    objectionsTitle: "Plumbing objections the site should answer",
    objections: [
      "Do you come today, or is this a next-week remodel calendar?",
      "Are Saturday hours real, or is the site promising a night tech you do not staff?",
      "Will the quote path ask for the job type, or dump every caller into one form?",
    ],
    pagesTitle: "Service pages a plumbing site should not skip",
    pages: ["Leak and no-water repair", "Drain and sewer work", "Water heater repair or replacement", "One honest service-area page"],
  },
  hvac: {
    leadFlowTitle: "How HVAC leads change with the weather",
    leadFlow: "July no-cool calls need a phone and a window you can keep. Replacement shoppers need brands, process, and a consult. April visitors need a maintenance offer or the site looks abandoned. Mixing those three into one emergency banner loses the quote work that pays for the slow weeks.",
    objectionsTitle: "HVAC objections the site should answer",
    objections: [
      "Can someone come while the house is hot, or is this a sales visit?",
      "Do you install the brands you list, or is the logo strip decoration?",
      "Is financing real, or is the badge copied from a manufacturer site?",
    ],
    pagesTitle: "Service pages an HVAC site should not skip",
    pages: ["No-cool and no-heat repair", "System replacement", "Maintenance or tune-up", "Service area with the towns you crew"],
  },
  electrical: {
    leadFlowTitle: "How electrical leads split between danger and upgrades",
    leadFlow: "A burning smell is a phone call. A panel upgrade is a consult with photos of tidy work. An EV charger buyer wants to know if the panel can take the load. Those visitors should not share one “electrical services” paragraph.",
    objectionsTitle: "Electrical objections the site should answer",
    objections: [
      "Are you licensed for the work you advertise?",
      "Will someone talk me through a tripping breaker, or only sell a panel?",
      "Do you actually install EV chargers, or is that a keyword page?",
    ],
    pagesTitle: "Service pages an electrical site should not skip",
    pages: ["Troubleshooting and repair", "Panel upgrades", "EV charger installs if you sell them", "Commercial work only if you take it"],
  },
  roofing: {
    leadFlowTitle: "How roofing leads arrive after weather and in quiet months",
    leadFlow: "A leak caller needs an inspection window. A replacement shopper needs materials and photos of roofs you finished. Storm visitors need documentation language, not a promise that insurance will pay. Hail-map city clones do not help either buyer.",
    objectionsTitle: "Roofing objections the site should answer",
    objections: [
      "Will you tarp or inspect, or only sell a full replacement?",
      "Are the gallery photos your jobs?",
      "Do you handle the claim paperwork, or only document the roof?",
    ],
    pagesTitle: "Service pages a roofing site should not skip",
    pages: ["Leak repair", "Roof replacement", "Storm inspection and documentation", "Service area by county or town"],
  },
  "garage-doors": {
    leadFlowTitle: "How garage door leads split between stuck doors and new doors",
    leadFlow: "A spring that snapped at 7 a.m. is not shopping insulated glass. A remodel buyer is not calmed by a red emergency sticker on every screen. Repair and new-door sales share a truck and should not share a page.",
    objectionsTitle: "Garage door objections the site should answer",
    objections: [
      "Can you come today if the door is stuck open?",
      "Do you sell the brands you show?",
      "Is the opener repair separate from a new door quote?",
    ],
    pagesTitle: "Service pages a garage door site should not skip",
    pages: ["Spring and cable repair", "Opener diagnosis", "New door sales", "Honest same-day language"],
  },
  painting: {
    leadFlowTitle: "How painting leads differ by surface",
    leadFlow: "Interior buyers count rooms. Exterior buyers ask about weather windows and prep. Cabinet buyers want hinge and edge close-ups. One “we paint everything” page makes all three hesitate.",
    objectionsTitle: "Painting objections the site should answer",
    objections: [
      "Do you scrape, caulk, and prime, or only roll a finish coat?",
      "Are the photos rooms you painted?",
      "Can I send pictures for a first number, or is a walkthrough required?",
    ],
    pagesTitle: "Service pages a painting site should not skip",
    pages: ["Interior painting", "Exterior painting", "Cabinet refinishing if you offer it", "Prep and process notes"],
  },
  remodeling: {
    leadFlowTitle: "How remodeling leads start as consults, not emergencies",
    leadFlow: "Kitchen and bath buyers want process, timeline honesty, and finished rooms. A small repair caller wants a different door. Mixing them creates estimate visits that were never going to book.",
    objectionsTitle: "Remodeling objections the site should answer",
    objections: [
      "Do you handle the whole remodel or only one trade?",
      "How soon can a consult happen?",
      "Are the photos projects you finished?",
    ],
    pagesTitle: "Service pages a remodeling site should not skip",
    pages: ["Kitchen remodels", "Bath remodels", "Consult process", "Gallery of finished rooms"],
  },
  landscaping: {
    leadFlowTitle: "How landscaping leads split between routes and projects",
    leadFlow: "A1 Property Services in Cedar Falls keeps recurring maintenance signup separate from hardscape and design-build quotes. A mow-route buyer wants ZIP honesty and frequency. A patio buyer wants real yard photos and a consult. One contact form sorts those leads by hand later.",
    objectionsTitle: "Landscaping objections the site should answer",
    objections: [
      "Do you run a weekly route in my neighborhood?",
      "Are the yard photos your jobs?",
      "Is design-build a real offer or a gallery with no process?",
    ],
    pagesTitle: "Service pages a landscaping site should not skip",
    pages: ["Maintenance and mow routes", "Design-build and hardscape", "Seasonal cleanups", "Gallery of finished yards"],
  },
  "pool-care": {
    leadFlowTitle: "How pool leads split between weekly routes and green-pool repairs",
    leadFlow: "A weekly route buyer wants chemistry, day of week, and a simple start. A green pool or dead pump is a repair call. Opening and closing are seasonal offers. One “pool services” dump hides the urgent path.",
    objectionsTitle: "Pool objections the site should answer",
    objections: [
      "Do you service my ZIP on a weekly route?",
      "Can you come for a green pool this week?",
      "Are equipment repairs separate from chemical service?",
    ],
    pagesTitle: "Service pages a pool site should not skip",
    pages: ["Weekly service", "Repair and equipment", "Opening and closing", "Service area"],
  },
  "pressure-washing": {
    leadFlowTitle: "How wash leads split by surface",
    leadFlow: "House wash, concrete, and roof algae are different methods and different risks. A buyer who needs a driveway cleaned should not land on a roof soft-wash essay. Quote forms should ask for the surface and photos when that is how you price.",
    objectionsTitle: "Pressure washing objections the site should answer",
    objections: [
      "Do you soft-wash roofs or only blast concrete?",
      "Will you protect plants and manage runoff?",
      "Can I get a number from photos, or is a visit required?",
    ],
    pagesTitle: "Service pages a wash site should not skip",
    pages: ["House and siding wash", "Concrete and driveways", "Roof or algae work only if you sell it", "Photo-quote or package menu"],
  },
  "window-cleaning": {
    leadFlowTitle: "How window leads split between homes and storefronts",
    leadFlow: "A homeowner wants a first-clean quote and a possible recurring slot. A storefront wants an after-hours window and a site contact. Those calendars are different. The site should not force both through one residential form.",
    objectionsTitle: "Window cleaning objections the site should answer",
    objections: [
      "Do you clean inside and out?",
      "Can a storefront be done before opening?",
      "Is recurring service available, or only one-off cleans?",
    ],
    pagesTitle: "Service pages a window site should not skip",
    pages: ["Residential cleaning", "Storefront or commercial", "Recurring routes", "Service area"],
  },
  "yard-care": {
    leadFlowTitle: "How lawn leads depend on route honesty",
    leadFlow: "A weekly mow buyer wants frequency, edges, and whether you cover their street. A one-time cleanup is a different offer. Pet-waste stops belong on the site only if you run them. ZIP and day-of-week honesty prevent Thursday promises across town.",
    objectionsTitle: "Lawn care objections the site should answer",
    objections: [
      "Do you mow my ZIP on a set day?",
      "Is cleanup included or extra?",
      "Can I pause the route, or is this a season contract?",
    ],
    pagesTitle: "Service pages a lawn site should not skip",
    pages: ["Weekly mow route", "Seasonal cleanup", "Pet-waste only if offered", "Signup with ZIP and frequency"],
  },
  "junk-removal": {
    leadFlowTitle: "How junk leads split between curb hauls and cleanouts",
    leadFlow: "A couch at the curb wants a phone and a window you can keep. An estate or garage cleanout wants volume notes, stairs, and access codes. Photo estimates help only if someone actually reviews the photos.",
    objectionsTitle: "Junk removal objections the site should answer",
    objections: [
      "Do you take the items I have, or only certain materials?",
      "Is the price from photos final?",
      "Can you come this week?",
    ],
    pagesTitle: "Service pages a junk site should not skip",
    pages: ["Curbside haul", "Cleanouts", "What you do not take", "Service area and dump honesty"],
  },
  "tree-care": {
    leadFlowTitle: "How tree leads split between storm limbs and planned canopy work",
    leadFlow: "A limb on the roof needs a phone and an honest response window. A trim or removal buyer wants crew photos, insurance cues, and a consult. Stump grinding gets a page only if you grind stumps.",
    objectionsTitle: "Tree service objections the site should answer",
    objections: [
      "Are you insured for removals near the house?",
      "Can you come after a storm, or only for planned work?",
      "Do you haul the wood?",
    ],
    pagesTitle: "Service pages a tree site should not skip",
    pages: ["Trimming", "Removals", "Storm calls", "Insurance and safety cues near the phone"],
  },
};

export const INDUSTRY_UNIQUE_ES: Record<string, IndustryUniqueCopy> = {
  plumbing: {
    leadFlowTitle: "Cómo llegan de verdad los leads de plomería",
    leadFlow: "Quien tiene una fuga pisa agua y toca el primer taller que muestra teléfono y horario. Quien tiene un drenaje quiere saber si cableas o usas cámara. Quien cotiza un calentador lee reparar frente a cambiar. Preferred Plumbing Solutions en Spirit Lake deja la devolución de emergencia arriba y separa radiante, tankless, drenajes e hidrónica.",
    objectionsTitle: "Objeciones de plomería que el sitio debe responder",
    objections: [
      "¿Vienen hoy o esto es un calendario de remodelación?",
      "¿El sábado es real o el sitio promete un técnico de noche?",
      "¿El formulario pregunta el tipo de trabajo?",
    ],
    pagesTitle: "Páginas que un sitio de plomería no debe saltarse",
    pages: ["Fugas y falta de agua", "Drenajes", "Calentadores", "Una página honesta de zona"],
  },
  hvac: {
    leadFlowTitle: "Cómo cambian los leads de HVAC con el clima",
    leadFlow: "En julio el no-enfría necesita teléfono. El reemplazo necesita marcas y consulta. En abril hace falta mantenimiento o el sitio se ve abandonado.",
    objectionsTitle: "Objeciones de HVAC que el sitio debe responder",
    objections: [
      "¿Pueden venir con la casa caliente o es visita de venta?",
      "¿Instalan las marcas que listan?",
      "¿El financiamiento es real?",
    ],
    pagesTitle: "Páginas que un sitio HVAC no debe saltarse",
    pages: ["Reparación de no-enfría y no-calienta", "Reemplazo", "Mantenimiento", "Zona con los pueblos que recorren"],
  },
  electrical: {
    leadFlowTitle: "Cómo se parten los leads eléctricos",
    leadFlow: "Un olor a quemado es una llamada. Un tablero es una consulta con fotos. Un cargador EV pregunta si el tablero aguanta la carga.",
    objectionsTitle: "Objeciones eléctricas que el sitio debe responder",
    objections: [
      "¿Tienen licencia para el trabajo que anuncian?",
      "¿Alguien orienta un breaker que salta o solo venden tablero?",
      "¿Instalan cargadores EV de verdad?",
    ],
    pagesTitle: "Páginas que un sitio eléctrico no debe saltarse",
    pages: ["Diagnóstico", "Tableros", "Cargadores EV si los vendes", "Comercial solo si lo tomas"],
  },
  roofing: {
    leadFlowTitle: "Cómo llegan los leads de techos",
    leadFlow: "Una gotera necesita ventana de inspección. Un reemplazo necesita materiales y fotos propias. Una tormenta necesita documentación, no una promesa de seguro.",
    objectionsTitle: "Objeciones de techos que el sitio debe responder",
    objections: [
      "¿Inspeccionan o solo venden reemplazo?",
      "¿Las fotos de la galería son trabajos suyos?",
      "¿Documentan el techo o prometen el reclamo?",
    ],
    pagesTitle: "Páginas que un sitio de techos no debe saltarse",
    pages: ["Goteras", "Reemplazo", "Inspección de tormenta", "Zona por condado o pueblo"],
  },
  "garage-doors": {
    leadFlowTitle: "Cómo se parten los leads de puertas de garaje",
    leadFlow: "Un resorte roto a las 7 a.m. no compra vidrio aislado. Quien remodela no se calma con un sello rojo de emergencia en cada pantalla.",
    objectionsTitle: "Objeciones de puertas que el sitio debe responder",
    objections: [
      "¿Pueden venir hoy si la puerta quedó abierta?",
      "¿Venden las marcas que muestran?",
      "¿El motor se cotiza aparte de una puerta nueva?",
    ],
    pagesTitle: "Páginas que un sitio de puertas no debe saltarse",
    pages: ["Resortes y cables", "Motores", "Puertas nuevas", "Lenguaje honesto de mismo día"],
  },
  painting: {
    leadFlowTitle: "Cómo cambian los leads de pintura según la superficie",
    leadFlow: "Interior cuenta habitaciones. Exterior pregunta clima y preparación. Gabinetes quieren primeros planos de bisagras y cantos.",
    objectionsTitle: "Objeciones de pintura que el sitio debe responder",
    objections: [
      "¿Raspan, calafatean e impriman?",
      "¿Las fotos son trabajos suyos?",
      "¿Puedo mandar fotos para un primer número?",
    ],
    pagesTitle: "Páginas que un sitio de pintura no debe saltarse",
    pages: ["Interior", "Exterior", "Gabinetes si los ofrecen", "Notas de preparación"],
  },
  remodeling: {
    leadFlowTitle: "Cómo empiezan los leads de remodelación",
    leadFlow: "Cocina y baño quieren proceso, plazos honestos y habitaciones terminadas. Una reparación chica quiere otra puerta.",
    objectionsTitle: "Objeciones de remodelación que el sitio debe responder",
    objections: [
      "¿Hacen toda la remodelación o un solo oficio?",
      "¿Cuándo puede ser la consulta?",
      "¿Las fotos son proyectos terminados?",
    ],
    pagesTitle: "Páginas que un sitio de remodelación no debe saltarse",
    pages: ["Cocinas", "Baños", "Proceso de consulta", "Galería"],
  },
  landscaping: {
    leadFlowTitle: "Cómo se parten los leads de paisajismo",
    leadFlow: "A1 Property Services en Cedar Falls separa el alta a mantenimiento de las cotizaciones de hardscape y diseño. Una ruta quiere código postal. Un patio quiere fotos reales y consulta.",
    objectionsTitle: "Objeciones de paisajismo que el sitio debe responder",
    objections: [
      "¿Tienen ruta semanal en mi colonia?",
      "¿Las fotos de patios son suyas?",
      "¿El diseño es una oferta real?",
    ],
    pagesTitle: "Páginas que un sitio de paisajismo no debe saltarse",
    pages: ["Mantenimiento", "Diseño y hardscape", "Limpiezas de temporada", "Galería"],
  },
  "pool-care": {
    leadFlowTitle: "Cómo se parten los leads de albercas",
    leadFlow: "Una ruta semanal quiere química y día. Una alberca verde o una bomba muerta es reparación. Apertura y cierre son de temporada.",
    objectionsTitle: "Objeciones de albercas que el sitio debe responder",
    objections: [
      "¿Cubren mi código postal en ruta?",
      "¿Pueden venir esta semana por una alberca verde?",
      "¿La reparación de equipo va aparte?",
    ],
    pagesTitle: "Páginas que un sitio de albercas no debe saltarse",
    pages: ["Servicio semanal", "Reparación", "Apertura y cierre", "Zona"],
  },
  "pressure-washing": {
    leadFlowTitle: "Cómo se parten los leads de lavado por superficie",
    leadFlow: "Casa, concreto y algas de techo son métodos y riesgos distintos. El formulario debe pedir la superficie y fotos si así cotizas.",
    objectionsTitle: "Objeciones de lavado que el sitio debe responder",
    objections: [
      "¿Lavan techos con método suave o solo concreto?",
      "¿Protegen plantas y escorrentía?",
      "¿Pueden dar un número con fotos?",
    ],
    pagesTitle: "Páginas que un sitio de lavado no debe saltarse",
    pages: ["Casas", "Concreto", "Techos solo si los lavas", "Cotización con fotos o menú"],
  },
  "window-cleaning": {
    leadFlowTitle: "Cómo se parten los leads de vidrios",
    leadFlow: "Una casa quiere cotización y posible ruta. Un aparador quiere horario fuera de apertura y un contacto en sitio.",
    objectionsTitle: "Objeciones de vidrios que el sitio debe responder",
    objections: [
      "¿Limpian por dentro y por fuera?",
      "¿Pueden hacer un aparador antes de abrir?",
      "¿Hay servicio recurrente?",
    ],
    pagesTitle: "Páginas que un sitio de vidrios no debe saltarse",
    pages: ["Residencial", "Aparadores", "Rutas recurrentes", "Zona"],
  },
  "yard-care": {
    leadFlowTitle: "Cómo dependen los leads de césped de la honestidad de ruta",
    leadFlow: "Un corte semanal quiere frecuencia y si cubren su calle. Una limpieza puntual es otra oferta. El código postal y el día evitan promesas imposibles.",
    objectionsTitle: "Objeciones de césped que el sitio debe responder",
    objections: [
      "¿Cortan mi código postal un día fijo?",
      "¿La limpieza va incluida?",
      "¿Puedo pausar la ruta?",
    ],
    pagesTitle: "Páginas que un sitio de césped no debe saltarse",
    pages: ["Ruta semanal", "Limpieza de temporada", "Desechos solo si los ofrecen", "Alta con código postal"],
  },
  "junk-removal": {
    leadFlowTitle: "Cómo se parten los leads de retiro",
    leadFlow: "Un sillón en la banqueta quiere teléfono y una ventana real. Una limpieza de cochera quiere volumen, escaleras y acceso.",
    objectionsTitle: "Objeciones de retiro que el sitio debe responder",
    objections: [
      "¿Se llevan lo que tengo?",
      "¿El precio por fotos es final?",
      "¿Pueden venir esta semana?",
    ],
    pagesTitle: "Páginas que un sitio de retiro no debe saltarse",
    pages: ["Acarreo", "Limpiezas", "Lo que no recogen", "Zona"],
  },
  "tree-care": {
    leadFlowTitle: "Cómo se parten los leads de árboles",
    leadFlow: "Una rama en el techo necesita teléfono. Una poda o tala necesita fotos, seguro y consulta. La molienda de tocones solo si la hacen.",
    objectionsTitle: "Objeciones de árboles que el sitio debe responder",
    objections: [
      "¿Tienen seguro para talas junto a la casa?",
      "¿Vienen después de una tormenta?",
      "¿Se llevan la madera?",
    ],
    pagesTitle: "Páginas que un sitio de árboles no debe saltarse",
    pages: ["Poda", "Talas", "Tormentas", "Seguro junto al teléfono"],
  },
};
