import type { Metadata } from 'next'
import { ArrowUpRight, Clock, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react'
import Navigation from '@/components/ui/Navigation'
import PageHeader from '@/components/ui/PageHeader'
import Footer from '@/components/ui/Footer'
import ContactForm from '@/components/contact/ContactForm'
import WhatsAppIcon from '@/components/ui/WhatsAppIcon'
import FaqList from '@/components/faq/FaqList'
import SectionHeading from '@/components/ui/SectionHeading'
import { api, content } from '@/lib/api'
import { getSite, pageHeader, PHOTOS, telHref, waLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Questions, group bookings or a private adventure? Call, email or WhatsApp Source of Adventure in Nairobi.',
}

export const dynamic = 'force-dynamic'

export default async function Contact() {
  const [site, faqs] = await Promise.all([getSite(), content(() => api.faqs())])
  const header = pageHeader(site, 'contact', {
    eyebrow: 'Contact',
    title: 'Let’s plan your',
    highlight: 'trip',
    subtitle: 'Questions, group bookings or a private adventure? We usually reply within the hour on WhatsApp.',
    imageUrl: PHOTOS.desert,
  })
  const channels = [
    site.contactPhone && { icon: Phone, label: 'Call us', value: site.contactPhone, href: telHref(site.contactPhone), note: site.settings.hours ?? '' },
    site.contactEmail && { icon: Mail, label: 'Email', value: site.contactEmail, href: `mailto:${site.contactEmail}`, note: 'For bookings, partnerships and private trips' },
    site.location && { icon: MapPin, label: 'Based in', value: site.location, href: undefined, note: 'Adventures run at locations across Kenya' },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href?: string; note: string }[]

  return (
    <>
      <Navigation />
      <main id="main">
        <PageHeader
          eyebrow={header.eyebrow}
          title={header.title}
          highlight={header.highlight}
          subtitle={header.subtitle}
          image={header.imageUrl}
          focus="center 50%"
        />

        <section className="section bg-[var(--paper)]">
          <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Channels */}
            <div className="space-y-5 lg:col-span-5">
              <a
                href={waLink(site, `Hi ${site.name}! I have a question.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="reveal group grain block overflow-hidden rounded-xl bg-stone-950 p-8 text-white md:p-10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-md bg-[#25D366]">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <p className="mt-8 text-[13px] font-display font-medium uppercase tracking-[0.2em] text-accent-400">Fastest reply</p>
                <h2 className="headline headline-md mt-3">Chat on WhatsApp</h2>
                <p className="mt-3 text-white/60">Message us for dates, prices and group bookings.</p>
                <span className="link-arrow mt-6 text-white">
                  Start a chat <ArrowUpRight />
                </span>
              </a>

              <ul className="card divide-y divide-stone-100">
                {channels.map(({ icon: Icon, label, value, href, note }) => (
                  <li key={label} className="reveal flex items-start gap-5 p-6">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent-50 text-accent-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-display font-medium tracking-[0.02em] text-stone-500">{label}</p>
                      {href ? (
                        <a href={href} className="block break-words py-2 font-bold text-stone-900 transition-colors hover:text-accent-600">{value}</a>
                      ) : (
                        <p className="mt-1 font-bold text-stone-900">{value}</p>
                      )}
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-stone-500">
                        {label === 'Call us' && note && <Clock className="h-3.5 w-3.5" />} {note}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {site.contactPhone && (
              <div className="reveal flex items-start gap-4 rounded-xl border border-red-200 bg-red-50 p-6">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                <div>
                  <p className="font-bold text-red-900">On an adventure and need help?</p>
                  <p className="mt-1 text-sm text-red-800/80">For emergencies during adventures, contact our 24/7 safety team.</p>
                  <a href={telHref(site.contactPhone)} className="mt-1 inline-block py-2.5 font-black text-red-700 hover:underline">
                    Emergency line: {site.contactPhone}
                  </a>
                </div>
              </div>
              )}
            </div>

            {/* Form */}
            <div className="reveal card p-6 sm:p-10 lg:col-span-7">
              <p className="eyebrow">Send a message</p>
              <h2 className="headline headline-md mt-4 text-stone-900">Tell us what you’re planning</h2>
              <p className="mt-3 mb-8 text-stone-500">Share your dates, group size or questions and we’ll get back to you.</p>
              <ContactForm />
            </div>
          </div>
        </section>

        {faqs.length > 0 && (
          <section className="section bg-white">
            <div className="shell max-w-4xl">
              <SectionHeading align="center" eyebrow="FAQ" title={<>Questions, <span className="text-accent-500">answered</span></>} />
              <FaqList faqs={faqs} />
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
