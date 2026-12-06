export type Plan = {
  name: string
  price: string
  tasks: string
  fill: number
  support: string
  features: string[]
}

export const plans: Plan[] = [
  {
    name: 'LAUNCH PLAN',
    price: '$997',
    tasks: '10 Tasks / Month',
    fill: 25,
    support: 'Ideal for small dealerships',
    features: ['Lead Generation Automation', 'Follow-Up Email Sequences', 'CRM Integration Setup', 'Basic Reporting Dashboard', 'Monthly Strategy Call'],
  },
  {
    name: 'GROWTH PLAN',
    price: '$1,997',
    tasks: '20 Tasks / Month',
    fill: 50,
    support: 'Best for scaling dealerships',
    features: ['Everything in Launch Plan', 'AI-Powered Ad Campaigns', 'Sales Funnel Automation', 'Multi-Channel Lead Nurture', 'Bi-Weekly Strategy Sessions'],
  },
  {
    name: 'SCALE PLAN',
    price: '$3,497',
    tasks: '50+ Tasks / Month',
    fill: 96,
    support: 'For high-volume operations',
    features: ['Everything in Growth Plan', 'Custom AI Model Training', 'Dedicated Account Manager', 'Full-Funnel Campaign Build', 'Priority 24/7 Support'],
  },
]
