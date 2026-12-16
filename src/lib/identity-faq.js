export const identityFaq = [
  { question: 'Who is Shubham Shinde?', answer: 'That’s me. I’m a design lead and art director who still does the making. I lead design at WizCommerce, a B2B commerce software company, and I take on a small number of freelance projects alongside it.' },
  { question: 'What kind of design work do you do?', answer: 'Brand identity, website design, art direction, film and motion. Most of it is for B2B SaaS teams, founders and agencies.' },
  { question: 'Where are you based, and who do you work with?', answer: 'I’m in Bengaluru, India (UTC+5:30), and I take on freelance projects remotely with teams in the US, Australia and India.' },
  { question: 'How does a project start?', answer: 'Send a short brief with the context, the audience, what you need help with and any dates already in view. We agree the deliverables, timeline and fee in writing before work begins.' },
  { question: 'What does it cost?', answer: 'Projects start at USD 1,000, with the scope and fee agreed in writing before work begins. Not ready for that? Ask for a free brand or website audit first.' },
  { question: 'Where can I see your work?', answer: 'Explore selected projects and case studies on this portfolio, including work for WizCommerce, Ecolab, Phyllo, Daulat and Studio Vistara. Self-initiated concepts are labelled as concepts.' },
];

export const identityFaqSchema = (pageUrl) => ({
  '@type': 'FAQPage',
  '@id': `${pageUrl}#faq`,
  url: pageUrl,
  mainEntity: identityFaq.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});
