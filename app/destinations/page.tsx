import { redirect } from 'next/navigation'

/** The places are now a section of the Adventures page. */
export default function Destinations() {
  redirect('/adventures#places')
}
