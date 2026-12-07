import type { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import { BRAND_NAME, EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact'
import { PHOTOS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms for using the Source of Adventure website, requesting a booking and ordering from the shop.',
}

/**
 * Describes how booking on this site actually works. It deliberately sets no
 * cancellation, refund or liability rules: those are confirmed with each
 * customer on WhatsApp. Have the business (and ideally a lawyer) review it
 * before launch.
 */
export default function Terms() {
  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader
          eyebrow="Terms of use"
          title="The ground"
          highlight="rules"
          subtitle="How bookings and shop orders through this website work, and what we ask of everyone who uses it."
          image={PHOTOS.mountain}
          focus="center 40%"
        />

        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <article className="prose-sos card mx-auto max-w-3xl p-8 md:p-14">
              <p>
                By using this website you agree to these terms. They apply to the website run by {BRAND_NAME}. If you
                don’t agree, please don’t use the site.
              </p>

              <h2>Booking requests</h2>
              <ul>
                <li>
                  Sending a booking through this website <strong>reserves a spot while we confirm it</strong>. It is not a
                  confirmed booking until we confirm it with you on WhatsApp.
                </li>
                <li>
                  No payment is taken on this website. We agree the payment, and the arrangements for that trip, with
                  you on WhatsApp once your spot is confirmed.
                </li>
                <li>
                  Please give accurate details. We may cancel requests we can’t confirm, for example if we can’t reach
                  the phone number given.
                </li>
              </ul>

              <h2>Shop orders</h2>
              <ul>
                <li>
                  Placing an order in the shop sends it to us; it is <strong>confirmed once we agree it with you on
                  WhatsApp</strong>, including stock, delivery and payment.
                </li>
                <li>
                  Prices are in Kenyan shillings and are checked when the order is placed. Delivery costs are agreed on
                  WhatsApp and are not included in the total shown on the site.
                </li>
                <li>Product photos show the item as closely as we can; colours may look slightly different on screen.</li>
              </ul>

              <h2>Cancellations and changes</h2>
              <p>
                Cancellation, refund and change arrangements depend on the trip or item and are confirmed with you before you
                pay. If plans change, message us as early as you can.
              </p>

              <h2>Taking part safely</h2>
              <p>
                Outdoor activities carry natural risks. Tell us about any health condition or injury that might affect
                you, follow your guide’s instructions, and choose trips that match your fitness. The difficulty shown on
                each adventure is a guide; ask us if you’re unsure.
              </p>

              <h2>Prices and information</h2>
              <p>
                We keep dates, prices and spots up to date, but they can change. The details we confirm with you on
                WhatsApp are the ones that apply. Photos on this site illustrate the kind of trip and place, and may not
                show a specific trip.
              </p>

              <h2>Using the website</h2>
              <p>
                Please don’t misuse the site, for example by sending false bookings, spam or attempts to break it. The
                content, logo and design belong to {BRAND_NAME} or are used with permission.
              </p>

              <h2>Your information</h2>
              <p>
                See our <Link href="/privacy">Privacy Policy</Link> and <Link href="/cookies">Cookie Policy</Link>.
              </p>

              <h2>Contact us</h2>
              <p>
                Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
