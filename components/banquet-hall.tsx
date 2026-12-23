import { ArrowRight } from 'lucide-react'

export function BanquetHall() {
  return (
    <section id="banquet" className="banquet section" aria-labelledby="banquet-title">
      <div className="wrap banquet-layout">
        <div className="banquet-copy">
          <p className="eyebrow"><span /> BANQUET HALL</p>
          <h2 id="banquet-title">A hall for<br /><em>every gathering.</em></h2>
          <p>Our indoor banquet hall at Hotel Rajhans welcomes up to 300 guests. With a spacious pillared floor, it is a comfortable setting for weddings, receptions, birthdays, corporate meetings and community functions.</p>
          <div className="banquet-facts">
            <div>
              <strong>300</strong>
              <span>GUESTS CAPACITY</span>
            </div>
            <div>
              <strong>₹8,000</strong>
              <span>+ GST PER BOOKING</span>
            </div>
          </div>
          <div className="banquet-actions">
            <a className="button button-green" href="#booking">ENQUIRE ABOUT THE HALL <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="banquet-image">
          <img
            src="/images/banquet-hall.jpeg"
            alt="Banquet hall interior at Hotel Rajhans with pillared floor, tiled flooring, ceiling fans and seating along the wall"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
