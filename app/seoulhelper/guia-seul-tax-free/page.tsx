import type { Metadata } from 'next';
import Link from 'next/link';
import curatedData from '@/data/seoulhelper_curated.json';

export const metadata: Metadata = {
  title: 'Guía de Seúl 2026: Tax Free (Devolución de Impuestos), Barrios y Hoteles 5 Estrellas | SeoulHelper',
  description:
    'Guía completa en español para viajar a Seúl en 2026: devolución instantánea de IVA (Tax Free desde ₩15,000 en Olive Young), mejores barrios, y hoteles 5 estrellas con desayuno gratis y $100 de crédito.',
  alternates: {
    canonical: 'https://personalcolorhelper.com/seoulhelper/guia-seul-tax-free',
  },
  openGraph: {
    title: 'Guía de Seúl 2026: Tax Free en Corea, Olive Young y Hoteles VIP',
    description:
      'Ahorra 6%–8% con Tax Free instantáneo en Seúl y descubre los 5 mejores hoteles de lujo con beneficios VIP sin comisiones.',
    url: 'https://personalcolorhelper.com/seoulhelper/guia-seul-tax-free',
    type: 'article',
    locale: 'es_ES',
  },
};

const FORA_VIP_INTAKE_URL = 'https://secure.foratravel.com/intake/VXwROA88te';

const FAQ_ES = [
  {
    q: '¿Cuál es el gasto mínimo para Tax Free en Corea del Sur en 2026?',
    a: 'El mínimo por recibo es de ₩15,000 KRW (aprox. $11 USD) en tiendas participantes como Olive Young, Musinsa, Myeongdong y grandes almacenes. Debes presentar tu pasaporte físico al pagar.',
  },
  {
    q: '¿Cómo funciona la devolución instantánea en Olive Young?',
    a: 'Muestra tu pasaporte físico en caja antes de pagar y el IVA (6%–8% neto) se descuenta al instante hasta ₩1,000,000 por compra (límite ₩5,000,000 por viaje), sin hacer filas en el aeropuerto.',
  },
  {
    q: '¿Tiene algún costo extra reservar hoteles 5 estrellas en Seúl con beneficios VIP?',
    a: 'No. La tarifa de asesoría es $0. Pagas exactamente la misma tarifa oficial del hotel y recibes desayuno diario gratis para 2 personas, crédito de $100 USD y upgrade prioritario.',
  },
];

export default function GuiaSeulTaxFreeEsPage() {
  const hotels = curatedData.foraHotels;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ES.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1A1A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="border-b border-[#E8DFD1] bg-[#FAF7F2]/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/seoulhelper" className="text-sm font-bold tracking-tight text-[#1A1A1A]">
            &larr; SEOULHELPER
          </Link>
          <Link
            href="/seoulhelper"
            className="rounded-full bg-[#B83B2A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#992E20]"
          >
            Calculadora Tax Free Gratis &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B83B2A]">
          GUÍA EN ESPAÑOL · VIAJAR A SEÚL 2026
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1A1A1A] md:text-5xl md:leading-[1.14]">
          Guía de Seúl 2026: Cómo Usar el Tax Free en Olive Young y Reservar Hoteles 5 Estrellas VIP
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#4A4640] md:text-base">
          Todo lo que necesitas saber en español para tu viaje a Corea del Sur: cómo recuperar 6%–8% de IVA al instante en tus compras de K-Beauty, qué barrios elegir y cómo conseguir desayuno gratis y $100 de crédito en los mejores hoteles de Seúl.
        </p>

        {/* Tax Free Steps */}
        <section className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              step: 'PASO 01',
              title: 'Compra desde ₩15,000 con Pasaporte Físico',
              desc: 'Lleva siempre tu pasaporte original (no aceptan foto) al comprar en Olive Young, Myeongdong o Seongsu.',
            },
            {
              step: 'PASO 02',
              title: 'Descuento Instantáneo en Caja',
              desc: 'En tiendas con devolución inmediata, te descuentan el impuesto en el momento (hasta ₩1,000,000 por recibo).',
            },
            {
              step: 'PASO 03',
              title: 'Quioscos en el Aeropuerto de Incheon',
              desc: 'Si recibiste boletas en papel, escanéalas en los quioscos automáticos antes de facturar tu equipaje y cobra tras seguridad.',
            },
          ].map((s) => (
            <div key={s.step} className="rounded-2xl border border-[#E6DDD0] bg-white p-6">
              <p className="text-[11px] font-bold tracking-widest text-[#1F5C4E]">{s.step}</p>
              <h2 className="mt-2 text-base font-bold text-[#1A1A1A]">{s.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4A4640]">{s.desc}</p>
            </div>
          ))}
        </section>

        {/* Top 5 Hotels ES */}
        <section className="mt-12 rounded-2xl border border-[#E6DDD0] bg-white p-6 md:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B83B2A]">
                HOTELES 5 ESTRELLAS EN SEÚL · $0 COMISIÓN DE ASESORÍA
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#1A1A1A]">
                5 Hoteles de Lujo con Desayuno Gratis y $100 de Crédito
              </h2>
            </div>
            <a
              href={FORA_VIP_INTAKE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-[#1A1A1A] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#B83B2A]"
            >
              Solicitar Tarifa VIP ($0 Extra) &rarr;
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {hotels.map((h) => (
              <div key={h.id} className="rounded-xl border border-[#EFE8DC] bg-[#FCF9F4] p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#1A1A1A]">{h.nameEs}</h3>
                  <span className="rounded-full bg-[#FDF1EE] px-2 py-0.5 text-[10px] font-bold text-[#9A2F20]">
                    {h.program}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#6B6359]">{h.areaEs}</p>
                <p className="mt-2 text-xs text-[#3A3631]">{h.perksEs.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Free Tools Hub */}
        <section className="mt-10 rounded-2xl bg-[#1A1A1A] p-6 text-white md:p-8">
          <h2 className="text-xl font-bold">Herramientas 100% Gratis para Tu Viaje a Corea</h2>
          <p className="mt-2 text-xs text-neutral-300">
            Sin registros ni suscripciones ocultas: calcula tu devolución de impuestos, compara precios de K-Beauty y practica coreano real antes de volar.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/seoulhelper" className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#1A1A1A]">
              Calculadora Tax Free &rarr;
            </Link>
            <Link href="/loopshadow" className="rounded-full border border-neutral-600 px-5 py-2.5 text-xs font-semibold text-white">
              Coreano Gratis + Gramática &rarr;
            </Link>
            <Link href="/beautyhelper" className="rounded-full border border-neutral-600 px-5 py-2.5 text-xs font-semibold text-white">
              Comparador K-Beauty &rarr;
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12 rounded-2xl border border-[#E6DDD0] bg-white p-6 md:p-8">
          <h2 className="text-2xl font-bold text-[#1A1A1A]">Preguntas Frecuentes</h2>
          <div className="mt-5 space-y-4">
            {FAQ_ES.map((item) => (
              <div key={item.q} className="border-b border-[#EFE8DC] pb-4 last:border-b-0 last:pb-0">
                <h3 className="text-sm font-bold text-[#1A1A1A]">{item.q}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A4640]">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
