export const blogFaq = {
  'brand-designer-bengaluru-how-to-hire': [
    { question: 'What should I look for in a brand designer’s portfolio?', answer: 'Look for projects close to the work you need, then check how each identity behaves across real touchpoints such as signage, print, websites and motion. A good case study makes the designer’s role, the problem and the decisions clear.' },
    { question: 'Does my brand designer need to be based in Bengaluru?', answer: 'Not always. Location matters when a project depends on site visits, workshops or checking print in person. For identities, websites and films, many teams work with a remote designer; Shubham Shinde works remotely with teams in the US, Australia and India.' },
    { question: 'What should I include in a design brief?', answer: 'Say what the business does, who it serves, what has changed, where the identity appears and what is difficult today. Add references with a sentence on the quality you want from each, rather than asking for a copy.' },
    { question: 'How does a project with Shubham Shinde start?', answer: 'It starts with a short brief covering the context, the audience, what is needed and the dates in view. The deliverables, timeline and fee are agreed in writing before work begins, and a free brand or website audit is available as a first step.' },
  ],
  'logo-vs-brand-identity': [
    { question: 'What is the difference between a logo and a brand identity?', answer: 'A logo is one recognisable mark. A brand identity is the wider set of decisions around it, including typefaces, colour, imagery, layout and the rules for using them, so that everything a business publishes looks like it belongs together.' },
    { question: 'Can I start with a logo and build the identity later?', answer: 'Yes. Ask the designer to make choices that leave room for a wider system: a mark that works in one colour and at small sizes, typefaces you can license and use consistently, and source files your team keeps.' },
    { question: 'Is a brand identity the same as a brand guidelines document?', answer: 'No. The guidelines explain the identity. The identity itself is the connected set of visual decisions, and the examples that show it working on real formats such as a website, a deck or a sign.' },
    { question: 'What should a practical brand identity include?', answer: 'It depends on where the business meets people, but a useful starting set includes logo versions, type and colour guidance, an image or graphic language, examples on real formats, and source files with clear usage notes.' },
  ],
  'rebranding-checklist-indian-startups': [
    { question: 'When should a startup consider rebranding?', answer: 'Consider it when the business, the audience, the offer or the product family has changed, or when the identity has become inconsistent across channels. A look that feels familiar to the team is not on its own a reason to rebrand.' },
    { question: 'What should a startup audit before a rebrand?', answer: 'Collect the real places people meet the brand: website pages, proposals, product screens, social posts, packaging, signage, sales decks and email templates. Note who owns each one and how often it changes.' },
    { question: 'Should we check trademarks before renaming a startup in India?', answer: 'Yes. Run an early search on the Trade Marks Registry’s public trade mark search before committing to a name, then ask a trademark attorney and your company secretary or accountant what filings the change needs.' },
    { question: 'Can a rebrand guarantee better business metrics?', answer: 'No. Set outcomes you can observe instead: the offer is easier to explain, key pages are easier to navigate, and materials look like they belong together.' },
  ],
  'webflow-vs-wordpress-small-business-india': [
    { question: 'Should a small business choose Webflow or WordPress?', answer: 'Webflow suits a team that wants visual editing, a modest set of page types and hosting managed by the platform. WordPress suits a business that needs a large plugin ecosystem or a big publishing operation and has someone to own updates, backups and plugin choices.' },
    { question: 'Can content editors break the design in Webflow?', answer: 'Webflow’s edit mode lets content editors update copy, media and CMS content but not make structural or style changes, which protects the layout. Site managers can also lock specific elements.' },
    { question: 'Who maintains a WordPress site after launch?', answer: 'On WordPress.com, hosting, updates and backups are handled for you. On self-hosted WordPress.org, you or your host are responsible, and WordPress recommends backing up and checking plugin and theme compatibility before each update.' },
    { question: 'What should I compare before choosing a website platform?', answer: 'List the site’s page types, languages, forms, booking or commerce needs, integrations and who will publish. Compare each platform against that list, then have the person who will edit the site try the workflow before launch.' },
  ],
  'pindrop-pinterest-references-for-ai-video': [
    { question: 'What is PinDrop?', answer: 'PinDrop is a free web tool by Shubham Shinde for gathering Pinterest video references. Paste a public pin or board link, preview the clips, uncheck what you do not need, and download the rest individually or as one zip.' },
    { question: 'Can PinDrop access private Pinterest boards?', answer: 'No. PinDrop works with public content only and cannot reach private boards. A public link is not a licence: the people who post content keep their rights to it.' },
    { question: 'Does PinDrop connect to Claude or other AI video tools?', answer: 'No. It does not connect to Claude or any video generator. It gives you a folder of reference clips to look at while you generate something new; the clips remain their creators’ work.' },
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
