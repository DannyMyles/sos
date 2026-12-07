/**
 * Product photos come from the admin's uploads (/uploads/sos/…, served
 * through proxy.ts) or pasted links on any host, so they use a plain <img>
 * rather than next/image (which only optimises whitelisted hosts).
 */
export default function ProductImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  if (!src) return <div className={`bg-stone-200 ${className}`} aria-hidden />
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={className} />
}
