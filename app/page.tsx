import { ArrowDown, ArrowRight, BedDouble, Check, CreditCard, MapPin, Phone, ShieldCheck, Sparkles, Wifi, Zap } from 'lucide-react'
import { cms } from '@/lib/cms'
import { BookingForm, Gallery, MobileNav } from '@/components/hotel-interactions'
import { RoomPricing } from '@/components/room-pricing'
import { EventSpace } from '@/components/event-space'
import { BanquetHall } from '@/components/banquet-hall'

const address = '222, Puri–Konark Marine Drive, Mohanipur, Puri, Odisha'
const maps = 'https://www.google.com/maps/search/?api=1&query=222%2C%20Puri-Konark%20Marine%20Drive%2C%20Mohanipur%2C%20Puri%2C%20Odisha'
const rooms = ['ac-room', 'non-ac-saver', 'non-ac-room']

const roomImages: Record<string, { src: string; alt: string }> = {
  'ac-room': { src: '/images/room.png', alt: 'AC room interior at Hotel Rajhans' },
  'non-ac-saver': { src: '/images/non-ac-room.png', alt: 'Non-AC room interior at Hotel Rajhans' },
  'non-ac-room': { src: '/images/group-room.png', alt: 'Group stay room interior at Hotel Rajhans' },
}

export default async function Page() {
  const roomEntries = await Promise.all(rooms.map((slug) => cms.getEntry('rooms', slug)))
  return <main id="home">
<div className="topline">
  <span>
    <MapPin size={13} /> PURI, ODISHA
  </span>

  <span>
    YOUR STAY, MADE PERSONAL 
    <span className="topline-star">✦</span>
    <a href="tel:+917008791633">+91 70087 91633 | </a>
    <a href="tel:+917008791633">
      Reception: +91 91029 96110
    </a>
  </span>
</div>
    <header className="header">
      <a href="#home" className="brand" aria-label="Hotel Rajhans home"><span className="brand-mark">R<span>✦</span></span><span><strong>HOTEL RAJHANS</strong><small>HOMESTAY & RESTAURANT</small></span></a>
      <nav className="desktop-nav" aria-label="Main navigation"><a href="#home">Home</a><a href="#about">About Us</a><a href="#rooms">Rooms</a><a href="#events">Events</a><a href="#banquet">Banquet</a><a href="#restaurant">Restaurant</a><a href="#amenities">Amenities</a><a href="#gallery">Gallery</a><a href="#contact">Contact Us</a></nav>
      <a className="header-book" href="#booking">BOOK YOUR STAY <ArrowRight size={15} /></a><MobileNav />
    </header>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-image" />
      <div className="hero-content wrap"><div className="hero-copy"><p className="eyebrow light"><span /> A LITTLE MORE ROOM TO BREATHE</p><h1 id="hero-title">Welcome to<br /><em>Hotel Rajhans</em></h1><p className="hero-subtitle">Homestay & Restaurant – Your Comfort, Our Hospitality</p><div className="hero-actions"><a className="button button-gold" href="#rooms">EXPLORE ROOMS <ArrowRight size={16} /></a><a className="button button-outline" href="tel:++919102996110"><Phone size={15} /> CONTACT MANAGER</a></div></div><div className="hero-bottom"><a href="#about" className="scroll-note"><span><ArrowDown size={14} /></span> SCROLL TO DISCOVER</a><p>01 <i /> 03</p></div></div>
    </section>
    <section id="about" className="intro section wrap"><div><p className="eyebrow"><span /> WELCOME TO RAJHANS</p><h2>A thoughtful stay,<br /><em>beautifully simple.</em></h2></div><div className="intro-copy"><p>Find your peaceful getaway at Hotel Rajhans on Konark Marine Drive, Puri. Here, timeless comfort meets coastal charm, with thoughtfully designed stays and warm, attentive hospitality that make you feel right at home. Ideal for family holidays, romantic escapes, corporate retreats, or celebrations, we offer multi-cuisine dining and quick access to Puri’s best sights—giving you a refreshing break from the everyday.</p><p>From comfortable king-bed rooms to warm, personal hospitality, every stay begins with the simple things done well.</p><a className="text-link" href="#contact">GET TO KNOW US <ArrowRight size={16} /></a></div></section>
    <section id="rooms" className="rooms-section section"><div className="wrap"><div className="section-heading"><div><p className="eyebrow"><span /> REST EASY</p><h2>Rooms to <em>unwind.</em></h2><p>Comfortable spaces for a stay that feels like yours.</p></div><a className="text-link" href="#booking">ENQUIRE ABOUT A ROOM <ArrowRight size={16} /></a></div><div className="room-grid">{roomEntries.map((room, i) => {
      if (!room) return null
      const image = roomImages[room.slug] ?? { src: '/images/room.png', alt: `${room.data.title} at Hotel Rajhans` }
      return <article className="room-card" key={room.slug}><div className={`room-image room-image-${i}`}><img src={image.src} alt={image.alt} loading="lazy" /></div><div className="room-card-body"><div className="room-title"><h3>{room.data.title}</h3><span>{room.data.size}</span></div><p>{room.data.description}</p><div className="room-features">{room.data.features.map((feature: string) => <span key={feature}><Check size={14} /> {feature}</span>)}</div><a href="#booking" className="room-link">ENQUIRE NOW <ArrowRight size={15} /></a></div></article>
    })}</div><p className="room-note">For availability, please contact our manager directly.</p></div></section>
    <RoomPricing />
    <EventSpace />
    <BanquetHall />
    <section id="restaurant" className="restaurant section wrap"><div className="restaurant-image"><img src="/images/dining.png" alt="Illustrative dining setting with Indian dishes" loading="lazy" /></div><div className="restaurant-copy"><p className="eyebrow"><span /> GATHER AROUND</p><h2>Good food.<br /><em>Better moments.</em></h2><p>Good hospitality is always better shared. Take a moment to enjoy a meal and make yourself at home at Hotel Rajhans.</p><p>For restaurant offerings and timings, speak with our manager.</p><a className="text-link" href="tel:+917008791633">ASK ABOUT DINING <ArrowRight size={16} /></a></div></section>
    <section id="amenities" className="amenities section"><div className="wrap"><div className="amenities-top"><div><p className="eyebrow light"><span /> THE LITTLE DETAILS</p><h2>Everything you need,<br /><em>nothing you don&apos;t.</em></h2></div><p>Thoughtful essentials for an easy, comfortable stay on the coast.</p></div><div className="amenity-grid"><div><Wifi /><h3>Free WiFi</h3><p>Stay connected throughout the property.</p></div><div><BedDouble /><h3>King-size beds</h3><p>Comfortable beds in every room.</p></div><div><Zap /><h3>Power backup</h3><p>A little extra peace of mind.</p></div><div><ShieldCheck /><h3>CCTV security</h3><p>Security across the property.</p></div><div><CreditCard /><h3>Card payments</h3><p>Accepted at the reception desk.</p></div><div><Sparkles /><h3>AC room comforts</h3><p>Air conditioning, TV and seating in AC rooms.</p></div></div></div></section>
    <section className="why section wrap"><p className="eyebrow"><span /> THE RAJHANS WAY</p><h2>A stay that feels <em>personal.</em></h2><div className="why-grid"><article><span>01</span><h3>Comfort, considered</h3><p>A king-size bed in every room and the essentials you need to settle in.</p></article><article><span>02</span><h3>Warm hospitality</h3><p>A welcoming team and a direct line to our manager when you need us.</p></article><article><span>03</span><h3>Come together</h3><p>Stay, dine and enjoy the simple pleasure of being away.</p></article></div></section>
    <section id="gallery" className="gallery-section section"><div className="wrap"><div className="section-heading"><div><p className="eyebrow"><span /> A LITTLE INSPIRATION</p><h2>Picture yourself <em>here.</em></h2><p>Illustrative imagery. Contact us for current photographs of the property.</p></div></div><Gallery /></div></section>
    <section id="booking" className="booking section"><div className="wrap booking-layout"><div><p className="eyebrow light"><span /> MAKE YOURSELF AT HOME</p><h2>Let&apos;s plan<br /><em>your stay.</em></h2><p>Tell us what you have in mind and send your enquiry directly to our manager on WhatsApp. We&apos;ll help with availability and rates.</p><div className="manager"><span className="manager-icon"><Phone size={21} /></span><div><small>YOUR POINT OF CONTACT</small><strong>BIJAY PATTNAIK</strong><a href="tel:+917008791633">+91 70087 91633</a></div></div></div><BookingForm /></div></section>
    <section id="contact" className="contact section wrap"><div><p className="eyebrow"><span /> FIND YOUR WAY TO US</p><h2>We&apos;re looking forward<br /><em>to welcoming you.</em></h2><p>{address}</p><div className="contact-actions"><a className="button button-green" href="tel:+917008791633"><Phone size={16} /> CALL MANAGER</a><a className="text-link" href={maps} target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowRight size={16} /></a></div><a className="contact-whatsapp" href="https://wa.me/917008791633" target="_blank" rel="noreferrer">Or message us on WhatsApp <ArrowRight size={15} /></a></div><iframe title="Map showing the Hotel Rajhans address" src="https://maps.google.com/maps?q=222%2C%20Puri-Konark%20Marine%20Drive%2C%20Mohanipur%2C%20Puri%2C%20Odisha&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></section>
    <footer><div className="wrap footer-inner"><a href="#home" className="brand footer-brand"><span className="brand-mark">R<span>✦</span></span><span><strong>HOTEL RAJHANS</strong><small>HOMESTAY & RESTAURANT</small></span></a><p>A little more room to breathe, in Puri.</p><a href="#home">BACK TO TOP ↑</a></div><div className="footer-bottom wrap"><span>© {new Date().getFullYear()} HOTEL RAJHANS. ALL RIGHTS RESERVED.</span><span>MADE FOR MEMORABLE STAYS.</span></div></footer>
    <div className="floating-actions"><a href="tel:+917008791633" aria-label="Call the manager"><Phone size={19} /></a><a href="https://wa.me/917008791633" target="_blank" rel="noreferrer" aria-label="Message the manager on WhatsApp">WA</a></div>
  </main>
}
