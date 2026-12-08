export type Service = {
  num: string
  title: [string, string]
  copy: string
  tags: string[]
  image: string
  href: string
}

export const services: Service[] = [
  {
    num: '/01',
    title: ['WORKFLOW', 'AUTOMATION'],
    copy: 'Eliminate repetitive manual tasks by building intelligent workflows that run automatically — from data entry to approvals and reporting.',
    tags: ['PROCESS DESIGN', 'INTEGRATION', 'REPORTING'],
    image: '/images/workflow-automation.jpeg',
    href: '/services/workflow-automation',
  },
  {
    num: '/02',
    title: ['AI ASSISTANTS', '& AGENTS'],
    copy: 'Deploy 24/7 AI assistants that handle scheduling, emails, summaries, and research — so your team focuses on high-value work only.',
    tags: ['EMAIL MANAGEMENT', 'SCHEDULING', 'RESEARCH'],
    image: '/images/ai-assistants.jpeg',
    href: '/services/ai-assistants-agents',
  },
  {
    num: '/03',
    title: ['SALES & MARKETING', 'AUTOMATION'],
    copy: 'Automate lead generation, personalised outreach, and content creation at scale — filling your pipeline without manual prospecting.',
    tags: ['LEAD GEN', 'OUTREACH', 'CONTENT SCALE'],
    image: '/images/sales-marketing.jpeg',
    href: '/services/sales-marketing-automation',
  },
  {
    num: '/04',
    title: ['CUSTOMER SUPPORT', 'AUTOMATION'],
    copy: 'Build AI-powered support systems that handle inquiries, route tickets, and resolve common issues — cutting response times dramatically.',
    tags: ['AI CHAT', 'TICKET TRIAGE', '24/7 SUPPORT'],
    image: '/images/customer-support.jpeg',
    href: '/services/customer-support-automation',
  },
]
