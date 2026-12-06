import type { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import { BRAND_NAME, EMAIL } from '@/lib/contact'
import { PHOTOS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'The cookies and on-device storage this website uses. No advertising or tracking cookies.',
}

/**
 * Lists exactly what the site stores (checked against the code): the admin
 * sign-in cookie and two localStorage entries. Update it if analytics or other
 * third-party scripts are ever added.
 */
export default function Cookies() {
  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader
          eyebrow="Cookie policy"
          title="No trackers,"
          highlight="just the essentials"
          subtitle="What this website stores in your browser, and why."
          image={PHOTOS.camping}
          focus="center 60%"
        />

        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <article className="prose-sos card mx-auto max-w-3xl p-8 md:p-14">
              <p>
                Cookies and similar storage are small pieces of information a website keeps in your browser. {BRAND_NAME}
                {' '}keeps this to a minimum: we use <strong>no advertising, analytics or tracking cookies</strong>, and
                we don’t share browsing data with ad networks.
              </p>

              <h2>What we store</h2>
              <div className="not-prose -mx-2 overflow-x-auto">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 font-display text-sm tracking-[0.02em] text-stone-500">
                      <th scope="col" className="px-2 py-3 font-medium">Name</th>
                      <th scope="col" className="px-2 py-3 font-medium">Type</th>
                      <th scope="col" className="px-2 py-3 font-medium">Why</th>
                      <th scope="col" className="px-2 py-3 font-medium">How long</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-stone-600">
                    <tr>
                      <th scope="row" className="px-2 py-3 font-mono text-xs font-semibold text-stone-900">soa-contact-details</th>
                      <td className="px-2 py-3">Local storage</td>
                      <td className="px-2 py-3">Only if you accept: remembers the name and phone number you typed in a booking, so you don’t retype them.</td>
                      <td className="px-2 py-3">Until you clear it</td>
                    </tr>
                    <tr>
                      <th scope="row" className="px-2 py-3 font-mono text-xs font-semibold text-stone-900">soa-cart</th>
                      <td className="px-2 py-3">Local storage (essential)</td>
                      <td className="px-2 py-3">Keeps the items in your shop cart until you place the order.</td>
                      <td className="px-2 py-3">Until you order or clear it</td>
                    </tr>
                    <tr>
                      <th scope="row" className="px-2 py-3 font-mono text-xs font-semibold text-stone-900">soa-cookie-consent</th>
                      <td className="px-2 py-3">Local storage</td>
                      <td className="px-2 py-3">Remembers whether you accepted or rejected cookies, so we don’t ask again.</td>
                      <td className="px-2 py-3">Until you clear it</td>
                    </tr>
                    <tr>
                      <th scope="row" className="px-2 py-3 font-mono text-xs font-semibold text-stone-900">soa_admin</th>
                      <td className="px-2 py-3">Cookie (essential)</td>
                      <td className="px-2 py-3">Keeps our staff signed in to the admin area. Visitors never receive it.</td>
                      <td className="px-2 py-3">Until sign-out or the session ends</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>Third parties</h2>
              <p>
                Photos and fonts are served from our own website. When you tap a WhatsApp button you leave this site,
                and WhatsApp’s own cookie and privacy policies apply there.
              </p>

              <h2>Your choices</h2>
              <p>
                When you first visit, we ask whether you accept or reject cookies. If you reject, we don’t remember your
                booking details and delete any we saved; everything else, including your cart, works the same. You can change your choice
                any time with <strong>Cookie settings</strong> at the bottom of every page, or clear site data in your
                browser settings.
              </p>

              <h2>More information</h2>
              <p>
                See our <Link href="/privacy">Privacy Policy</Link> for how we use the details you share with us, or email{' '}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with any questions.
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
