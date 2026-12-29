export const identityFaq = [
  { question: 'Who is Shubham Shinde?', answer: 'I’m a design lead and art director with 7+ years across SaaS, film and brand work. I lead design at WizCommerce, a B2B commerce software company, and take a small number of freelance projects as Studio Shubham.' },
  { question: 'What is Studio Shubham?', answer: 'Studio Shubham is an independent design studio by Shubham Shinde, for founder-led brands. I’m based in Bengaluru, India. You work directly with me on brand identity, websites and launch films.' },
  { question: 'What kind of design work do you do?', answer: 'Brand identity, website design, art direction and motion. I take projects from founder-led teams in B2B SaaS, fintech and wealth management, and my background includes documentary motion design at Prachyam.' },
  { question: 'Can Studio Shubham publish my website?', answer: 'Yes. I can build and publish your site in Framer or hand off responsive Figma files to your developers. If you’re keeping your existing platform, I can design around it.' },
  { question: 'Who do you work with, and where?', answer: 'I work remotely with teams in the US, Australia and India. The whole project can run online, from the first call to the final files.' },
  { question: 'What does Studio Shubham charge for a launch?', answer: 'I quote each launch individually. The fee depends on the brand work, number of page layouts, whether you need a live build and how much animation the film requires. Send a brief and target date. I’ll confirm the scope, timeline and fee in writing. A free brand or website audit is available as a first step.' },
  { question: 'Where can I see your work?', answer: 'The work and case study pages show the Daulat wealth-management website, WizCommerce’s B2B Commerce Benchmark Report and WizCRM landing page, Ecolab event films, Phyllo social graphics and Prachyam documentaries. Self-initiated concepts are labelled as concepts.' },
];

// Services page questions. Answers stay free of prices and fixed timelines: both are agreed per project.
export const servicesFaq = [
  { question: 'What does Studio Shubham take on?', answer: 'Brand identity, website design, art direction and motion, for founder-led teams in B2B SaaS, fintech and wealth management. I can handle a complete launch, from identity to website and product film. Choose a Figma handoff or a live Framer build.' },
  { question: 'Who does the work?', answer: 'I do. Studio Shubham is one designer, Shubham Shinde, who directs the work and makes it. You talk to the person designing your project from the first call to the final files.' },
  { question: 'How does a project start?', answer: 'With a short brief: what you are building, who it is for, what is not working yet and where the work needs to show up. From that we agree the deliverables, timeline and fee in writing before any work begins.' },
  { question: 'How is a project priced?', answer: 'By scope. Choose a design package or send a custom brief. The fee is agreed in writing before the project starts. If you are not ready for a full project, ask for a free brand or website audit first.' },
  { question: 'How long does a project take?', answer: 'It depends on the scope, so the timeline is set with the brief rather than assumed in advance. If you already have a launch date or an event in view, share it at the start and we plan the work around it.' },
  { question: 'Do you work with teams in the US and Australia?', answer: 'Yes. I work remotely with teams in the US, Australia and India, and the whole project can run online from brief to handover.' },
];

export const faqSchema = (pageUrl, items) => ({
  '@type': 'FAQPage',
  '@id': `${pageUrl}#faq`,
  url: pageUrl,
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

export const identityFaqSchema = (pageUrl) => faqSchema(pageUrl, identityFaq);
