// Textos en español (idioma principal). en.ts sigue esta misma forma.
const es = {
  lang: 'es',
  htmlLang: 'es-CO',
  ogLocale: 'es_CO',
  home: '/',
  privacyPath: '/privacidad/',
  meta: {
    title: 'bloqui · Que el spam ni timbre',
    description:
      'bloqui es una app gratis para Android que cuelga o silencia las llamadas spam antes de que timbren. Tus contactos siempre pasan y todo se decide en tu celular.',
  },
  skip: 'Saltar al contenido',
  nav: {
    how: 'Cómo funciona',
    rules: 'Reglas',
    web: 'Filtro web',
    privacy: 'Privacidad',
    faq: 'Preguntas',
    download: 'Descargar',
    menu: 'Menú',
    switchLang: 'English',
    switchLangShort: 'EN',
  },
  release: {
    download: 'Descargar APK',
    soon: 'Próximamente',
    soonNote: 'La primera versión está en camino.',
    meta: (v: string, mb: string) => `versión ${v} · ${mb} MB`,
    all: 'Ver todas las versiones',
    requires: 'Android 10 o más nuevo',
  },
  hero: {
    eyebrow: 'Bloqueador de llamadas para Android',
    title: 'Que el spam ni timbre.',
    lead: 'bloqui revisa cada llamada antes de que suene y le cuelga al spam. Tus contactos siempre pasan, y todo se decide en tu celular.',
    secondary: 'Ver cómo funciona',
    facts: ['Gratis', 'Android 10+', 'Sin cuenta', 'Sin anuncios'],
    toast: { title: 'Llamada bloqueada', sub: 'no timbró · 12 ms' },
    phoneAlt: 'Pantalla de inicio de bloqui con el estado activo y las últimas llamadas bloqueadas',
  },
  problem: {
    eyebrow: 'El problema',
    title: 'Números falsos que cambian en cada intento.',
    body: 'Llegan llamadas por internet (VoIP) disfrazadas de número colombiano, y el número cambia cada vez. El bloqueo del teléfono solo sirve para números puntuales, así que el spam siempre vuelve a sonar.',
    caption: 'Así llega una de verdad',
    rows: [
      ['Identificador', '++573272554767@198.96.222.158'],
      ['Número visible', '327 255 4767'],
      ['Tipo', 'URI SIP filtrada desde VoIP'],
      ['IP de origen', '198.96.222.158'],
    ] as [string, string][],
    verdictLabel: 'Por qué',
    verdict: 'Trae @ y una IP: es una llamada VoIP con número disfrazado.',
    verdictMeta: 'BLOCK_SIP · colgada · no timbró',
  },
  how: {
    eyebrow: 'Cómo funciona',
    title: 'Un portero que atiende por ti.',
    steps: [
      { title: 'Entra una llamada', body: 'Android se la pasa a bloqui antes de que el teléfono suene.' },
      { title: 'bloqui la revisa', body: 'Aplica tus reglas en orden, en memoria y sin internet. Decide en menos de medio segundo.' },
      { title: 'Cuelga o silencia', body: 'El spam se cuelga sin timbrar ni vibrar; lo dudoso entra en silencio para que decidas tú. Todo queda en tu historial.' },
    ],
    note: 'Tus contactos y tu lista blanca siempre ganan sobre cualquier regla.',
  },
  rules: {
    eyebrow: 'Reglas',
    title: 'Hechas para el spam que llega en Colombia.',
    lead: 'Cada regla se enciende por separado y tú eliges si cuelga o silencia.',
    items: [
      { code: 'BLOCK_SIP', title: 'Llamadas VoIP con IP', body: 'Detecta la @ y la IP en el identificador, la señal más confiable de una llamada disfrazada.' },
      { code: 'BLOCK_FORMAT', title: 'Formatos que no cuadran', body: 'Números que no tienen forma de número colombiano, extranjeros y privados.' },
      { code: '327XXXXXXX', title: 'Patrones', body: 'Escribe diez caracteres con dígitos y X. bloqui te muestra en vivo cuántos números cubre.' },
      { code: 'BLOCK_NEIGHBOR', title: 'Parecidos a tu número', body: 'Frena las llamadas que copian tus primeros dígitos para que contestes.' },
      { code: 'BLOCK_BURST', title: 'Ráfaga', body: 'Si un número o un prefijo insiste varias veces en pocos minutos, queda bloqueado 24 horas.' },
      { code: 'BLOCK_SCHEDULE', title: 'Horario de solo contactos', body: 'Elige horas y días en los que solo suenan tus contactos. Por ejemplo, de noche.' },
      { code: 'BLOCK_COMMERCIAL', title: 'Etiquetas del operador', body: 'Bloquea las llamadas que tu operador marque como publicitarias o sospechosas (Resolución CRC 8308 de 2026).' },
      { code: 'BLOCK_BLACKLIST', title: 'Listas blanca y negra', body: 'Por número exacto, por prefijo o por patrón. Desbloquear a alguien toma dos toques.' },
      { code: 'modo prueba', title: 'Modo prueba', body: 'No bloquea nada: solo anota qué regla habría actuado, para que ajustes con calma.' },
    ],
  },
  screens: {
    eyebrow: 'La app',
    title: 'Calmada por fuera, precisa por dentro.',
    items: [
      { src: '/screens/1-onboarding.webp', caption: 'Bienvenida', alt: 'Bienvenida de bloqui: «Que el spam ni timbre»' },
      { src: '/screens/2-inicio.webp', caption: 'Inicio', alt: 'Inicio con bloqui activo y contadores de llamadas bloqueadas' },
      { src: '/screens/3-historial.webp', caption: 'Historial', alt: 'Historial de llamadas bloqueadas con búsqueda y filtros por regla' },
      { src: '/screens/4-detalle.webp', caption: 'Detalle', alt: 'Detalle de una llamada bloqueada con el motivo, la IP y los datos técnicos' },
      { src: '/screens/6-ajustes.webp', caption: 'Ajustes', alt: 'Ajustes con cada regla encendida por separado' },
    ],
  },
  web: {
    eyebrow: 'Opcional · Filtro web',
    title: 'También le cierra la puerta a la web basura.',
    lead: 'Activa el filtro web y bloqui bloquea anuncios, rastreadores, fraude y malware en todas tus apps, con una VPN local que solo mira las consultas DNS.',
    categories: [
      { name: 'anuncios', danger: false },
      { name: 'rastreadores', danger: false },
      { name: 'fraude y phishing', danger: true },
      { name: 'malware', danger: true },
    ],
    points: [
      { title: 'Tu tráfico no se desvía', body: 'La VPN no enruta tu navegación a ningún lado: solo responde las consultas DNS y deja salir el resto directo.' },
      { title: 'Listas reconocidas', body: 'AdGuard DNS filter, EasyPrivacy, Phishing Army y URLhaus, actualizadas cada día con wifi.' },
      { title: 'Tú eliges el DNS', body: 'Quad9 por defecto, o Cloudflare, AdGuard DNS o el de tu operador.' },
      { title: 'Arreglas en un toque', body: 'Si un sitio deja de cargar, permites el dominio o dejas esa app sin filtro.' },
    ],
    footnote: 'Se activa aparte de las llamadas y se pausa por separado.',
  },
  privacy: {
    eyebrow: 'Todo se queda en tu celular',
    title: 'Tus llamadas no son asunto de nadie más.',
    items: [
      { title: 'Sin servidores de bloqui', body: 'Ningún dato tuyo sale del teléfono hacia bloqui. No hay cuentas ni registro.' },
      { title: 'Sin internet para llamadas', body: 'El filtro de llamadas funciona hasta en modo avión. Solo el filtro web usa la red, para el DNS y sus listas.' },
      { title: 'Historial privado', body: 'Vive solo en tu celular, fuera de las copias en la nube, y se borra solo a los 90 días o cuando tú digas.' },
      { title: 'Pocos permisos', body: 'No lee tu registro de llamadas ni el estado del teléfono. El acceso a contactos es opcional.' },
    ],
    link: 'Leer la política de privacidad',
  },
  faq: {
    eyebrow: 'Preguntas',
    title: 'Lo que suelen preguntar.',
    items: [
      { q: '¿Cuánto cuesta?', a: 'Nada. bloqui es gratis y no tiene anuncios.' },
      { q: '¿Por qué se instala como APK y no desde Google Play?', a: 'Por ahora bloqui se publica aquí, en GitHub. La primera vez, Android te pedirá permitir que tu navegador instale apps; después puedes volver a quitar ese permiso.' },
      { q: '¿Funciona en mi celular?', a: 'Sí, si tiene Android 10 o más nuevo. Está probado en celulares Samsung con One UI. No hay versión para iPhone.' },
      { q: '¿Puede bloquear a alguien importante?', a: 'Tus contactos y tu lista blanca siempre pasan. Las reglas más arriesgadas silencian en vez de colgar, así que la llamada entra sin sonar y puedes contestarla. Con el modo prueba ves qué haría bloqui antes de activarlo.' },
      { q: '¿Pierdo el filtro de spam de mi teléfono?', a: 'Android permite una sola app de filtro de llamadas a la vez. Si eliges a bloqui, reemplaza al filtro del teléfono; bloqui te lo avisa al empezar.' },
      { q: '¿Puedo usarlo con otra VPN?', a: 'El filtro de llamadas sí. El filtro web no: Android permite una sola VPN a la vez, así que si activas otra, el filtro web se pausa y bloqui te lo muestra.' },
    ],
  },
  download: {
    eyebrow: 'Descargar',
    title: 'Ponle portero a tu celular.',
    steps: ['Descarga el APK en tu celular.', 'Ábrelo y permite la instalación.', 'Elige a bloqui como app de filtro de llamadas.'],
  },
  footer: {
    tagline: 'Bloquea con cariño.',
    product: 'Producto',
    project: 'Proyecto',
    releases: 'Versiones',
    github: 'GitHub',
    made: 'Pensado para Colombia.',
    rights: 'bloqui',
  },
  privacyPage: {
    title: 'Política de privacidad',
    updated: 'Última actualización: 5 de diciembre de 2026',
    back: 'Volver al inicio',
    intro: 'bloqui está hecho para que tus datos se queden en tu celular. Esta página explica qué guarda la app, qué usa la red y qué pasa en este sitio web.',
    sections: [
      {
        h: 'Qué guarda la app',
        p: [
          'Cada llamada bloqueada o silenciada se guarda en tu celular con el número, el identificador que entregó el operador, la IP si la trae, la regla que actuó y la hora. Si activas el filtro web, también guarda los dominios bloqueados con la hora, la app y la lista; de los permitidos solo guarda conteos por día.',
          'Ese historial se borra solo a los 90 días (puedes cambiarlo) y no entra en las copias de seguridad en la nube. Puedes borrarlo cuando quieras desde Ajustes.',
        ],
      },
      {
        h: 'Qué sale de tu celular',
        p: [
          'Nada va a un servidor de bloqui: no existe ninguno. No hay cuentas, analítica ni anuncios.',
          'El filtro de llamadas no usa internet. El filtro web, solo si lo activas, usa la red para dos cosas: reenviar las consultas DNS permitidas al DNS que elijas (Quad9 por defecto, Cloudflare, AdGuard DNS o el de tu operador) y descargar sus listas de filtros desde las direcciones públicas de cada lista. Esos servicios reciben tu IP como cualquier conexión a internet y se rigen por sus propias políticas.',
          'Si activas el filtrado de contenido avanzado, el proxy local abre en nombre del navegador las mismas conexiones que el navegador pidió, sin guardar el contenido. Nunca descifra bancos, pagos, salud ni sitios del Estado.',
        ],
      },
      {
        h: 'Permisos',
        p: [
          'bloqui pide el rol de filtro de llamadas para decidir sobre cada llamada. El acceso a contactos es opcional y sirve para dejar pasar siempre a tus contactos; la agenda nunca sale del teléfono. Los permisos de VPN, notificaciones e internet solo se piden si activas el filtro web. No pide leer tu registro de llamadas ni el estado del teléfono.',
        ],
      },
      {
        h: 'Este sitio web',
        p: [
          'bloqui.github.io no usa cookies, analítica ni rastreadores, y las fuentes se sirven desde el mismo sitio. Está alojado en GitHub Pages, y GitHub puede registrar datos técnicos de las visitas, como la IP, según su propia declaración de privacidad. El APK se descarga desde GitHub Releases.',
        ],
      },
      {
        h: 'Contacto',
        p: ['Si tienes preguntas sobre esta política, escríbenos abriendo un issue en github.com/bloqui.'],
      },
    ],
  },
  notFound: {
    title: 'Esta página no existe.',
    body: 'bloqui buscó por todas partes y no la encontró.',
    back: 'Volver al inicio',
  },
};

export type Dict = typeof es;
export default es;
