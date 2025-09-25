import React, { useState } from 'react';
import PlanCard from '../components/PlanCard';
import Toggle from '../components/Toggle';

export default function Plans() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      name: 'Basic',
      priceMonthly: 10,
      priceAnnual: 110,
      features: [
        '50 scanned PDF limit',
        'No visualization',
        'Limited language support',
        'Maximum 3-page PDF limit',
      ],
      color: '#999999', // Gray
    },
    {
      name: 'Pro',
      priceMonthly: 25,
      priceAnnual: 250,
      features: [
        '250 scanned PDF limit',
        'More language support',
        'Limited visualization',
        '50 PDF support for handwritten documents',
      ],
      color: '#2563eb', // Blue
    },
    {
      name: 'Premium',
      priceMonthly: 50,
      priceAnnual: 510,
      features: [
        'No limit on scanned PDFs and handwritten documents',
        'Visualization (Mind Maps, Tables, Charts, etc.)',
        'Free API credits',
      ],
      color: '#d4af37', // Gold
    },
  ];

  return (
    <div style={{ textAlign: 'center', marginTop: 50 }}>
      <p style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>
  Upgrade now to enjoy unlimited access and priority support.
</p>
      <Toggle billing={billing} setBilling={setBilling} />
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 20,
          marginTop: 20,
          flexWrap: 'wrap',
        }}
      >
        {plans.map((plan) => (
          <PlanCard
            key={plan.name}
            name={plan.name}
            price={billing === 'monthly' ? plan.priceMonthly : plan.priceAnnual}
            billing={billing}
            features={plan.features}
            color={plan.color}  // pass color to PlanCard
          />
        ))}
      </div>
    </div>
  );
}
