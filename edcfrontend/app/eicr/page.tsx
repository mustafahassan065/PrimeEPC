import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import ServiceSchema from '@/components/seo/ServiceSchema'
import { BUSINESS } from '@/lib/business'

export const metadata: Metadata = {
  title: { absolute: 'EICR Bolton & Manchester from £110 | Landlord Electrical Report' },
  description: 'Electrical Installation Condition Reports for landlords, sellers and businesses in Bolton and Greater Manchester. From £110. Book with your EPC and save.',
  alternates: { canonical: '/eicr' },
  openGraph: { url: '/eicr' },
}

const faqs = [
  { q: 'How much does an EICR cost in Bolton?', a: 'Our landlord EICR starts from £110 for a 1-3 bedroom property. Larger properties are priced by the number of circuits — contact us for a quote.' },
  { q: 'How often do landlords need an EICR?', a: 'Private landlords in England must have electrical installations inspected at least every five years, give tenants a copy within 28 days, and provide a copy to the council within 7 days if requested.' },
  { q: 'What do the codes C1, C2, C3 and FI mean?', a: 'C1 means danger present — immediate action required. C2 means potentially dangerous. FI means further investigation needed. C3 is an improvement recommendation only. Any C1, C2 or FI makes the report Unsatisfactory, and remedial work must be completed within 28 days.' },
  { q: 'How long does an EICR take?', a: 'Usually 2-4 hours for a standard house or flat. The power will need to be off for part of the inspection.' },
  { q: 'Can I get my EPC and EICR on the same day?', a: 'Yes. We can carry out both in one visit, saving you arranging access twice. See our landlord package for combined pricing.' },
]

export default function EicrPage() {
  return (
    <div className="min-h-screen">
      <ServiceSchema
        name="Electrical Installation Condition Report (EICR)"
        path="/eicr"
        serviceType="Electrical inspection and testing"
        price={BUSINESS.prices.eicrFrom}
        areas={['Bolton','Manchester','Salford','Bury','Wigan','Leigh','Chorley','Oldham','Rochdale','Stockport']}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#016837] to-[#014d28] text-white py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'EICR', path: '/eicr' }]} />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5 leading-tight">
            EICR Electrical Safety Reports in Bolton &amp; Greater Manchester
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-6 max-w-2xl">
            An EICR checks that the wiring, consumer unit, sockets and circuits in your property are safe.
            We carry out EICRs for landlords, sellers and businesses across Bolton and Greater Manchester
            from <strong>£110</strong> — and can do your EPC in the same visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/booking?service=eicr" className="bg-[#80C531] hover:bg-[#70B52B] text-white font-bold py-4 px-8 rounded-xl text-center transition-all">Book an EICR — from £110</Link>
            <a href={`tel:${BUSINESS.phoneIntl}`} className="border-2 border-white/40 hover:border-white text-white font-bold py-4 px-8 rounded-xl text-center transition-all">📞 {BUSINESS.phoneDisplay}</a>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-gray-50 py-6 border-b border-gray-200">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex flex-wrap justify-center gap-8 text-center">
            {[
              { val: 'from £110', label: 'Fixed Fee' },
              { val: '24-48h', label: 'Certificate' },
              { val: '100%', label: 'Accredited' },
              { val: '1 Visit', label: 'EPC + EICR' },
            ].map((s, i) => (
              <div key={i}>
                <p className="text-2xl font-bold text-[#016837]">{s.val}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 container mx-auto px-4 max-w-3xl space-y-8 text-[#282828]">
        <div>
          <h2 className="text-3xl font-bold mb-4">Statutory Electrical Safety Standards for Private Landlords</h2>
          <p className="text-gray-600 leading-relaxed">Under the Electrical Safety Standards in the Private Rented Sector (England) Regulations 2020, private landlords must have all electrical installations inspected and tested by a qualified person at intervals of no more than five years. A copy of the Electrical Installation Condition Report (EICR) must be supplied to existing tenants within 28 days of testing and provided to the local housing authority within 7 days upon formal request. Failure to comply can result in local council financial penalties of up to £30,000.</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">Understanding Electrical Observation Codes</h2>
          <p className="text-gray-600 leading-relaxed mb-4">During testing, our qualified electricians test consumer units, earthing, bonding, and fixed wiring circuits, recording any safety defects under standard classification codes:</p>
          <div className="space-y-3">
            {[
              { code: 'Code C1 — Danger Present', desc: 'Immediate risk of injury or electric shock. Requires urgent make-safe action.' },
              { code: 'Code C2 — Potentially Dangerous', desc: 'Critical safety issue requiring urgent remedial attention.' },
              { code: 'Code FI — Further Investigation', desc: 'Unverified safety hazard requiring further diagnostic tracing.' },
              { code: 'Code C3 — Improvement Recommended', desc: 'Non-compliance with modern 18th Edition wiring standards that does not present immediate danger.' },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <p className="font-bold text-[#016837] mb-1">{item.code}</p>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 leading-relaxed mt-4">If an EICR records any C1, C2, or FI observation, the overall outcome is declared Unsatisfactory. The landlord is legally required to complete necessary remedial repairs via a certified electrician within 28 days.</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">EICR prices in Bolton &amp; Manchester</h2>
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#016837] text-white">
                <tr><th className="text-left p-4">Property</th><th className="text-left p-4">Price</th></tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[['1-2 bedroom flat or house','£110'],['3-4 bedroom house','£140'],['5+ bedroom house','£180'],['Commercial / HMO','Contact us']].map(([prop,price],i) => (
                  <tr key={i} className="hover:bg-gray-50"><td className="p-4 text-gray-700">{prop}</td><td className="p-4 font-bold text-[#016837]">{price}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Prices include VAT. No travel charge across Bolton and Greater Manchester.</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">EICR for Bolton landlords</h2>
          <p className="text-gray-600 leading-relaxed">Many of the properties we inspect in Bolton — particularly the Victorian and Edwardian terraces in areas like Halliwell, Daubhill and Great Lever — still have older wiring or consumer units without RCD protection. C2 codes are common in these properties. If your report comes back Unsatisfactory, you have 28 days to complete the remedial work and obtain a new certificate.</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">EPC and EICR in one visit</h2>
          <p className="text-gray-600 leading-relaxed">Landlords need both certificates. Book them together and we cover access once, produce both certificates and send one invoice. <Link href="/landlord-certificates" className="text-[#016837] underline">See our landlord package</Link>.</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">Areas we cover</h2>
          <p className="text-gray-600 leading-relaxed">
            <Link href="/locations/bolton" className="text-[#016837] underline">Bolton</Link>,{' '}
            <Link href="/locations/manchester" className="text-[#016837] underline">Manchester</Link>,{' '}
            <Link href="/locations/salford" className="text-[#016837] underline">Salford</Link>,{' '}
            <Link href="/locations/oldham" className="text-[#016837] underline">Oldham</Link>,{' '}
            <Link href="/locations/stockport" className="text-[#016837] underline">Stockport</Link> and more.{' '}
            <Link href="/areas-we-serve" className="text-[#016837] underline">See all areas →</Link>
          </p>
        </div>
      </section>

      {/* FAQs — homepage style */}
      <section className="py-16 bg-[#f8fffe]" id="faqs">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#282828] mb-8 text-center">EICR Questions Answered</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white rounded-2xl border border-[#80C531]/20 shadow-sm open:shadow-md group">
                <summary className="cursor-pointer px-6 py-5 font-semibold text-lg text-[#282828] flex justify-between items-center list-none">
                  {f.q}
                  <span className="ml-4 text-[#016837] group-open:rotate-180 transition-transform duration-200 flex-shrink-0">▼</span>
                </summary>
                <p className="px-6 pb-5 text-[#282828]/80 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#016837] text-white py-14">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl font-bold mb-4">Book Your EICR Today</h2>
          <p className="text-white/80 mb-8">From £110 · Accredited inspector · Certificate within 24-48 hours</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking?service=eicr" className="bg-[#80C531] hover:bg-[#70B52B] text-white font-bold px-8 py-4 rounded-lg transition-all">Book Online — from £110</Link>
            <a href={`tel:${BUSINESS.phoneIntl}`} className="border-2 border-white text-white hover:bg-white hover:text-[#016837] font-bold px-8 py-4 rounded-lg transition-all">📞 {BUSINESS.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </div>
  )
}
