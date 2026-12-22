import { ArrowRight } from 'lucide-react'

const rates = [
  { name: 'AC Room', price: '₹2,500' },
  { name: 'Non-AC Room', price: '₹1,500' },
  { name: 'Premium Room', price: '₹3,000' },
  { name: 'Lounge', price: '₹8,000' },
  { name: 'Banquet Hall', price: '₹8,000' },
]

export function RoomPricing() {
  return (
    <section id="pricing" className="pricing section" aria-labelledby="pricing-title">
      <div className="wrap pricing-layout">
        <div className="pricing-copy">
          <p className="eyebrow"><span /> ROOM PRICING</p>
          <h2 id="pricing-title">Simple rates,<br /><em>clearly stated.</em></h2>
          <p>From a quiet AC room to a full celebration in our banquet hall, here is what your stay or event looks like. Rates are in Indian Rupees and exclusive of GST.</p>
          <a className="text-link" href="#booking">ENQUIRE ABOUT AVAILABILITY <ArrowRight size={16} /></a>
        </div>
        <div className="pricing-card">
          <table className="price-table">
            <caption className="sr-only">Room and venue pricing at Hotel Rajhans</caption>
            <thead>
              <tr>
                <th scope="col">Stay or space</th>
                <th scope="col">Rate</th>
              </tr>
            </thead>
            <tbody>
              {rates.map((rate) => (
                <tr key={rate.name}>
                  <th scope="row">{rate.name}</th>
                  <td className="price-amount">
                    <strong>{rate.price}</strong>
                    <span>+ GST</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pricing-group">
            <div>
              <span>GROUP STAY</span>
              <strong>For 40 persons</strong>
            </div>
            <p><strong>₹10,000</strong></p>
          </div>
        </div>
      </div>
    </section>
  )
}
