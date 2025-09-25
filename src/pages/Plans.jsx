import React, { useState } from 'react';
import PlanCard from '../components/PlanCard';
import Toggle from '../components/Toggle';

export default function Plans() {
  const [billing, setBilling] = useState('monthly');

  const plans = [
    {
      name: 'Basic',
      priceMonthly: 10,
      priceAnnual: 110,
      features: [
        '50 documents per month',
        'Basic Q&A functionality',
        'PDF & Word support',
        'Email support',
        '5MB file size limit',
        'Standard processing speed',
        'Basic search & summarization',
        'Mobile app access'
      ],
      color: '#64748b',
    },
    {
      name: 'Pro',
      priceMonthly: 25,
      priceAnnual: 250,
      features: [
        '500 documents per month',
        'Advanced AI conversations',
        'All file formats supported',
        'Priority support & live chat',
        '50MB file size limit',
        'Fast processing speed',
        'Advanced analytics & insights',
        'Custom templates & workflows',
        'Team collaboration (5 users)',
        'API access (1000 calls/month)',
        'Data export & backup'
      ],
      color: '#3b82f6',
    },
    {
      name: 'Premium',
      priceMonthly: 50,
      priceAnnual: 510,
      features: [
        'Unlimited documents',
        'Enterprise AI models',
        'All formats + OCR scanning',
        '24/7 dedicated support',
        '500MB file size limit',
        'Lightning-fast processing',
        'Advanced visualizations & charts',
        'Custom AI model training',
        'Unlimited team members',
        'Unlimited API access',
        'Advanced security & compliance',
        'White-label solutions',
        'Custom integrations',
        'Priority feature requests'
      ],
      color: '#f59e0b',
    },
  ];

  return (
    <div style={{ 
      textAlign: 'center', 
      marginTop: 50,
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
      padding: '2rem',
      color: 'white'
    }}>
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
            color={plan.color}
          />
        ))}
      </div>
    </div>
  );
}