export const identityFaq = [
  { question: 'Who is Shubham Shinde?', answer: 'Shubham Shinde is a design lead, art director and hands-on designer based in Bengaluru, India. He is Graphic Design Lead at WizCommerce and also takes on selected freelance work.' },
  { question: 'What can I hire Shubham for?', answer: 'Shubham designs brand identities, websites and product launches. He also works with studios and marketing teams on art direction, film and motion design.' },
  { question: 'Can we work together remotely?', answer: 'Yes. Shubham is based in Bengaluru, India, and is available for remote projects with teams in India, the US and Australia. Include your time zone and any key review dates in your brief.' },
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
