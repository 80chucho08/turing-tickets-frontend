import { useState } from 'react'

import { ANNUAL_DISCOUNT, PLANS } from '../../data/plans'
import SectionHeader from '../SectionHeader/SectionHeader'
import PlanCard from './PlanCard'
import './Pricing.css'

const BILLING_OPTIONS = [
  { value: 'monthly', label: 'Mensual' },
  { value: 'annual', label: `Anual (-${ANNUAL_DISCOUNT * 100}%)` },
]

function Pricing() {
  const [billing, setBilling] = useState('monthly')

  return (
    <section id="planes" className="pricing" aria-labelledby="planes-title">
      <div className="container">
        <SectionHeader
          titleId="planes-title"
          eyebrow="Planes"
          title="Elige el soporte que tu equipo necesita"
          description="Sin contratos forzosos. Cambia de plan cuando quieras."
        />

        <div className="pricing__billing" role="group" aria-label="Periodo de facturación">
          {BILLING_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`pricing__billing-option ${billing === option.value ? 'pricing__billing-option--active' : ''}`}
              aria-pressed={billing === option.value}
              onClick={() => setBilling(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <ul className="pricing__list">
          {PLANS.map((plan) => (
            <li key={plan.id}>
              <PlanCard plan={plan} billing={billing} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Pricing
