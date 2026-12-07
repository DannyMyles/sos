import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { BRAND_NAME } from '@/lib/contact'

/** Link preview card (WhatsApp, social, messaging apps): crew photo, logo and headline at 1200×630. */
export const alt = `${BRAND_NAME}: guided adventures in Kenya`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const file = (name: string) => readFile(path.join(process.cwd(), 'public', name))
const dataUri = (buf: Buffer, type: string) => `data:${type};base64,${buf.toString('base64')}`

export default async function OpengraphImage() {
  const [photo, logo, black, semibold] = await Promise.all([
    file('all.jpeg'),
    file('logo.png'),
    file('fonts/Montserrat-Black.ttf'),
    file('fonts/Montserrat-SemiBold.ttf'),
  ])

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#0c0a09', fontFamily: 'Montserrat' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 720, padding: '56px 64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <img src={dataUri(logo, 'image/png')} width={88} height={88} alt="" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: 'white', fontSize: 30, fontWeight: 900, textTransform: 'uppercase' }}>{BRAND_NAME}</span>
              <span style={{ color: '#F15A24', fontSize: 18, fontWeight: 600, letterSpacing: 6, textTransform: 'uppercase' }}>Fun &amp; Fitness</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', color: 'white', fontSize: 76, fontWeight: 900, lineHeight: 1, textTransform: 'uppercase' }}>
            <span>Your next</span>
            <span>adventure</span>
            <span style={{ color: '#F15A24' }}>starts here.</span>
          </div>
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 24, fontWeight: 600 }}>Guided group trips across Kenya</span>
        </div>
        <img src={dataUri(photo, 'image/jpeg')} width={480} height={630} alt="" style={{ objectFit: 'cover', objectPosition: 'center 30%' }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Montserrat', data: black, weight: 900, style: 'normal' },
        { name: 'Montserrat', data: semibold, weight: 600, style: 'normal' },
      ],
    }
  )
}
