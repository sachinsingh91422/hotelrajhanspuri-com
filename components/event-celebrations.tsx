import { ArrowRight } from 'lucide-react'
import { cms } from '@/lib/cms'

export async function EventCelebrations() {
  const spaces = await Promise.all(['banquet-hall', 'lounge-area'].map((slug) => cms.getEntry('event-spaces', slug)))

  return <section id="celebrations" className="celebrations section" aria-labelledby="celebrations-title">
    <div className="wrap">
      <div className="celebrations-heading">
        <div>
          <p className="eyebrow"><span /> BANQUET &amp; EVENT CELEBRATIONS</p>
          <h2 id="celebrations-title">Your Celebration, Our Venue – <em>Up to 500 Guests!</em></h2>
        </div>
        <p>From intimate gatherings to grand celebrations, find a setting for the moments that bring everyone together. Capacity depends on the venue and event arrangement.</p>
      </div>
      <div className="celebration-grid">
        {spaces.map((space) => space && <article className="celebration-card" key={space.slug}>
          <div className="celebration-image"><img src={space.data.image} alt={`Illustrative image of a ${space.data.title.toLowerCase()}`} loading="lazy" /><span>ILLUSTRATIVE IMAGE</span></div>
          <div className="celebration-card-body">
            <h3>{space.data.title}</h3>
            <p>{space.data.description}</p>
            <a className="celebration-link" href={`https://wa.me/917008791633?text=${encodeURIComponent(space.data.enquiryMessage)}`} target="_blank" rel="noopener noreferrer" aria-label={`Plan your event in the ${space.data.title} on WhatsApp`}>PLAN YOUR EVENT <ArrowRight size={16} /></a>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}
