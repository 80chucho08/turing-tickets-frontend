import { Link } from 'react-router-dom'

import { ANNUAL_DISCOUNT } from '../../data/plans'

const currency = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })

/** Precio mensual a mostrar: con descuento si se paga anual. */
function getMonthlyPrice(monthlyPrice, billing) {
  return billing === 'annual' ? Math.round(monthlyPrice * (1 - ANNUAL_DISCOUNT)) : monthlyPrice
}

/** Plan del wireframe: círculo con nombre y precio, y el detalle debajo. */
function PlanCard({ plan, billing }) {
  const price = getMonthlyPrice(plan.monthlyPrice, billing)

  return (
    <article className={`plan-card ${plan.featured ? 'plan-card--featured' : ''}`}>
      <div className="plan-card__circle">
        {plan.featured && <p className="plan-card__badge">Más popular</p>}
        <h3 className="plan-card__name">{plan.name}</h3>
        <p className="plan-card__price">
          {price === 0 ? 'Gratis' : currency.format(price)}
          {price > 0 && <span className="plan-card__period">/mes</span>}
        </p>
      </div>

      <p className="plan-card__description">{plan.description}</p>
      {price > 0 && billing === 'annual' && (
        <p className="plan-card__note">Facturado anual: {currency.format(price * 12)}</p>
      )}

      <ul className="plan-card__features">
        {plan.features.map((feature) => (
          <li
            key={feature.text}
            className={`plan-card__feature ${feature.included ? '' : 'plan-card__feature--excluded'}`}
          >
            <span className="visually-hidden">{feature.included ? 'Incluye:' : 'No incluye:'}</span>
            {feature.text}
          </li>
        ))}
      </ul>

      <Link to="/register" className={`button button--small ${plan.featured ? 'button--primary' : 'button--outline'}`}>
        {plan.cta}
      </Link>
    </article>
  )
}

export default PlanCard
