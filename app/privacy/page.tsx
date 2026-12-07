import type { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import { BRAND_NAME, EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact'
import { PHOTOS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What information Source of Adventure collects through this website and how it is used.',
}

/**
 * Describes only what this website actually collects (booking, contact and
 * newsletter forms, plus the details remembered on the visitor's device).
 * Have the business review it before launch.
 */
export default function Privacy() {
  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader
          eyebrow="Privacy policy"
          title="Your details,"
          highlight="handled with care"
          subtitle="What we collect through this website, why we collect it, and how to reach us about it."
          image={PHOTOS.forest}
          focus="center 50%"
        />

        <section className="section bg-[var(--paper)]">
          <div className="shell">
            <article className="prose-sos card mx-auto max-w-3xl p-8 md:p-14">
              <p>
                This policy explains how {BRAND_NAME} uses the information you share with us through this website. We
                only ask for what we need to arrange your adventure or answer your message.
              </p>

              <h2>What we collect</h2>
              <ul>
                <li>
                  <strong>Bookings:</strong> your name, phone number, the number of people in your group and, if you add
                  them, your email address and a note, so we can hold your spot and confirm it with you.
                </li>
                <li>
                  <strong>Shop orders:</strong> your name, phone number, delivery location, the items you ordered and,
                  if you add them, your email address and a note, so we can confirm, deliver and take payment for
                  your order.
                </li>
                <li>
                  <strong>Contact form:</strong> your name, phone number, optional email address, the topic you choose
                  and your message.
                </li>
                <li>
                  <strong>Quote and activity enquiries:</strong> your name, phone number and email address, your
                  company, school or group, the number of people, a preferred date and location if you give them, and
                  your message, so we can prepare a plan and a quote.
                </li>
                <li>
                  <strong>Newsletter:</strong> your email address, if you choose to subscribe.
                </li>
              </ul>

              <h2>How we use it</h2>
              <p>
                We use your details to confirm bookings and orders, arrange payment and delivery once your spot is confirmed, reply to your
                questions and, if you subscribed, send news about upcoming adventures. We do not sell your information.
              </p>

              <h2>WhatsApp</h2>
              <p>
                When you book or tap a WhatsApp button, a message opens in WhatsApp for you to send. Anything you send
                there is also covered by WhatsApp’s own terms and privacy policy.
              </p>

              <h2>Details saved on your device</h2>
              <p>
                If you accept cookies, your browser remembers the name and phone number you entered in a
                booking. This stays on your device and you can clear it at any time through your browser settings. See our <Link href="/cookies">Cookie Policy</Link> for the full list.
              </p>

              <h2>Your choices</h2>
              <p>
                You can ask us to see, correct or delete the details we hold about you, or to stop sending newsletters,
                by contacting us using the details below.
              </p>

              <h2>Contact us</h2>
              <p>
                Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, call <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>{' '}
                or use our <Link href="/contact">contact page</Link>.
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
