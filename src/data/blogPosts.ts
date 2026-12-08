export type BlogContentBlock =
  | { type: 'heading'; id: string; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'image'; src: string; alt: string; caption?: string }

export type BlogPost = {
  id: string
  slug: string
  title: string
  category: string
  description: string
  featuredImage: string
  imageAlt: string
  author?: string
  publicationDate?: string
  readingTime: string
  content: BlogContentBlock[]
  featured: boolean
  status: 'draft' | 'published'
  seoTitle: string
  metaDescription: string
}

export const blogCategories = [
  'Artificial Intelligence',
  'Workflow Automation',
  'Sales & Marketing',
  'Customer Experience',
  'Business Growth',
  'AI Integration',
]

export const blogPosts: BlogPost[] = [
  {
    id: 'featured-ai-automation',
    slug: 'how-ai-automation-is-changing-business',
    title: 'HOW AI AUTOMATION IS CHANGING THE WAY BUSINESSES WORK.',
    category: 'Artificial Intelligence',
    description: 'A practical look at how AI and automation are reshaping operations, improving productivity and creating new opportunities for growth.',
    featuredImage: '/images/ai-assistants.jpeg',
    imageAlt: 'Human profile beside a luminous AI automation interface',
    readingTime: '4 MIN READ',
    featured: true,
    status: 'draft',
    seoTitle: 'How AI Automation Is Changing Business | ZELVIX',
    metaDescription: 'A practical look at how AI and automation can reshape business operations, improve productivity and create room for growth.',
    content: [
      { type: 'heading', id: 'work-before-tools', text: 'Start with the work, not the tools' },
      { type: 'paragraph', text: 'AI automation is most useful when it begins with a clear view of the work people already do. Teams often spend valuable time moving information between systems, answering the same routine questions, preparing updates or checking that a handoff has happened. These moments are easy to overlook because each one feels small. Together, they shape how smoothly a business operates.' },
      { type: 'paragraph', text: 'Automation can connect repeatable steps and let AI assist with tasks that involve language, search or classification. The opportunity is not to automate everything. It is to give people fewer manual steps to repeat and better information when they need to make a decision.' },
      { type: 'quote', text: 'Good automation makes the next useful action clearer for both people and systems.' },
      { type: 'heading', id: 'combine-strengths', text: 'Combine the strengths of people and systems' },
      { type: 'paragraph', text: 'Traditional automation is well suited to clear rules: when a form arrives, create a record; when a status changes, notify the right person. AI can help interpret less structured inputs, find relevant material or prepare a first draft. A thoughtful workflow can bring these strengths together while keeping review points where context and judgment matter.' },
      { type: 'image', src: '/images/workflow-automation.jpeg', alt: 'Connected workflow information displayed beside a person working at a computer', caption: 'Start with the handoffs and repeatable tasks in your own process.' },
      { type: 'heading', id: 'build-trust', text: 'Build trust into the process' },
      { type: 'paragraph', text: 'A dependable system needs clear boundaries. Decide which information an assistant can use, what actions it may take, and when a person should review the result. Make exceptions visible and give the team a way to correct a process when real work does not match the expected path.' },
      { type: 'paragraph', text: 'These choices also make it easier to explain a new workflow to the people who will use it. If the system is understandable, adjustable and connected to a real need, adoption becomes part of the design rather than a final step.' },
      { type: 'heading', id: 'choose-a-start', text: 'Choose a practical place to begin' },
      { type: 'paragraph', text: 'Look for work that happens regularly, follows a recognizable pattern and causes friction when handled manually. Map the current steps, including the unusual cases, then decide what should stay with a person. A focused first workflow can reveal what data, permissions and integrations a larger program would need.' },
      { type: 'list', items: ['Describe the task and who depends on it.', 'Identify repeated steps, handoffs and exceptions.', 'Agree on human review and escalation points.', 'Review the process after people begin using it.'] },
      { type: 'paragraph', text: 'AI automation is changing how businesses work by making practical systems more adaptable. The best starting point is still human: understand the work, involve the people doing it, and build technology around a useful outcome.' },
    ],
  },
  {
    id: 'automate-repetitive-tasks',
    slug: 'five-repetitive-tasks-to-automate',
    title: 'FIVE REPETITIVE TASKS YOUR BUSINESS SHOULD AUTOMATE',
    category: 'Workflow Automation',
    description: 'Simple, high-impact automation ideas that can save time and reduce costs.',
    featuredImage: '/images/workflow-automation.jpeg',
    imageAlt: 'A connected automation workflow with a human working beside the interface',
    readingTime: '4 MIN READ',
    featured: false,
    status: 'draft',
    seoTitle: 'Five Repetitive Tasks to Automate | ZELVIX',
    metaDescription: 'Explore five practical repetitive business tasks that may be suitable for workflow automation.',
    content: [
      { type: 'heading', id: 'look-for-repetition', text: 'Look for repetition hiding in plain sight' },
      { type: 'paragraph', text: 'A useful automation candidate is not always a complex process. It may be a small task that returns every day: copying a detail from one tool to another, checking for a missing field, sending a routine update or reminding someone that a decision is waiting. The best first step is to observe the work and ask the people doing it where repetition creates friction.' },
      { type: 'paragraph', text: 'The examples below are starting points, not a checklist to automate without review. Each organization has different policies, tools and exceptions. Confirm that the process is stable enough to map and that the information can be handled appropriately before designing a system.' },
      { type: 'heading', id: 'five-candidates', text: 'Five tasks worth examining' },
      { type: 'list', items: ['Re-entering the same customer or order details across systems.', 'Routing requests to the right team and confirming receipt.', 'Sending a reminder when an approval or response is pending.', 'Preparing recurring summaries from information already captured.', 'Organizing documents and notifying the people who need to review them.'] },
      { type: 'image', src: '/images/blog-task-automation.jpeg', alt: 'A person using a laptop with a connected business dashboard', caption: 'Map where information is entered, moved and reviewed.' },
      { type: 'heading', id: 'check-exceptions', text: 'Check the exceptions before you automate' },
      { type: 'paragraph', text: 'A process may appear routine until a value is missing, a customer needs special handling or a request arrives in an unfamiliar format. Write down what happens in these cases. A robust workflow should route unusual situations to a person instead of forcing them through a rule that does not fit.' },
      { type: 'quote', text: 'Automate the repeatable path. Make the exception path clear.' },
      { type: 'heading', id: 'start-small', text: 'Start with one clear outcome' },
      { type: 'paragraph', text: 'Choose a single task with a visible owner and a clear definition of done. Record the current steps, confirm which tools and data are involved, and agree how the team will review the result. Then refine the workflow with feedback. A small, well-understood system is a stronger foundation than a broad automation built on assumptions.' },
    ],
  },
  {
    id: 'ai-agents-and-automation',
    slug: 'ai-agents-vs-traditional-automation',
    title: 'AI AGENTS VS. TRADITIONAL AUTOMATION',
    category: 'Artificial Intelligence',
    description: 'Understand the differences, when to use each and how they can work together.',
    featuredImage: '/images/blog-ai-stack.jpeg',
    imageAlt: 'A hand selecting a luminous AI and technology interface',
    readingTime: '4 MIN READ',
    featured: false,
    status: 'draft',
    seoTitle: 'AI Agents vs. Traditional Automation | ZELVIX',
    metaDescription: 'Understand how rule-based automation and AI agents differ, when each is useful and how they can work together.',
    content: [
      { type: 'heading', id: 'two-approaches', text: 'Two approaches to different kinds of work' },
      { type: 'paragraph', text: 'Traditional automation follows steps and conditions that are explicitly defined. It is useful when the inputs are structured and the desired action is predictable: copy a value, create a record, route a request or send a notification. Its consistency comes from doing the same thing when the same conditions are met.' },
      { type: 'paragraph', text: 'An AI agent uses a model to interpret a task, work with available context and select from actions it has been permitted to use. This can help when a request is expressed in natural language or when information needs to be summarized or classified. It also introduces more variability, so permissions, testing and human review matter.' },
      { type: 'image', src: '/images/ai-assistants.jpeg', alt: 'An AI assistant interface beside a monochromatic human portrait', caption: 'Use AI where interpretation adds value; keep clear rules for deterministic steps.' },
      { type: 'heading', id: 'select-the-fit', text: 'Choose based on the task' },
      { type: 'list', items: ['Use rule-based automation for stable, repeatable steps with clear conditions.', 'Consider AI assistance for language, retrieval, summarization or classification tasks.', 'Keep a person involved when decisions are sensitive, ambiguous or consequential.', 'Combine both when AI can interpret information and a defined workflow can safely route the next step.'] },
      { type: 'heading', id: 'design-guardrails', text: 'Design the boundaries first' },
      { type: 'paragraph', text: 'Before giving an agent access to tools, define the information it may see, the actions it may take and what it must not do. Limit access to what the task requires. Provide a clear route to ask for help when context is missing or confidence is not sufficient.' },
      { type: 'quote', text: 'A capable agent is not a substitute for a well-defined job and a safe operating boundary.' },
      { type: 'heading', id: 'work-together', text: 'Let the approaches complement each other' },
      { type: 'paragraph', text: 'A practical design can use AI to extract details from a request, then use established rules to validate required fields and route it. A human can review the output before an important action is taken. This keeps predictable work dependable while using AI selectively where it can reduce manual interpretation.' },
      { type: 'paragraph', text: 'Start with the workflow and its risks, not the label attached to a technology. The right solution may be a simple automation, a supervised assistant or a combination that is measured and refined over time.' },
    ],
  },
  {
    id: 'smarter-sales-pipeline',
    slug: 'smarter-sales-pipeline-with-ai',
    title: 'BUILDING A SMARTER SALES PIPELINE WITH AI',
    category: 'Sales & Marketing',
    description: 'Use automation to capture, qualify and nurture leads more effectively.',
    featuredImage: '/images/blog-task-automation.jpeg',
    imageAlt: 'A business dashboard with connected data and a lime-lit chart',
    readingTime: '4 MIN READ',
    featured: false,
    status: 'draft',
    seoTitle: 'Building a Smarter Sales Pipeline with AI | ZELVIX',
    metaDescription: 'A practical guide to connecting lead capture, qualification and follow-up with sales and marketing automation.',
    content: [
      { type: 'heading', id: 'map-the-journey', text: 'Map how a lead moves through your business' },
      { type: 'paragraph', text: 'A pipeline depends on many small handoffs: a prospect submits a form, information reaches a customer record, someone reviews the request, and the next conversation is scheduled. When these steps live in different tools or rely on memory, it can become hard to know what happened and who should act next.' },
      { type: 'paragraph', text: 'Begin by documenting the current path from first contact to a meaningful sales conversation. Include the sources of leads, the information your team needs, the criteria used to prioritize work and the points where a person makes a judgment.' },
      { type: 'heading', id: 'automate-the-coordination', text: 'Automate coordination, not the relationship' },
      { type: 'list', items: ['Capture form details consistently and flag missing information.', 'Keep customer records synchronized where integrations permit.', 'Route a request to the right owner using agreed business rules.', 'Schedule follow-up reminders based on context and consent.', 'Summarize pipeline activity so a person can review the next step.'] },
      { type: 'image', src: '/images/sales-marketing.jpeg', alt: 'A person interacting with an illuminated sales analytics display', caption: 'Use connected signals to support a clearer next action.' },
      { type: 'heading', id: 'use-ai-carefully', text: 'Use AI where it helps the team understand context' },
      { type: 'paragraph', text: 'AI may help summarize a conversation, organize an inbound request or draft a response for review. It should not make unsupported promises or send messages without clear rules. Define how customer data is used, what needs approval and how the team can correct an inaccurate summary.' },
      { type: 'quote', text: 'A smarter pipeline makes the next conversation easier to prepare for.' },
      { type: 'heading', id: 'review-the-process', text: 'Review the pipeline as a whole' },
      { type: 'paragraph', text: 'After connecting a workflow, ask whether information is reaching the right people and whether the process makes the customer experience more coherent. Look for duplicate records, unclear ownership and touchpoints that feel unnecessary. A system is useful when it helps people respond with relevant context, not simply when it sends more messages.' },
    ],
  },
  {
    id: 'customer-support-future',
    slug: 'future-of-customer-support-automation',
    title: 'THE FUTURE OF CUSTOMER SUPPORT AUTOMATION',
    category: 'Customer Experience',
    description: 'How AI is making customer support faster, more consistent and scalable.',
    featuredImage: '/images/customer-support.jpeg',
    imageAlt: 'A connected customer support and information dashboard',
    readingTime: '4 MIN READ',
    featured: false,
    status: 'draft',
    seoTitle: 'The Future of Customer Support Automation | ZELVIX',
    metaDescription: 'Explore thoughtful customer support automation, from routine answers to clear escalation paths for complex requests.',
    content: [
      { type: 'heading', id: 'support-is-a-system', text: 'Support is a system of connected moments' },
      { type: 'paragraph', text: 'A customer may ask a question in chat, email or a messaging channel. The support team needs the conversation, relevant account details and a reliable way to decide what happens next. Automation can help organize those moments so requests are acknowledged, routed and tracked consistently.' },
      { type: 'paragraph', text: 'AI assistants can help answer well-understood routine questions when they are grounded in maintained information. Ticket automation can categorize requests and direct them to the right team. Neither should make it difficult for a customer to reach a person when a situation calls for care or judgment.' },
      { type: 'image', src: '/images/workflow-automation.jpeg', alt: 'A support workflow with connected information and routing steps', caption: 'Clear routing helps teams see where a request needs attention.' },
      { type: 'heading', id: 'design-handoffs', text: 'Design a thoughtful handoff to people' },
      { type: 'list', items: ['Make the automated assistant clear about what it can help with.', 'Use approved and current support content as its source.', 'Keep context when a conversation moves to a team member.', 'Route uncertain, sensitive or complex requests to a person.', 'Review unresolved questions to find gaps in the knowledge base.'] },
      { type: 'heading', id: 'measure-quality', text: 'Pay attention to quality, not just volume' },
      { type: 'paragraph', text: 'A support flow should be evaluated by whether it helps a customer reach a useful answer. Review escalations, repeated questions and cases where a customer has to start over. These patterns can reveal unclear content or a routing rule that needs improvement.' },
      { type: 'quote', text: 'Automation should make support easier to reach, not harder to escape.' },
      { type: 'heading', id: 'keep-learning', text: 'Keep the system current' },
      { type: 'paragraph', text: 'Products, policies and customer needs change. Assign ownership for maintaining knowledge sources and periodically test common paths. A well-designed support system gives the team control over its information and makes it straightforward to update an answer or change an escalation rule.' },
    ],
  },
  {
    id: 'identify-automation-opportunities',
    slug: 'identify-automation-opportunities',
    title: 'HOW TO IDENTIFY AUTOMATION OPPORTUNITIES IN YOUR BUSINESS',
    category: 'Business Growth',
    description: 'A step-by-step guide to finding the right business processes to automate.',
    featuredImage: '/images/blog-ai-implementation.jpeg',
    imageAlt: 'A business professional reviewing a complex workflow diagram',
    readingTime: '4 MIN READ',
    featured: false,
    status: 'draft',
    seoTitle: 'Identify Automation Opportunities in Your Business | ZELVIX',
    metaDescription: 'A practical framework for mapping business processes and choosing an appropriate first automation opportunity.',
    content: [
      { type: 'heading', id: 'observe-the-work', text: 'Observe the work as it happens' },
      { type: 'paragraph', text: 'An opportunity often appears in the gap between tools or teams. Watch a process from its trigger to its outcome and note where someone copies information, checks status, waits for an approval or resolves an exception. Ask the people involved what makes the task difficult and what a better outcome would look like.' },
      { type: 'paragraph', text: 'Avoid deciding on a solution before you understand the process. A task may be repetitive because a form is confusing, an ownership decision is unclear or a system does not share information. Automation may help, but process clarity can sometimes solve the underlying issue more directly.' },
      { type: 'image', src: '/images/blog-manual-workflows.jpeg', alt: 'An operations concept showing information moving through a digital process', caption: 'Map the current steps before choosing what to automate.' },
      { type: 'heading', id: 'compare-candidates', text: 'Compare candidate processes' },
      { type: 'list', items: ['Frequency: how often does the process occur?', 'Consistency: are the steps and inputs reasonably stable?', 'Impact: what does delay or rework mean for the people involved?', 'Exceptions: how often does the process require human judgment?', 'Readiness: are the necessary tools, data and owners available?'] },
      { type: 'heading', id: 'choose-one-workflow', text: 'Choose a contained first workflow' },
      { type: 'paragraph', text: 'A good first project has a clear boundary, a person who owns the process and a way to review whether it is working. Define what the workflow should do, what it must not do and when it should hand control back to a person. Keep the scope small enough that the team can learn from the first version.' },
      { type: 'quote', text: 'The best first automation is the one your team can understand, test and improve.' },
      { type: 'heading', id: 'review-and-expand', text: 'Review before you expand' },
      { type: 'paragraph', text: 'Once a workflow is in use, gather feedback from its users. Check whether the information is accurate, whether exceptions are handled clearly and whether any new manual work has been introduced elsewhere. Use what you learn to refine the process before connecting more tasks.' },
    ],
  },
  {
    id: 'ai-integration-business',
    slug: 'what-to-know-about-ai-integration',
    title: 'WHAT EVERY BUSINESS SHOULD KNOW ABOUT AI INTEGRATION',
    category: 'AI Integration',
    description: 'Key considerations, common challenges and best practices for successful AI integration.',
    featuredImage: '/images/blog-ai-stack.jpeg',
    imageAlt: 'A hand connecting business data with a luminous AI interface',
    readingTime: '4 MIN READ',
    featured: false,
    status: 'draft',
    seoTitle: 'What Every Business Should Know About AI Integration | ZELVIX',
    metaDescription: 'Key considerations for integrating AI into existing business tools, workflows and data practices.',
    content: [
      { type: 'heading', id: 'integration-starts-with-context', text: 'Integration starts with context' },
      { type: 'paragraph', text: 'Adding AI to a workflow is not only a technical connection. Teams need to know what information the system can use, where that information comes from and how its output will affect the next step. Start with a specific task and map its users, data sources and expected outcome before selecting a model or integration path.' },
      { type: 'paragraph', text: 'Existing tools may expose different permissions, APIs and data formats. Verify what is available in your environment and involve the people responsible for security, privacy and system administration early. A proof of concept should use approved data and a clearly limited scope.' },
      { type: 'image', src: '/images/blog-ai-stack.jpeg', alt: 'A digital AI interface connected to technology and information sources', caption: 'Understand how information and decisions move across the stack.' },
      { type: 'heading', id: 'address-common-challenges', text: 'Plan for common challenges' },
      { type: 'list', items: ['Incomplete or inconsistent information can lead to unreliable outputs.', 'A workflow may lack a clear owner for review and maintenance.', 'Permissions may grant wider access than the task requires.', 'Users may not know when to trust, verify or escalate a result.', 'An integration may change as vendors update their products.'] },
      { type: 'heading', id: 'build-responsibly', text: 'Build with boundaries and review' },
      { type: 'paragraph', text: 'Limit access to the information and actions needed for the task. Make it clear when AI has contributed to an output, and provide human review where an incorrect result could create a meaningful problem. Keep logs and feedback channels appropriate to your policies so teams can investigate issues and improve the system.' },
      { type: 'quote', text: 'An AI integration is only as useful as the workflow, data and safeguards around it.' },
      { type: 'heading', id: 'maintain-the-system', text: 'Treat integration as ongoing work' },
      { type: 'paragraph', text: 'After launch, monitor whether the integration remains useful as tools, information and processes change. Assign owners for updates, test important paths and document how to pause or adjust the system. Integrating AI responsibly is a continuing practice of validating usefulness, safety and fit with the people who rely on it.' },
    ],
  },
]

export const featuredBlogPost = blogPosts[0]
export const listingBlogPosts = blogPosts.filter((post) => !post.featured)
