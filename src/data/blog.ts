export type BlogArticle = {
  category: string
  readingTime: string
  title: string
  image: string
  imageAlt: string
  href: string | null
}

export const blogArticles: BlogArticle[] = [
  {
    category: 'STRATEGY',
    readingTime: '6 MIN READ',
    title: "THE HIDDEN COST OF MANUAL WORKFLOWS: WHAT YOUR TEAM'S TIME IS REALLY WORTH",
    image: '/images/blog-manual-workflows.jpeg',
    imageAlt: 'Businessman pointing to a declining lime-lit financial graph',
    href: null,
  },
  {
    category: 'TOOLS',
    readingTime: '8 MIN READ',
    title: 'THE AI STACK: 7 TOOLS EVERY AUTOMATION-READY BUSINESS IS USING RIGHT NOW',
    image: '/images/blog-ai-stack.jpeg',
    imageAlt: 'Hand interacting with glowing AI interface icons above a laptop',
    href: null,
  },
  {
    category: 'AUTOMATION',
    readingTime: '5 MIN READ',
    title: 'HOW WE AUTOMATED A 40-HOUR-PER-WEEK TASK DOWN TO 2 HOURS',
    image: '/images/blog-task-automation.jpeg',
    imageAlt: 'Hands typing on a laptop with lime automation dashboards',
    href: null,
  },
  {
    category: 'STRATEGY',
    readingTime: '6 MIN READ',
    title: 'WHY MOST AI IMPLEMENTATIONS FAIL AND HOW TO MAKE SURE YOURS DOES NOT',
    image: '/images/blog-ai-implementation.jpeg',
    imageAlt: 'Businessman studying a large wall of interconnected workflow diagrams',
    href: null,
  },
]
