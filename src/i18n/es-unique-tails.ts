import type { EsPost } from "@/i18n/es-post-type";

/** Unique closing sections so Spanish long-form guides do not share one boilerplate tail. */
export const ES_UNIQUE_TAILS: Record<string, { h2: string; html: string }> = {
  "website-mistakes-that-cost-you-calls": {
    h2: "Una revisión de errores pensada para el taller, no para una plantilla",
    html: "<p>Este cierre es solo para la lista de errores. No repite la guía de clics ni el checklist de rediseño. Si el teléfono está en una imagen, si el horario dice 24/7 y nadie contesta, o si cada servicio vive en un solo párrafo, el visitante vuelve a Google. Corrige esas tres fugas antes de pagar más tráfico. La vista previa gratis del inicio llega en 2 días hábiles, sin tarjeta.</p><p>Un plomero en Spirit Lake y un paisajista en Cedar Falls no pierden llamadas por la misma foto. Pierden llamadas cuando el siguiente paso no se ve. Esta página se queda en esos fallos. El costo por oficio está en otras guías.</p>",
  },
  "turn-clicks-into-calls": {
    h2: "Del clic a la llamada: una prueba con el pulgar",
    html: "<p>Abre tu sitio en el celular y cronometra cuánto tardas en marcar. Si el número no es un toque, el anuncio ya pagó una visita que no se convierte. Esta guía se queda en ese tramo: llegada, claridad y llamada. No es una lista de errores generales ni un artículo de precios.</p><p>Prueba también el formulario. Si pide datos que el taller no usa, la gente abandona. Un nombre, un teléfono y el tipo de trabajo suelen bastar para devolver la llamada. El seguimiento de llamada perdida es opcional y espera al operador. Si todavía pierdes llamadas antes de llegar al formulario, revisa los <a href=\"/es/blog/website-mistakes-that-cost-you-calls\">errores de sitio web que cuestan llamadas</a>.</p>",
  },
  "small-business-marketing-budget": {
    h2: "Dónde poner el primer dólar de marketing en un oficio",
    html: "<p>Antes de comprar anuncios, el sitio tiene que poder recibir la llamada. Un presupuesto chico que empieza por el hosting de un folleto claro rinde más que un mes de clics hacia una página muda. Esta nota no es una tabla de planes ni una guía de SEO local.</p><p>Cuando el sitio ya explica el trabajo y la zona, entonces tiene sentido medir Search Console. No inventamos un porcentaje de retorno. El orden es: página usable, luego medición, luego más alcance.</p>",
  },
  "make-your-website-mobile-ready": {
    h2: "La prueba móvil que un dueño puede hacer en el camión",
    html: "<p>Con una mano, abre el inicio, toca el teléfono, abre un servicio y envía el formulario. Si alguna de esas cuatro acciones falla, el sitio no está listo para el celular. Esta guía no habla de presupuestos ni de reseñas.</p><p>El texto debe leerse sin zoom. Los botones no deben quedar debajo de un banner de cookies eterno. Las fotos no deben empujar el número fuera de la primera pantalla. Esas son pruebas de uso, no de ranking. Combinar esta revisión móvil con nuestra lista de <a href=\"/es/blog/website-mistakes-that-cost-you-calls\">errores comunes en sitios de contratistas</a> suele destapar las fugas más caras.</p>",
  },
  "local-seo-get-found-get-called": {
    h2: "SEO local sin granjas de ciudades",
    html: "<p>El SEO local de un oficio es zona honesta, páginas de servicio y un perfil que coincide con el sitio. No es una página por cada pueblo del mapa. Esta guía se queda en esa alineación. El checklist del perfil es otro artículo.</p><p>Si el perfil dice un radio enorme y el sitio nombra tres pueblos, el cliente nota la contradicción. Corrige esa diferencia antes de escribir más contenido. El SEO continuo no va dentro de los cuatro planes.</p>",
  },
  "build-trust-with-reviews": {
    h2: "Confianza con reseñas reales, no con un widget inventado",
    html: "<p>Una reseña sirve cuando es reciente, específica y está cerca del teléfono. Esta página habla de mostrar prueba, no de cómo pedirla. El pedido tiene su propia guía. No copies reseñas ni las reescribas para que suenen mejor.</p><p>Lead System y Plus pueden enviar la solicitud después del trabajo. Website y Own It dejan ese hábito en tus manos. En ambos casos, la reseña tiene que ser verdadera. Cuando necesites el guion práctico para solicitarlas, consulta <a href=\"/es/blog/como-pedir-resenas-en-google\">cómo pedir reseñas en Google</a>.</p>",
  },
  "monthly-website-vs-own-it": {
    h2: "Mensual u Own It: la pregunta de los archivos",
    html: "<p>La diferencia útil no es el color del botón. Es quién tiene los archivos y qué pasa si cancelas. Los planes mensuales son $0 de entrada y mes a mes. Own It es $1,497 una vez y los archivos son tuyos desde el lanzamiento. Esta comparación no es una guía de costo por oficio.</p><p>Si cancelas un plan mensual, el sitio sigue el periodo pagado. Después hay que pactar la compra de archivos o pasar a Own It si quieres conservarlo. Pide esos términos por escrito. Para ver cómo se compara esto con contratar por fuera, lee <a href=\"/es/blog/freelancer-vs-agency-vs-subscription-website\">freelancer, agencia o plan de sitio web</a>.</p>",
  },
  "missed-call-text-back-templates": {
    h2: "Plantillas por oficio, no un software comparado",
    html: "<p>Estas plantillas son borradores. Un plomero pide FUGA, DRENAJE o CALENTADOR. Un HVAC pide NO ENFRIA. No copies el mismo mensaje para todos los oficios. Revisa el cumplimiento antes de enviar. El texto por llamada perdida es opcional y necesita línea dedicada.</p><p>La aprobación del operador suele tardar 10 a 15 días y no está garantizada. No prometas un mensaje el día del lanzamiento si la campaña aún no está aprobada.</p>",
  },
  "how-to-ask-for-google-reviews-contractor": {
    h2: "Pedir la reseña cuando el trabajo ya se ve",
    html: "<p>Pide la reseña el mismo día si el resultado ya está a la vista. Manda el enlace directo. No persigas a quien todavía espera una pieza. Esta guía es el pedido, no la exhibición de reseñas en el sitio.</p><p>Un mensaje corto con el nombre del negocio funciona mejor que un párrafo de marketing. Si usas Lead System o Plus, el texto puede salir después del trabajo. Tú sigues respondiendo la reseña. Para una guía directa paso a paso en español, abre <a href=\"/es/blog/como-pedir-resenas-en-google\">cómo pedir reseñas en Google sin sonar forzado</a>.</p>",
  },
  "missed-call-text-delayed-10dlc": {
    h2: "Por qué el primer texto no sale el día uno",
    html: "<p>El retraso no es un fallo del formulario. Es la aprobación del operador para mensajería comercial. Suele tardar 10 a 15 días y no está garantizada. Esta nota explica esa espera. No es una lista de plantillas.</p><p>Hasta que la campaña esté aprobada, el sitio no debe prometer un texto instantáneo. El teléfono y el formulario siguen siendo el camino principal.</p>",
  },
  "google-business-profile-vs-website": {
    h2: "La ficha y el sitio hacen trabajos distintos",
    html: "<p>El perfil gana el toque en el mapa. El sitio explica el trabajo y recibe la llamada cuando la ficha no basta. Esta comparación no es el checklist campo por campo. Si solo pulir uno, dejas la otra mitad de la búsqueda a medias.</p><p>Un oficio con varios servicios necesita páginas. Un perfil solo no puede explicar un cambio de calentador y una fuga con la misma profundidad.</p>",
  },
  "freelancer-vs-agency-vs-subscription-website": {
    h2: "Tres formas de comprar un sitio, tres preguntas distintas",
    html: "<p>Un freelancer puede entregar archivos y desaparecer. Una agencia puede vender un proyecto grande. Un plan mensual incluye hosting y cambios mientras pagas. Esta comparación no ataca a nadie. Pide por escrito páginas, hosting, cambios y salida.</p><p>Un negocio de una camioneta suele necesitar a alguien que conteste cuando el número del sitio cambia. El precio del primer mes no cuenta esa hora.</p>",
  },
  "wix-vs-squarespace-vs-managed-website-contractors": {
    h2: "El constructor DIY cobra en horas del dueño",
    html: "<p>Wix o Squarespace pueden verse bien el primer día. El costo aparece cuando nadie actualiza el horario, el formulario o las fotos. Un plan administrado cobra esa continuidad. Esta página no es una guerra de marcas.</p><p>Si ya tienes tiempo y gusto por editar, el DIY puede bastar. Si estás en un techo cuando suena el teléfono, el sitio no debería depender de que abras el editor esa noche.</p>",
  },
  "web-design-for-contractors": {
    h2: "La lista corta: trabajo, zona y teléfono",
    html: "<p>Un sitio de contratista tiene que decir qué haces, dónde y cómo te llaman, en la primera pantalla del celular. Esta lista no es la guía de páginas por oficio ni la de costo. Es el mínimo para que el teléfono tenga chance.</p><p>Después vienen las páginas de servicio y la prueba real. No empieces por un blog. Empieza por esas tres respuestas.</p>",
  },
  "pagina-web-para-plomeros": {
    h2: "La página del plomero se escribe para la fuga, no para el folleto",
    html: "<p>Quien tiene agua en el piso no lee la historia de la empresa. Necesita el número, la zona y si puedes ir. Esta guía en español se queda en esa llamada. El hub de contratación es la página de plomería. El caso vivo es Preferred Plumbing Solutions.</p><p>Separa fugas, drenajes y calentadores. No prometas un técnico de noche si el taller cierra. El horario honesto vale más que un sello 24/7.</p>",
  },
  "como-pedir-resenas-en-google": {
    h2: "Pedir sin sonar forzado: momento, enlace y una línea",
    html: "<p>El momento correcto es cuando el cliente ya vio el resultado. El enlace directo evita que busque tu nombre entre homónimos. Una línea basta. Esta versión en español no es la guía larga en inglés.</p><p>No ofrezcas un descuento a cambio de estrellas. No inventes reseñas. Si el trabajo salió mal, arregla el trabajo antes de pedir la reseña.</p>",
  },
  "google-business-profile-checklist": {
    h2: "Checklist del perfil: campos que el cliente sí usa",
    html: "<p>Reclama el perfil, corrige horario y zona, sube fotos reales y deja un enlace de reseña. Luego decide si el sitio todavía hace falta. Esta lista no es la guía de SEO local completa.</p><p>Un horario especial de feriado evita la reseña de una persona que encontró el taller cerrado. El sitio debe decir lo mismo que el perfil.</p>",
  },
  "contractor-website-redesign-checklist": {
    h2: "Rediseñar sin perder las URLs que ya reciben llamadas",
    html: "<p>Antes de cambiar el sitio, lista las URLs que ya tienen impresiones. Mapea cada una a la nueva. Prueba los 301. Revisa Search Console el día del lanzamiento. Esta lista es de migración, no de diseño visual.</p><p>Si una página de servicio desaparece, la llamada también puede desaparecer. Conserva el camino del trabajo, aunque cambie el diseño.</p>",
  },
  "how-to-choose-contractor-web-designer": {
    h2: "Preguntas antes de pagar un anticipo al diseñador",
    html: "<p>Pregunta de quién es el dominio, quién tiene los archivos, qué incluye el mes, cómo se cancela y si verás el inicio antes de pagar. Esta lista no es una comparativa de planes. Es un filtro para no comprar a ciegas.</p><p>Pide ejemplos móviles reales, no solo capturas de escritorio. Si no pueden mostrar un teléfono usable, el sitio no está pensado para tu cliente. También conviene comparar modelos en <a href=\"/es/blog/freelancer-vs-agency-vs-subscription-website\">freelancer, agencia o suscripción</a> antes de firmar.</p>",
  },
  "contractor-website-quote-form": {
    h2: "El formulario de cotización no es una novela",
    html: "<p>Pide nombre, teléfono, ciudad y tipo de trabajo. Agrega fotos solo si de verdad las revisas. Quita los campos que el taller no usa. Esta guía es el formulario, no el diseño entero del sitio.</p><p>Después del envío, di cuándo alguien responde. Un formulario que no avisa a nadie es un buzón muerto.</p>",
  },
};

export function withEsUniqueTail(post: EsPost): EsPost {
  const tail = ES_UNIQUE_TAILS[post.slug];
  if (!tail) return post;
  if (post.sections.some((section) => section.h2 === tail.h2)) return post;
  return { ...post, sections: [...post.sections, tail] };
}
