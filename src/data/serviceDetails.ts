import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Briefcase,
  CheckSquare,
  Database,
  FileText,
  Headphones,
  Link2,
  Mail,
  MessageCircle,
  MessageSquare,
  Megaphone,
  Phone,
  Rocket,
  Search,
  ShoppingBag,
  Home,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

export type ServiceCapability = { label: string; icon: LucideIcon }

export type ServiceDetail = {
  slug: string
  path: string
  name: string
  title: string[]
  description: string
  metaDescription: string
  image: string
  imageAlt: string
  introHeading: string[]
  introCopy: string
  challenges: string[]
  capabilities: ServiceCapability[]
  benefits: string[]
  integrationCategories: string[]
  faqs: [string, string][]
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'workflow-automation',
    path: '/services/workflow-automation',
    name: 'Workflow Automation',
    title: ['LESS REPETITION.', 'MORE PROGRESS.'],
    description: 'Transform repetitive manual processes into intelligent, connected workflows that operate automatically.',
    metaDescription: 'Explore ZELVIX workflow automation: connected processes, integrations, approvals, notifications and reporting tailored to your operations.',
    image: '/images/workflow-automation.jpeg',
    imageAlt: 'A business professional working with an interconnected workflow diagram',
    introHeading: ['MAKE EVERY HANDOFF', 'WORK HARDER.'],
    introCopy: 'We map the work happening across your business, identify where manual steps create friction, and connect the right tools into clear, maintainable workflows.',
    challenges: [
      'The same information is entered by hand in multiple places.',
      'Work gets delayed while teams wait for updates or approvals.',
      'Processes depend on memory instead of a consistent system.',
      'It is difficult to see where a task is or what happens next.',
    ],
    capabilities: [
      { label: 'Business process automation', icon: Workflow },
      { label: 'Automated data entry', icon: Database },
      { label: 'CRM integrations', icon: Link2 },
      { label: 'Document processing', icon: FileText },
      { label: 'Internal notifications', icon: Bell },
      { label: 'Task and approval automation', icon: CheckSquare },
      { label: 'Automated reporting', icon: BarChart3 },
    ],
    benefits: [
      'Spend less time repeating routine steps.',
      'Keep information moving between the tools you use.',
      'Create clearer handoffs and approval paths.',
      'Make everyday operations easier to follow and improve.',
    ],
    integrationCategories: ['CRM & OPERATIONS', 'FORMS & DOCUMENTS', 'EMAIL & MESSAGING', 'REPORTS & RECORDS'],
    faqs: [
      ['What processes can be automated?', 'Common starting points include data entry, notifications, approvals, document handling and recurring reporting. We first review how your process works and where automation is appropriate.'],
      ['Will automation replace our current tools?', 'The goal is usually to connect and extend the tools you already use. We confirm access, available integrations and workflow requirements before proposing an approach.'],
      ['Can a workflow include human approvals?', 'Yes. Automations can pause for review, route a decision to the right person and continue after approval.'],
    ],
  },
  {
    slug: 'ai-assistants-agents',
    path: '/services/ai-assistants-agents',
    name: 'AI Assistants & Agents',
    title: ['INTELLIGENCE THAT', 'WORKS FOR YOU.'],
    description: 'Build intelligent AI assistants and agents that handle routine tasks, access business knowledge and support your team.',
    metaDescription: 'Discover custom AI assistants and task agents from ZELVIX, designed around your knowledge, workflows and team needs.',
    image: '/images/ai-assistants.jpeg',
    imageAlt: 'A monochromatic AI assistant concept with a luminous interface',
    introHeading: ['PUT BUSINESS', 'KNOWLEDGE TO WORK.'],
    introCopy: 'We shape AI assistants around the way your team works: connecting approved knowledge, defining useful tasks and keeping people in control of important decisions.',
    challenges: [
      'Teams repeatedly search for information across documents and tools.',
      'Routine questions interrupt work that needs focused attention.',
      'Useful business knowledge is difficult to find and reuse.',
      'Research and information processing take time away from core work.',
    ],
    capabilities: [
      { label: 'Custom AI assistants', icon: Bot },
      { label: 'Conversational AI', icon: MessageCircle },
      { label: 'Knowledge base assistants', icon: BookOpen },
      { label: 'AI task agents', icon: Workflow },
      { label: 'Internal team assistants', icon: Users },
      { label: 'AI-powered research', icon: Search },
      { label: 'Intelligent data processing', icon: Database },
    ],
    benefits: [
      'Make approved business knowledge easier to access.',
      'Support teams with routine questions and repeatable tasks.',
      'Keep people involved in review and decision-making.',
      'Build an assistant around real workflows, not novelty.',
    ],
    integrationCategories: ['KNOWLEDGE SOURCES', 'TEAM WORKSPACES', 'MESSAGING CHANNELS', 'BUSINESS DATA'],
    faqs: [
      ['What can an AI assistant help with?', 'Assistants can help people find approved information, draft or summarize content, answer common questions and support defined routine tasks. Scope depends on your use case and data access.'],
      ['Can the assistant use our internal knowledge?', 'It can be designed to reference selected business materials, subject to access, permissions and the quality of those sources.'],
      ['Will a person remain in control?', 'Yes. We define where review, approval or escalation is appropriate, especially for sensitive or consequential tasks.'],
    ],
  },
  {
    slug: 'sales-marketing-automation',
    path: '/services/sales-marketing-automation',
    name: 'Sales & Marketing Automation',
    title: ['SMARTER SYSTEMS.', 'STRONGER PIPELINES.'],
    description: 'Connect your sales and marketing operations through intelligent automation that helps capture, qualify, nurture and convert leads.',
    metaDescription: 'Connect lead capture, qualification, nurturing and follow-up with ZELVIX sales and marketing automation systems.',
    image: '/images/sales-marketing.jpeg',
    imageAlt: 'A person interacting with a luminous digital analytics chart',
    introHeading: ['CONNECT EVERY', 'CUSTOMER TOUCHPOINT.'],
    introCopy: 'We connect lead capture, customer records and follow-up processes so your team can spend less time coordinating activity and more time building relationships.',
    challenges: [
      'Leads can wait too long for a relevant follow-up.',
      'Customer records become inconsistent across systems.',
      'Nurture activities are difficult to coordinate manually.',
      'Campaign and pipeline information is spread across tools.',
    ],
    capabilities: [
      { label: 'Lead generation automation', icon: Users },
      { label: 'Lead qualification', icon: CheckSquare },
      { label: 'CRM automation', icon: Link2 },
      { label: 'Email nurturing sequences', icon: Mail },
      { label: 'Automated follow-ups', icon: MessageSquare },
      { label: 'Campaign reporting', icon: BarChart3 },
      { label: 'Customer journey automation', icon: Workflow },
    ],
    benefits: [
      'Create more consistent follow-up workflows.',
      'Keep lead and customer information better connected.',
      'Reduce repetitive coordination across campaigns.',
      'Give your team a clearer view of customer handoffs.',
    ],
    integrationCategories: ['CRM & LEAD CAPTURE', 'EMAIL & CAMPAIGNS', 'WEB FORMS', 'REPORTING & DATA'],
    faqs: [
      ['Can you automate only part of our sales process?', 'Yes. We can focus on a specific handoff, follow-up or data task, then expand only if it makes sense for your team.'],
      ['Will automated outreach feel personal?', 'Workflows can use the context and rules you approve, with review points where a person should tailor or approve a message.'],
      ['Do you work with our existing CRM?', 'We assess your current CRM and available integration options first. The exact setup depends on access, platform capabilities and the workflow you want to support.'],
    ],
  },
  {
    slug: 'customer-support-automation',
    path: '/services/customer-support-automation',
    name: 'Customer Support Automation',
    title: ['ALWAYS AVAILABLE.', 'ALWAYS CONNECTED.'],
    description: 'Deliver faster and more consistent customer experiences with intelligent support systems that handle routine conversations and escalate complex requests to your team.',
    metaDescription: 'Explore ZELVIX customer support automation for chat, ticket routing, knowledge integration and thoughtful human escalation.',
    image: '/images/customer-support.jpeg',
    imageAlt: 'A monochromatic support dashboard with connected data panels',
    introHeading: ['SUPPORT THAT', 'KNOWS WHEN TO HELP.'],
    introCopy: 'We design support systems to handle well-defined routine requests, surface useful information and route complex issues to the people best equipped to help.',
    challenges: [
      'Support teams answer the same routine questions repeatedly.',
      'Requests arrive in different channels and are hard to track.',
      'Manual triage can slow down the right response.',
      'Customers need a clear path to a person when issues are complex.',
    ],
    capabilities: [
      { label: 'AI customer support chatbots', icon: MessageCircle },
      { label: 'Automated ticket management', icon: CheckSquare },
      { label: 'WhatsApp automation', icon: Phone },
      { label: 'Customer inquiry routing', icon: Workflow },
      { label: 'Knowledge base integration', icon: BookOpen },
      { label: 'Multichannel support', icon: Headphones },
      { label: 'Customer feedback automation', icon: MessageSquare },
    ],
    benefits: [
      'Help customers find answers to common questions.',
      'Route requests to the right team with useful context.',
      'Keep support information more consistent across channels.',
      'Make human escalation part of the experience by design.',
    ],
    integrationCategories: ['HELP DESK & TICKETS', 'CHAT & MESSAGING', 'KNOWLEDGE BASES', 'CUSTOMER RECORDS'],
    faqs: [
      ['Can customers still speak with a person?', 'Yes. We design clear escalation paths so customers can reach your team when a request needs human judgment or extra care.'],
      ['Can support automation use our help content?', 'Selected and maintained knowledge sources can be connected when access and platform capabilities allow. We also help identify where content needs clarification.'],
      ['Can it support more than one channel?', 'Potentially. We review your current channels and integrations to determine which can be connected reliably and how requests should be routed.'],
    ],
  },
]

export const serviceOverviewCopy: Record<string, string> = {
  'workflow-automation': 'Turn manual processes into automated, connected workflows that run effortlessly.',
  'ai-assistants-agents': 'Build intelligent AI assistants and agents that work for your business around the clock.',
  'sales-marketing-automation': 'Automate lead generation, nurturing and follow-ups to build a stronger sales pipeline.',
  'customer-support-automation': 'Deliver faster, consistent and intelligent support across multiple channels.',
}

export const industries = [
  { label: 'E-COMMERCE', icon: ShoppingBag },
  { label: 'REAL ESTATE', icon: Home },
  { label: 'PROFESSIONAL SERVICES', icon: Briefcase },
  { label: 'MARKETING AGENCIES', icon: Megaphone },
  { label: 'STARTUPS', icon: Rocket },
  { label: 'GROWING BUSINESSES', icon: BarChart3 },
]

export const servicesOverviewFaqs: [string, string][] = [
  ['How do I know which service is right for my business?', 'We start with your goals, current processes and the friction your team encounters. From there, we can identify a suitable service area and agree on a focused next step.'],
  ['How long does implementation take?', 'Timing depends on the workflow, integrations, access and review needs. We scope the work together before confirming a practical plan.'],
  ['Will it integrate with my existing tools?', 'We review the tools you already use and verify available integration options before recommending an approach.'],
  ['Do you provide ongoing support?', 'We can review, maintain and refine systems after launch. The support approach is agreed based on your needs.'],
  ['Can I automate only one part of my business?', 'Yes. A focused process or handoff can be a sensible place to begin; the work does not need to cover your entire operation.'],
]

export const processSteps = [
  { number: '01', title: 'DISCOVER', copy: 'Understand your goals, workflows and challenges.' },
  { number: '02', title: 'BUILD', copy: 'Design and develop the right automation.' },
  { number: '03', title: 'INTEGRATE', copy: 'Connect with your existing tools and systems.' },
  { number: '04', title: 'OPTIMIZE', copy: 'Monitor, refine and scale for better results.' },
]
