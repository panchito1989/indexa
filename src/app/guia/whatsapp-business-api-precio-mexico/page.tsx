import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { costoMensualMXN, FUENTE_META, TARIFAS_WHATSAPP_MX } from "@/lib/tarifasWhatsapp";

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://indexaia.com";
const SITE_URL = rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`;
const PAGE_PATH = "/guia/whatsapp-business-api-precio-mexico";

export const metadata: Metadata = {
  title: { absolute: "Precio de WhatsApp Business API en México por mensaje" },
  description:
    "Meta cobra por mensaje: en México, $0.73 MXN marketing y $0.16 MXN utilidad. 1,000 mensajes de servicio gratis al mes. Tarifas desde octubre de 2026.",
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: "WhatsApp Business API Precio México 2026 — INDEXA",
    description:
      "Cuánto cuesta WhatsApp Business API en México y cómo activarla en tu PYME sin pagarle a un developer.",
    url: `${SITE_URL}${PAGE_PATH}`,
    type: "article",
    locale: "es_MX",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  other: {
    "geo.region": "MX",
    "geo.placename": "México",
    language: "es-MX",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "WhatsApp Business API Precio México 2026: Cuánto Cuesta y Cómo Activarla",
  description:
    "Cuánto cobra Meta por mensaje de WhatsApp Business API en México desde octubre de 2026, qué es gratis, ejemplos de gasto mensual y pasos para activarla.",
  author: { "@type": "Organization", name: "INDEXA", url: SITE_URL },
  publisher: {
    "@type": "Organization",
    name: "INDEXA",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
  },
  datePublished: "2026-04-15",
  dateModified: TARIFAS_WHATSAPP_MX.verificado,
  mainEntityOfPage: `${SITE_URL}${PAGE_PATH}`,
  inLanguage: "es-MX",
  about: {
    "@type": "Thing",
    name: "WhatsApp Business API",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "INDEXA", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Guías", item: `${SITE_URL}/guia` },
    { "@type": "ListItem", position: 3, name: "WhatsApp Business API Precio México" },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿WhatsApp Business API se cobra por mensaje o por conversación?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Por mensaje. Meta eliminó el cobro por conversación de 24 horas el 1 de julio de 2025. Hoy cobra cada mensaje entregado (no los enviados que no llegan), según su categoría y el país del número que lo recibe.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué cambió en los precios de WhatsApp el 1 de octubre de 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Tres cosas en México: el mensaje de marketing subió de $0.0305 a $0.0397 USD; los mensajes de servicio dejaron de ser ilimitados y gratis, y ahora sólo lo son los primeros 1,000 al mes por número; y los mensajes de utilidad enviados dentro de la ventana de 24 horas, que eran gratis, ahora se cobran.",
      },
    },
    {
      "@type": "Question",
      name: "¿Cuánto cuesta WhatsApp Business API en México en 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Meta cobra por mensaje entregado. Desde el 1 de octubre de 2026, en México cada mensaje de marketing cuesta $0.0397 USD ($0.7298 MXN) y cada mensaje de utilidad, autenticación o servicio cuesta $0.0085 USD ($0.1565 MXN). Los primeros 1,000 mensajes de servicio de cada mes son gratis por número de teléfono.",
      },
    },
    {
      "@type": "Question",
      name: "¿Es lo mismo WhatsApp Business y WhatsApp Business API?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "No. WhatsApp Business es la app gratuita para celular, con catálogo, etiquetas y respuestas rápidas, pensada para que contesten una o pocas personas. WhatsApp Business API no tiene app propia: se usa a través de un panel o sistema y permite varios agentes, integración con CRM, chatbots y envío de plantillas aprobadas. Meta cobra los mensajes de la API; los de la app no.",
      },
    },
    {
      "@type": "Question",
      name: "¿Necesito un developer para activar WhatsApp Business API?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Antes sí, ahora no. Plataformas como INDEXA, Twilio, 360dialog y Meta Cloud API permiten conectarla en menos de 30 minutos sin tocar código. INDEXA además entrena un chatbot con la información de tu negocio y conecta tu WhatsApp a tu sitio web, todo desde un panel visual.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo migrar mi número actual de WhatsApp a la API?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Sí. Si haces una migración completa, ese número deja de funcionar en la app. Meta también permite, con algunos proveedores, usar el mismo número en la app y en la API a la vez (lo llama coexistencia). Pregunta a tu proveedor cuál de las dos ofrece antes de mover tu número principal.",
      },
    },
    {
      "@type": "Question",
      name: "¿Hay un mínimo de mensajes para usar la API?",
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "Meta no exige un mínimo de mensajes. Algunos proveedores cobran además una mensualidad o un cargo por mensaje. Si recibes pocos mensajes al día y contesta una sola persona, la app gratuita de WhatsApp Business suele ser suficiente. La API tiene sentido cuando necesitas automatización, varios agentes o conectar el chat con otros sistemas.",
      },
    },
  ],
};

interface ProviderRow {
  proveedor: string;
  costoFijo: string;
  porMensaje: string;
  conviene: string;
  considera: string;
}

const PROVIDERS: ProviderRow[] = [
  {
    proveedor: "Meta Cloud API directo",
    costoFijo: "Sin mensualidad de Meta",
    porMensaje: "Tarifa de Meta",
    conviene: "Tienes quien programe la integración",
    considera: "No incluye panel de atención ni chatbot listos para usar",
  },
  {
    proveedor: "INDEXA",
    costoFijo: "$699 MXN/mes (plan único)",
    porMensaje: "Tarifa de Meta, sin recargo",
    conviene: "Quieres chatbot, sitio web y panel en español en un solo plan",
    considera: "Requiere el plan; no se vende la API suelta",
  },
  {
    proveedor: "Otros proveedores (Twilio, 360dialog, Gupshup…)",
    costoFijo: "Varía: mensualidad, cargo por número o ninguno",
    porMensaje: "Tarifa de Meta, a veces más un recargo propio",
    conviene: "Ya usas su plataforma o necesitas integraciones a medida",
    considera: "Pide por escrito mensualidad, recargo por mensaje y moneda de cobro",
  },
];

interface MessageRate {
  tipo: string;
  descripcion: string;
  precio: string;
  ejemplo: string;
}

const precio = ({ usd, mxn }: { usd: number; mxn: number }) => `$${usd} USD ($${mxn} MXN)`;

const MESSAGE_RATES: MessageRate[] = [
  {
    tipo: "Marketing",
    descripcion: "Ofertas, promociones y lanzamientos. Requiere plantilla aprobada.",
    precio: precio(TARIFAS_WHATSAPP_MX.marketing),
    ejemplo: "Anuncio de una promoción a tu base de clientes.",
  },
  {
    tipo: "Utilidad",
    descripcion: "Avisos sobre algo que el cliente ya pidió. Requiere plantilla aprobada.",
    precio: precio(TARIFAS_WHATSAPP_MX.utilidad),
    ejemplo: "Recordatorio de cita, pedido confirmado, orden lista.",
  },
  {
    tipo: "Autenticación",
    descripcion: "Códigos de verificación de un solo uso.",
    precio: precio(TARIFAS_WHATSAPP_MX.autenticacion),
    ejemplo: "Código de 6 dígitos para entrar a tu app.",
  },
  {
    tipo: "Servicio",
    descripcion: "Respuestas libres dentro de las 24 h posteriores al último mensaje del cliente.",
    precio: `Gratis los primeros 1,000 al mes; después ${precio(TARIFAS_WHATSAPP_MX.servicio)}`,
    ejemplo: "Contestar una duda sobre precios u horarios.",
  },
];

const ESCENARIOS = [
  { negocio: "Taller mecánico", servicio: 200, utilidad: 50, marketing: 0 },
  { negocio: "Consultorio dental", servicio: 300, utilidad: 400, marketing: 0 },
  { negocio: "Restaurante", servicio: 500, utilidad: 230, marketing: 200 },
  { negocio: "Tienda con mucho chat", servicio: 5000, utilidad: 500, marketing: 1000 },
];

export default function GuiaWhatsAppBusinessAPIPrecio() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

        <section className="relative overflow-hidden bg-[#050816] pt-32 pb-20">
          <div className="absolute top-1/3 left-1/3 h-[450px] w-[450px] rounded-full bg-emerald-500/15 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-indexa-orange/10 blur-[120px]" />

          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
            <nav className="mb-6 text-sm text-white/40" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white/70">INDEXA</Link>
              {" / "}
              <Link href="/guia" className="hover:text-white/70">Guías</Link>
              {" / "}
              <span className="text-white/60">WhatsApp Business API · Precio México</span>
            </nav>
            <span className="inline-block rounded-full bg-emerald-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
              Tarifas vigentes desde octubre de 2026
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              WhatsApp Business API{" "}
              <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                Precio en México 2026
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
              Cuánto cobra Meta por cada mensaje, qué sigue siendo gratis y cuánto gastaría al mes un negocio como el tuyo.
            </p>
            <p className="mt-4 text-xs text-white/40">
              Última revisión: 27 de diciembre de 2026
            </p>
          </div>
        </section>

        <article className="prose prose-lg prose-gray mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2>¿Cuánto cuesta WhatsApp Business API en México?</h2>
          <p>
            <strong>
              Meta cobra por mensaje entregado: $0.73 MXN por mensaje de marketing y $0.16 MXN por mensaje de utilidad,
              autenticación o servicio.
            </strong>{" "}
            Los primeros 1,000 mensajes de servicio de cada mes son gratis por número de teléfono. A eso se suma lo que
            cobre tu proveedor, si usas uno. Son las tarifas para México desde el 1 de octubre de 2026.
          </p>

          <h2>¿Se cobra por mensaje o por conversación?</h2>
          <p>
            Por mensaje. Meta dejó de cobrar por conversación de 24 horas el 1 de julio de 2025. Si una página o un
            proveedor todavía te cotiza &quot;por conversación&quot;, está usando el modelo anterior.
          </p>

          <h2>Tarifas por mensaje en México</h2>
        </article>

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left font-bold text-indexa-gray-dark">Tipo</th>
                  <th className="px-4 py-3 text-left font-bold text-indexa-gray-dark">Cuándo se usa</th>
                  <th className="px-4 py-3 text-left font-bold text-emerald-600">Precio por mensaje</th>
                  <th className="px-4 py-3 text-left font-bold text-indexa-gray-dark">Ejemplo</th>
                </tr>
              </thead>
              <tbody>
                {MESSAGE_RATES.map((row) => (
                  <tr key={row.tipo} className="border-b border-gray-100">
                    <td className="px-4 py-3 font-bold text-indexa-gray-dark">{row.tipo}</td>
                    <td className="px-4 py-3 text-gray-700">{row.descripcion}</td>
                    <td className="px-4 py-3 font-mono text-sm font-semibold text-emerald-700">{row.precio}</td>
                    <td className="px-4 py-3 text-gray-600">{row.ejemplo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Tarifas para números de México vigentes desde el 1 de octubre de 2026. Los importes en pesos aplican a cuentas
            facturadas en MXN. Meta puede cambiarlas cada trimestre; consulta la{" "}
            <a href={FUENTE_META} target="_blank" rel="noopener noreferrer" className="text-indexa-orange hover:underline">
              tarifa oficial de Meta
            </a>{" "}
            antes de presupuestar.
          </p>
        </div>

        <article className="prose prose-lg prose-gray mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2>¿Qué cambió el 1 de octubre de 2026?</h2>
          <ul>
            <li><strong>Marketing subió</strong> de $0.0305 a $0.0397 USD por mensaje en México.</li>
            <li><strong>Los mensajes de servicio ya no son gratis sin límite.</strong> Hay 1,000 gratis al mes por número y no se acumulan.</li>
            <li><strong>Los mensajes de utilidad dentro de la ventana de 24 horas ahora se cobran.</strong> Antes eran gratis.</li>
          </ul>

          <h2>¿Qué mensajes siguen siendo gratis?</h2>
          <ul>
            <li>Los primeros 1,000 mensajes de servicio del mes en cada número.</li>
            <li>
              Los que envías a quien te escribió desde un anuncio de clic a WhatsApp, mientras siga abierta esa ventana
              gratuita: hasta 7 días según la documentación de Meta.
            </li>
          </ul>

          <h2>¿Cuánto gastaría al mes un negocio como el tuyo?</h2>
          <p>
            Son ejemplos calculados con las tarifas de arriba, no cuentas de clientes. Sólo incluyen lo que cobra Meta;
            súmale la mensualidad de tu proveedor.
          </p>
          <table>
            <thead>
              <tr>
                <th>Negocio</th>
                <th>Servicio</th>
                <th>Utilidad</th>
                <th>Marketing</th>
                <th>Costo de Meta al mes</th>
              </tr>
            </thead>
            <tbody>
              {ESCENARIOS.map((e) => (
                <tr key={e.negocio}>
                  <td>{e.negocio}</td>
                  <td>{e.servicio.toLocaleString("en-US")}</td>
                  <td>{e.utilidad.toLocaleString("en-US")}</td>
                  <td>{e.marketing.toLocaleString("en-US")}</td>
                  <td><strong>${costoMensualMXN(e).toLocaleString("en-US")} MXN</strong></td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>¿Me conviene la API directa o un proveedor?</h2>
          <p>
            La tarifa de Meta es la misma. Lo que cambia es la mensualidad, el recargo por mensaje y cuánto tienes que
            construir tú.
          </p>
        </article>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-gray-200 bg-gray-50">
                  <th className="px-3 py-3 text-left font-bold text-indexa-gray-dark">Proveedor</th>
                  <th className="px-3 py-3 text-left font-bold text-indexa-gray-dark">Costo fijo</th>
                  <th className="px-3 py-3 text-left font-bold text-indexa-gray-dark">Por mensaje</th>
                  <th className="px-3 py-3 text-left font-bold text-indexa-gray-dark">Conviene si…</th>
                  <th className="px-3 py-3 text-left font-bold text-indexa-gray-dark">Considera</th>
                </tr>
              </thead>
              <tbody>
                {PROVIDERS.map((row) => (
                  <tr key={row.proveedor} className={`border-b border-gray-100 ${row.proveedor === "INDEXA" ? "bg-indexa-orange/5" : ""}`}>
                    <td className="px-3 py-3 font-bold text-indexa-gray-dark">{row.proveedor}</td>
                    <td className="px-3 py-3 text-gray-700">{row.costoFijo}</td>
                    <td className="px-3 py-3 text-gray-700">{row.porMensaje}</td>
                    <td className="px-3 py-3 text-gray-600">{row.conviene}</td>
                    <td className="px-3 py-3 text-gray-600">{row.considera}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <article className="prose prose-lg prose-gray mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h2>Cómo activar WhatsApp Business API paso a paso (sin developer)</h2>

          <h3>Paso 1 — Decide tu número</h3>
          <p>
            Recomendamos un número distinto al personal. Compra una tarjeta SIM nueva o usa un número virtual (Twilio, Telnyx). El número debe poder recibir SMS o llamadas para verificación.
          </p>

          <h3>Paso 2 — Verifica tu negocio en Meta Business Manager</h3>
          <p>
            Necesitas tener un Business Manager activo en{" "}
            <a href="https://business.facebook.com" target="_blank" rel="noopener noreferrer" className="text-indexa-orange hover:underline">
              business.facebook.com
            </a>{" "}
            con tus documentos legales (RFC, comprobante de domicilio). Esta verificación tarda 1-7 días hábiles.
          </p>

          <h3>Paso 3 — Conecta con tu proveedor</h3>
          <p>
            Si vas con INDEXA, todo se hace desde un panel: pegas tu número, autorizas con Meta, y en 30 minutos tu chatbot está vivo.
            Si vas con Meta Cloud API directo, necesitarás un developer para conectar el webhook a tu servidor (~3 días de trabajo).
          </p>

          <h3>Paso 4 — Aprueba tus plantillas</h3>
          <p>
            Para mensajes de marketing y utilidad, Meta debe aprobar plantillas pre-escritas. Tarda 24-48 horas y no aceptan textos comerciales agresivos. INDEXA te las redacta y aprueba por ti.
          </p>

          <h3>Paso 5 — Conecta a tu sitio web y empieza a vender</h3>
          <p>
            Pones el botón de WhatsApp en cada sección de tu web, agendas las primeras conversaciones desde tráfico orgánico y tu chatbot las contesta. Los primeros 1,000 mensajes de servicio del mes no se cobran.
          </p>

          <h2>Errores caros que las PYMES mexicanas cometen</h2>

          <h3>❌ Pagarle a una agencia $5,000 MXN/mes solo por &quot;manejar el WhatsApp&quot;</h3>
          <p>
            Hay agencias que cobran fijo por hacer setup que la plataforma de INDEXA hace automático. Pide que separen lo que cobra Meta de lo que cobra la agencia.
          </p>

          <h3>❌ Usar WhatsApp Business app + 5 celulares para 5 vendedores</h3>
          <p>
            Esto pierde conversaciones, no tiene métricas y no escala. Una API con un solo número y 5 agentes en panel cuesta menos que comprar 5 celulares y se ve más profesional.
          </p>

          <h3>❌ Mandar publicidad sin plantilla aprobada</h3>
          <p>
            Meta banea cuentas que envían marketing &quot;a la libre&quot;. Si te bloquean el número, perderás todo el historial. Siempre usa plantillas aprobadas.
          </p>

          <h3>❌ No medir ROI</h3>
          <p>
            Sin tracking, no sabes si la API se paga sola. Las{" "}
            <Link href="/servicios/analiticas-tiempo-real" className="font-semibold text-indexa-orange">
              analíticas en tiempo real
            </Link>{" "}
            te dicen cuántos clicks de WhatsApp se convirtieron en venta.
          </p>

          <h2>Preguntas frecuentes</h2>
          {faqJsonLd.mainEntity.map((q) => (
            <details key={q.name} className="mb-3 rounded-xl border border-gray-200 bg-white p-5">
              <summary className="cursor-pointer font-semibold text-indexa-gray-dark">{q.name}</summary>
              <p className="mt-3 text-base leading-relaxed text-gray-600">{q.acceptedAnswer.text}</p>
            </details>
          ))}
        </article>

        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-500 to-cyan-600 py-20">
          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Activa WhatsApp Business API hoy con cero código
            </h2>
            <p className="mt-4 text-lg text-white/85">
              INDEXA conecta tu número, entrena un chatbot con la información de tu negocio y lo deja respondiendo 24/7 — todo en menos de 30 minutos.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/registro"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-bold text-emerald-600 shadow-xl transition-all hover:-translate-y-0.5"
              >
                Probar 14 días gratis
              </Link>
              <Link
                href="/servicios/chatbot-inteligente"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-white/10"
              >
                Ver cómo funciona el chatbot
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
