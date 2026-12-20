export const identityFaq = [
  { question: 'Who is Shubham Shinde?', answer: 'That’s me. I’m a design lead and art director who still does the making. I lead design at WizCommerce, a B2B commerce software company, and I take on a small number of freelance projects alongside it.' },
  { question: 'What kind of design work do you do?', answer: 'Brand identity, website design, art direction, film and motion. Most of it is for B2B SaaS teams, founders and agencies.' },
  { question: 'Where are you based, and who do you work with?', answer: 'I’m in Bengaluru, India (UTC+5:30), and I take on freelance projects remotely with teams in the US, Australia and India.' },
  { question: 'How does a project start?', answer: 'Send a short brief with the context, the audience, what you need help with and any dates already in view. We agree the deliverables, timeline and fee in writing before work begins.' },
  { question: 'What does it cost?', answer: 'It depends on the scope. There are no fixed packages; the scope and fee are agreed in writing before work begins. Not ready for that? Ask for a free brand or website audit first.' },
  { question: 'Where can I see your work?', answer: 'Explore selected projects and case studies on this portfolio, including work for WizCommerce, Ecolab, Phyllo, Daulat and Studio Vistara. Self-initiated concepts are labelled as concepts.' },
];

// Services page questions. Answers stay free of prices and fixed timelines: both are agreed per project.
export const servicesFaq = [
  { question: 'What does Studio Shubham take on?', answer: 'Brand identity, website design, art direction and motion. Most projects are for founder-led teams in B2B SaaS, fintech and wealth management, and many combine two of these, such as an identity with the website that launches it.' },
  { question: 'Who does the work?', answer: 'I do. Studio Shubham is one designer, Shubham Shinde, who directs the work and makes it. You talk to the person designing your project from the first call to the final files.' },
  { question: 'How does a project start?', answer: 'With a short brief: what you are building, who it is for, what is not working yet and where the work needs to show up. From that we agree the deliverables, timeline and fee in writing before any work begins.' },
  { question: 'How is a project priced?', answer: 'By scope. There are no fixed packages, so the fee follows the actual job and is agreed in writing before the project starts. If you are not ready for a full project, ask for a free brand or website audit first.' },
  { question: 'How long does a project take?', answer: 'It depends on the scope, so the timeline is set with the brief rather than assumed in advance. If you already have a launch date or an event in view, share it at the start and we plan the work around it.' },
  { question: 'Do you work with teams outside India?', answer: 'Yes. I work remotely with teams in the US, Australia and India, and the whole project can run online from brief to handover.' },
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
