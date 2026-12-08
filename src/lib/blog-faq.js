export const blogFaq = {
  'brand-designer-bengaluru-how-to-hire': [
    { question: 'What should I look for in a brand designer’s portfolio?', answer: 'Look for projects close to the work you need, then check how the identity behaves across real touchpoints. A case study should make the designer’s role, the problem and the decisions understandable.' },
    { question: 'Does my brand designer need to be based in Bengaluru?', answer: 'Not always. Location matters more when a project depends on in-person site visits or workshops; teams working mainly on digital projects can collaborate remotely.' },
    { question: 'What should I include in a design brief?', answer: 'Share what the business does, who it serves, what has changed, where the identity appears and what is difficult today. Add references with a note about the quality you want, rather than asking for a copy.' },
  ],
  'logo-vs-brand-identity': [
    { question: 'Can I start with a logo and build the identity later?', answer: 'Yes. Ask the designer to make choices that leave room for a broader system: a mark that works in one colour, type that can be sourced and used consistently, and files your team can keep.' },
    { question: 'Is a brand identity just a logo guide?', answer: 'No. A guide explains the identity. The identity itself is the connected set of visual decisions and examples that helps a business show up consistently.' },
    { question: 'What should a practical brand identity include?', answer: 'It depends on the business’s touchpoints, but a useful starting set can include logo variations, type and colour guidance, an image or graphic language, examples in real formats, and source files with clear usage notes.' },
  ],
  'rebranding-checklist-indian-startups': [
    { question: 'When should a startup consider rebranding?', answer: 'Consider it when the business, audience, offer or product family has changed, or when the current identity has become inconsistent. A familiar look alone is not a reason to rebrand.' },
    { question: 'What should a startup audit before a rebrand?', answer: 'Collect the real places people encounter the brand: website pages, proposals, product interfaces, social posts, packaging, signage, presentations and email templates. Note who owns each touchpoint and how often it changes.' },
    { question: 'Can a rebrand guarantee better business metrics?', answer: 'No. Set observable design outcomes instead, such as making the offer easier to explain, key pages easier to navigate, or materials more consistent.' },
  ],
  'webflow-vs-wordpress-small-business-india': [
    { question: 'Should a small business choose Webflow or WordPress?', answer: 'Webflow may fit a team that wants in-context visual editing and a modest set of page types. WordPress may fit a business that needs a broad publishing ecosystem and can own updates, backups and plugin choices.' },
    { question: 'Who should maintain the website after launch?', answer: 'Decide who will make routine content changes and who owns platform updates, backups, integrations and support. Test the editing workflow with the person who will actually use it.' },
    { question: 'What should I compare before choosing a website platform?', answer: 'List the site’s page types, languages, forms, booking or commerce needs, integrations and publishing owners. Compare each platform against those requirements, then try the editing workflow before launch.' },
  ],
  'pindrop-pinterest-references-for-ai-video': [
    { question: 'How do I use PinDrop?', answer: 'Paste a public Pinterest board link, preview the clips, uncheck anything you do not need, then download selected clips individually or as a zip.' },
    { question: 'Can PinDrop access private Pinterest boards?', answer: 'No. PinDrop works with public content and cannot access private boards. A public link is not a licence to republish someone else’s work.' },
    { question: 'Does PinDrop connect to Claude or download videos for reposting?', answer: 'No. It does not connect to Claude or another video generator. The tool gathers clips as references for creative work; the clips remain their creators’ work.' },
  ],
};

export const blogFaqSchema = (slug, canonical) => ({
  '@type': 'FAQPage',
  '@id': `${canonical}#faq`,
  mainEntity: (blogFaq[slug] || []).map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});
