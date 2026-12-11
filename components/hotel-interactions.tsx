'use client'

import { useRef, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'

const nav = [['Home', '#home'], ['About Us', '#about'], ['Rooms', '#rooms'], ['Restaurant', '#restaurant'], ['Amenities', '#amenities'], ['Gallery', '#gallery'], ['Contact Us', '#contact']]
export function MobileNav() {
  const [open, setOpen] = useState(false)
  return <div className="mobile-nav"><button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>{open && <nav aria-label="Mobile navigation">{nav.map(([label, link]) => <a onClick={() => setOpen(false)} key={label} href={link}>{label}</a>)}<a className="mobile-book" onClick={() => setOpen(false)} href="#booking">Book your stay <ArrowRight size={16} /></a></nav>}</div>
}

const images = [
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-11%20at%2021.21.05-OwvrALSzLEB74tXccc9oAIFRBBSNxW.jpeg', alt: 'Exterior of the Rajhans restaurant with a decorated entrance', illustrative: false },
  { src: '/images/hotel-hero.png', alt: 'Illustrative coastal hotel exterior', illustrative: true },
  { src: '/images/room.png', alt: 'Illustrative hotel room interior', illustrative: true },
  { src: '/images/dining.png', alt: 'Illustrative Indian dining setting', illustrative: true },
]
export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState(0)
  function openImage(index: number) { setActive(index); dialog.current?.showModal() }
  return <><div className="gallery-grid">{images.map((image, i) => <button key={image.src} onClick={() => openImage(i)} aria-label={`View ${image.alt}`}><img src={image.src} alt={image.alt} loading="lazy" /><span>VIEW IMAGE ↗</span></button>)}</div><dialog className="lightbox" ref={dialog} onClick={(event) => { if (event.target === dialog.current) dialog.current?.close() }}><div className="lightbox-inner"><button className="lightbox-close" onClick={() => dialog.current?.close()} aria-label="Close image"><X /></button><img src={images[active].src} alt={images[active].alt} /><p>{images[active].alt}{images[active].illustrative && ' · Not a photograph of the property'}</p><div><button onClick={() => setActive((active + images.length - 1) % images.length)}>← Previous</button><button onClick={() => setActive((active + 1) % images.length)}>Next →</button></div></div></dialog></>
}

export function BookingForm() {
  const [error, setError] = useState('')
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const checkin = String(form.get('checkin'))
    const checkout = String(form.get('checkout'))
    if (checkout <= checkin) { setError('Check-out must be after check-in.'); return }
    setError('')
    const message = `Hello Hotel Rajhans, I would like to enquire about a stay.\n\nName: ${form.get('name')}\nPhone: ${form.get('phone')}\nCheck-in: ${checkin}\nCheck-out: ${checkout}\nGuests: ${form.get('guests')}\nRoom preference: ${form.get('room')}\nMessage: ${form.get('message') || 'None'}`
    window.open(`https://wa.me/917008791633?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }
  return <form className="booking-form" onSubmit={submit}><div className="form-head"><h3>Enquire about your stay</h3><p>All fields marked * are required.</p></div><div className="form-grid"><label>Guest name *<input name="name" required autoComplete="name" placeholder="Your full name" maxLength={100} /></label><label>Phone number *<input name="phone" required type="tel" autoComplete="tel" placeholder="Your phone number" maxLength={30} /></label><label>Check-in *<input name="checkin" required type="date" /></label><label>Check-out *<input name="checkout" required type="date" /></label><label>Number of guests *<input name="guests" type="number" min="1" max="20" defaultValue="2" required /></label><label>Room preference *<select name="room" required defaultValue=""><option value="" disabled>Select a room</option><option>AC Room</option><option>Non-AC Saver Room</option><option>Non-AC Room</option><option>Not sure yet</option></select></label><label className="full">Message<textarea name="message" rows={3} maxLength={1000} placeholder="Anything else we should know?" /></label></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-gold form-submit" type="submit">SEND ENQUIRY ON WHATSAPP <ArrowRight size={16} /></button><p className="form-foot">This opens WhatsApp with your details. Your booking is not confirmed until the hotel responds.</p></form>
}
