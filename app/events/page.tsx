import { redirect } from 'next/navigation'

/** Events are shown as a tab on the Adventures page. */
export default function EventsPage() {
  redirect('/adventures?show=events')
}
