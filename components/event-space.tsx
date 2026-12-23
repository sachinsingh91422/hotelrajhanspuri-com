import { ArrowRight, Phone } from 'lucide-react'

const occasions = [
  'Weddings',
  'Receptions',
  'Birthday parties',
  'Corporate events',
  'Family functions',
  'Picnics & get-togethers',
]

export function EventSpace() {
  return (
    <section id="events" className="events section" aria-labelledby="events-title">
      <div className="wrap events-layout">
        <div className="events-image">
          <img
            src="/images/event-ground.png"
            alt="Open-air event ground at Hotel Rajhans, framed by palms with seating laid out for a gathering"
            loading="lazy"
          />
          <div className="events-capacity">
            <strong>500</strong>
            <span>GUESTS<br />CAPACITY</span>
          </div>
        </div>
        <div className="events-copy">
          <p className="eyebrow light"><span /> CELEBRATE AT RAJHANS</p>
          <h2 id="events-title">Weddings, receptions<br /><em>and every celebration.</em></h2>
          <p>Our open-air ground, shaded by palms, is available for weddings, receptions and any type of party. With room for up to 500 guests, it suits everything from an intimate family function to a big community gathering.</p>
          <ul className="events-occasions">
            {occasions.map((occasion) => <li key={occasion}>{occasion}</li>)}
          </ul>
          <div className="events-actions">
            <a className="button button-gold" href="#booking">PLAN YOUR EVENT <ArrowRight size={16} /></a>
            <a className="events-call" href="tel:+917008791633"><Phone size={14} /> Talk to our manager: +91 70087 91633</a>
          </div>
        </div>
      </div>
    </section>
  )
}
