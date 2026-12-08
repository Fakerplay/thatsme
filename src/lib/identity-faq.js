export const identityFaq = [
  { question: 'Who is Shubham Shinde?', answer: 'Shubham Shinde is a design lead, art director and hands-on designer based in Bengaluru, India. He is Graphic Design Lead at WizCommerce and also takes on selected freelance work.' },
  { question: 'What kind of design work does he do?', answer: 'His work spans brand identity, website design, art direction, film and motion.' },
  { question: 'Where is he based?', answer: 'Shubham is based in Bengaluru, India, and works with teams across India.' },
  { question: 'How does a project start?', answer: 'Start by emailing a short brief with the context, audience, what you need help with and any dates already in view. The deliverables, timeline and fee are agreed from the brief before work begins.' },
  { question: 'Where can I see his work?', answer: 'Explore selected projects and case studies on this portfolio, including work for Ecolab, Phyllo, Daulat, Studio Vistara and WizCommerce. Self-initiated concepts are labelled as concepts.' },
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
