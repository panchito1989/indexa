import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ResultadosReales from "@/components/ResultadosReales";
import { buildAgenciaPageGraph, SITE_URL } from "@/lib/agenciaSeoSchemas";

const PAGE_PATH = "/agencia-google-ads";

export const metadata: Metadata = {
  title: "Agencia de Google Ads en México: precios y caso real",
  description:
    "Agencia de Google Ads para PYMES en México. Opérala tú con IA por $699 MXN/mes o cotiza la administración. Caso real: 97 contactos a $159 MXN.",
  keywords: [
    "agencia google ads",
    "google ads agencia",
    "agencia de google ads",
    "agencia marketing google ads",
    "agencia ppc",
    "agencia ppc México",
    "agencia google México",
    "agencia google ads cdmx",
    "consultor google ads",
    "experto google ads México",
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: "Agencia de Google Ads en México — INDEXA",
    description:
      "Opera tus campañas con IA o deja que las administremos. Con cifras de una cuenta real en CDMX.",
    url: `${SITE_URL}${PAGE_PATH}`,
    locale: "es_MX",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const faq = [
  {
    pregunta: "¿Qué hace una agencia de Google Ads?",
    respuesta:
      "Una agencia de Google Ads se especializa en crear y administrar campañas de publicidad pagada dentro del ecosistema de Google: anuncios en resultados de búsqueda (Search), en Google Maps (Local), en YouTube, en la red Display (banners) y en Performance Max. Sus tareas típicas incluyen investigación de keywords, escritura de anuncios, configuración de extensiones, gestión de pujas, optimización de páginas de destino y reportes de ROAS. En INDEXA puedes hacerlo tú con la plataforma y su asistente de IA, o contratar que nosotros operemos la cuenta.",
  },
  {
    pregunta: "¿Cuánto cobra una agencia de Google Ads en México?",
    respuesta:
      "Hay tres esquemas comunes: una tarifa mensual fija, un porcentaje de la inversión en anuncios o una mezcla de ambos. En INDEXA la plataforma cuesta $699 MXN al mes y la operas tú con ayuda de la IA. Que nosotros administremos la cuenta es un servicio aparte, que se cotiza según tu inversión. En los dos casos, el presupuesto de anuncios se lo pagas directo a Google.",
  },
  {
    pregunta: "¿Cuánto presupuesto necesito para hacer Google Ads?",
    respuesta:
      "Depende del costo por clic en tu giro y tu ciudad. Como referencia real, un centro de servicio de electrodomésticos en CDMX y Estado de México que administramos invirtió $15,414 MXN en agosto de 2026 y recibió 97 contactos por WhatsApp o llamada, a $159 MXN cada uno. En sus primeros nueve días había pagado $343 MXN por contacto. Tu cuenta puede costar más o menos.",
  },
  {
    pregunta: "¿Cuánto tarda en dar resultados Google Ads?",
    respuesta:
      "Los anuncios de búsqueda pueden recibir clics desde que Google los aprueba, pero las primeras semanas suelen ser las más caras porque la cuenta todavía no tiene datos. En la cuenta real que publicamos, el costo por contacto fue de $343 MXN en los primeros nueve días y de $159 MXN en el primer mes completo. No es una garantía: depende del giro, la zona y la página a la que llega el clic.",
  },
  {
    pregunta: "¿INDEXA configura las campañas o lo tengo que hacer yo?",
    respuesta:
      "Tú eliges. Con la plataforma ($699 MXN al mes) conectas tu cuenta y creas y ajustas las campañas con el asistente de IA. Si prefieres no operarla, contratas la administración: nosotros armamos la estructura, los anuncios, la medición y la optimización semanal, y se cotiza según tu inversión.",
  },
  {
    pregunta: "¿Qué tipo de campañas de Google Ads incluye INDEXA?",
    respuesta:
      "Las principales son: Search, anuncios de texto cuando alguien busca tu servicio; Performance Max, que reparte el presupuesto entre los canales de Google; Display, banners en sitios y apps; YouTube, video; y Shopping, para tiendas en línea. Para un negocio de servicio local solemos empezar por Search, porque llega a quien ya está buscando.",
  },
  {
    pregunta: "¿Funciona Google Ads para mi industria?",
    respuesta:
      "Funciona mejor cuando la gente ya busca lo que vendes: reparaciones, urgencias, salud, servicios legales o contables. Si tu producto es nuevo y nadie lo busca todavía, suele convenir empezar por Meta o TikTok, donde se genera el interés. Antes de invertir conviene revisar cuántas búsquedas tiene tu servicio en tu zona.",
  },
  {
    pregunta: "¿Puedo seguir usando mi cuenta de Google Ads existente?",
    respuesta:
      "Sí. INDEXA se conecta a tu cuenta de Google Ads existente vía API oficial. Conservas el historial, las conversiones y los datos previos. Si nunca has usado Google Ads, te ayudamos a crear la cuenta durante el onboarding (toma 15 minutos). Si ya tenías una agencia, puedes migrar a INDEXA sin perder datos — simplemente le retiras acceso a la agencia anterior y nos das acceso a nosotros.",
  },
  {
    pregunta: "¿Atienden fuera de CDMX, por ejemplo en Monterrey, Querétaro o Puebla?",
    respuesta:
      "Sí. El servicio es 100% en línea y las campañas se segmentan por ciudad, código postal o radio alrededor de tu negocio, así que da igual en qué estado estés. El caso real que publicamos es de CDMX y Estado de México; todavía no tenemos casos publicados de otras ciudades.",
  },
];

const opciones = [
  { tema: "Quién opera la cuenta", plataforma: "Tú, con el asistente de IA", administracion: "El equipo de INDEXA" },
  { tema: "Precio", plataforma: "$699 MXN al mes", administracion: "Se cotiza según tu inversión" },
  { tema: "Presupuesto de anuncios", plataforma: "Lo pagas directo a Google", administracion: "Lo pagas directo a Google" },
  { tema: "Tiempo que te pide", plataforma: "Revisar y aprobar cambios", administracion: "Leer el reporte y atender los contactos" },
  { tema: "Te conviene si…", plataforma: "Quieres controlar la cuenta y gastar menos", administracion: "Ya gastaste sin resultados o no tienes tiempo" },
];

const guiasRelacionadas = [
  { href: "/guia/cuanto-gastar-en-google-ads-negocio-local", texto: "Cuánto presupuesto necesita un negocio local" },
  { href: "/guia/administrar-google-ads-yo-mismo-o-contratar", texto: "¿Administrarlo tú o contratar a alguien?" },
  { href: "/guia/que-es-roas-cpl-cpc-explicado-simple", texto: "Qué significan ROAS, CPL y CPC" },
];

const tiposCampana = [
  { titulo: "Search", desc: "Anuncios de texto cuando alguien busca tu servicio en Google.", emoji: "🔍" },
  { titulo: "Maps / Local", desc: "Aparece en Google Maps cuando buscan 'cerca de mí'.", emoji: "📍" },
  { titulo: "Display", desc: "Banners en sitios web y apps de la red de Google.", emoji: "🖼️" },
  { titulo: "YouTube", desc: "Videos cortos en pre-roll y mid-roll.", emoji: "🎬" },
  { titulo: "Performance Max", desc: "Campaña automatizada que reparte el presupuesto entre los canales de Google.", emoji: "⚡" },
  { titulo: "Shopping", desc: "Para ecommerce: tus productos arriba en Google.", emoji: "🛒" },
];

export default function AgenciaGoogleAdsPage() {
  const graph = buildAgenciaPageGraph({
    name: "Agencia de Google Ads en México — INDEXA",
    serviceType: "Google Ads, campañas de búsqueda, Maps, Display, YouTube y Performance Max",
    pagePath: PAGE_PATH,
    description:
      "Agencia de Google Ads para PYMES en México: plataforma con asistente de IA para operar tus campañas, o administración de la cuenta por el equipo de INDEXA.",
    audienceType: "PYMES y negocios en México que necesitan publicidad pagada en Google",
    faq,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
      />
      <Header />
      <main className="bg-[#050816] text-white">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.07]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(66,133,244,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(66,133,244,0.3) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }}
            />
          </div>
          <div className="absolute top-1/4 right-0 h-[500px] w-[500px] rounded-full bg-blue-500/15 blur-[120px]" />

          <div className="relative mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6 text-center lg:pt-32">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70 backdrop-blur-sm">
              <span>🔍</span>
              Agencia de Google Ads · Para PYMES en México
            </div>

            <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Agencia de Google Ads en México{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-300 bg-clip-text text-transparent">
                para PYMES
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-white/70 sm:text-xl">
              Opera tus campañas con ayuda de la IA por{" "}
              <span className="font-semibold text-white">$699 MXN al mes</span>, o deja que nuestro equipo las administre.
              Los contactos llegan a tu WhatsApp y el presupuesto de anuncios se lo pagas directo a Google.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="/registro"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-lg font-bold text-white shadow-2xl shadow-blue-500/25 transition-all hover:-translate-y-0.5"
              >
                Probar 14 días gratis
              </a>
              <a
                href="#opciones"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-8 py-4 text-lg font-bold backdrop-blur-sm transition-all hover:bg-white/10"
              >
                Comparar opciones
              </a>
            </div>
            <p className="mt-3 text-sm text-white/40">14 días gratis · Sin tarjeta · Cancela cuando quieras</p>
          </div>
        </section>

        <section className="relative bg-[#070b1f] py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-400">Qué es</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">¿Qué hace una agencia de Google Ads?</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              Una <strong>agencia de Google Ads</strong> se especializa en crear y administrar campañas de publicidad
              pagada dentro del ecosistema de Google: anuncios en búsqueda (Search), Maps, YouTube, red Display y
              Performance Max. Sus tareas incluyen investigación de keywords, escritura de anuncios, gestión de pujas,
              optimización de páginas de destino y reportes de ROAS (retorno de inversión publicitaria).
            </p>
            <p className="mt-4 text-lg leading-relaxed text-white/80">
              Con <strong>INDEXA</strong> hay dos formas de trabajar: usar la plataforma y operar tú la cuenta con el
              asistente de IA, o contratar la{" "}
              <Link href="/administracion-de-campanas" className="font-semibold text-blue-300 underline underline-offset-4">
                administración de campañas
              </Link>{" "}
              y que lo haga nuestro equipo.
            </p>
          </div>
        </section>

        <ResultadosReales titulo="Una cuenta real de Google Ads que administramos" />

        <section id="opciones" className="relative bg-[#070b1f] py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-3xl font-extrabold sm:text-4xl">¿Cuánto cuesta y quién opera la cuenta?</h2>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead className="bg-white/5">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-bold"><span className="sr-only">Tema</span></th>
                    <th scope="col" className="px-4 py-3 font-bold">Plataforma INDEXA</th>
                    <th scope="col" className="px-4 py-3 font-bold">Administración por INDEXA</th>
                  </tr>
                </thead>
                <tbody>
                  {opciones.map((o) => (
                    <tr key={o.tema} className="border-t border-white/10">
                      <th scope="row" className="px-4 py-3 font-semibold text-white">{o.tema}</th>
                      <td className="px-4 py-3 text-white/75">{o.plataforma}</td>
                      <td className="px-4 py-3 text-white/75">{o.administracion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-10 text-lg font-bold">Antes de decidir, lee</h3>
            <ul className="mt-3 space-y-2">
              {guiasRelacionadas.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="text-blue-300 underline underline-offset-4 hover:text-white">{g.texto}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="tipos" className="relative bg-[#050816] py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-blue-400">Tipos de campaña</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">
                6 formatos de Google Ads
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tiposCampana.map((t) => (
                <div
                  key={t.titulo}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <div className="mb-4 text-3xl">{t.emoji}</div>
                  <h3 className="text-lg font-bold">{t.titulo}</h3>
                  <p className="mt-2 text-sm text-white/65">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative bg-[#070b1f] py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-blue-400">Preguntas frecuentes</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Lo que más nos preguntan sobre Google Ads
              </h2>
            </div>
            <div className="mt-12 space-y-4">
              {faq.map((q) => (
                <details
                  key={q.pregunta}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm open:bg-white/[0.07]"
                >
                  <summary className="flex cursor-pointer items-start justify-between gap-4 text-base font-bold text-white">
                    {q.pregunta}
                    <span className="ml-2 mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-white/20 text-sm transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">{q.respuesta}</p>
                </details>
              ))}
            </div>

            <div className="mt-14 rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-emerald-400/10 p-8 text-center backdrop-blur-sm sm:p-12">
              <h3 className="text-2xl font-extrabold sm:text-3xl">¿Empezamos con tu cuenta de Google Ads?</h3>
              <p className="mx-auto mt-3 max-w-xl text-white/70">
                Prueba la plataforma 14 días sin tarjeta. Sin contratos: pagas mes a mes.
              </p>
              <a
                href="/registro"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-blue-500/25 transition-all hover:-translate-y-0.5"
              >
                Probar 14 días gratis →
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
