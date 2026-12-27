// Content for the free tools under /tools/. One source feeds the pages, the FAQ schema, llms.txt and the downloadable PDFs
// (scripts/build-tool-downloads.mjs), so the wording never drifts between them.
export const TOOLS_PUBLISHED = '2026-12-27';
export const TOOLS_UPDATED = '2026-12-27';

export const sources = {
  gregory: { label: 'Gregory, “AI Search Power Players”, 28 October 2026 (Business Wire)', url: 'https://finance.yahoo.com/small-business/articles/most-americas-top-financial-advisors-130000432.html' },
  broadridge: { label: 'Broadridge’s fifth annual advisor marketing survey, reported by InvestmentNews, February 2024', url: 'https://www.investmentnews.com/business-development/news/advisors-spend-almost-16k-on-marketing-strategies-study-249117' },
  formCrs: { label: 'SEC, Form CRS small entity compliance guide', url: 'https://www.sec.gov/info/smallbus/secg/form-crs-relationship-summary' },
};

export const tools = [
  {
    slug: 'ai-visibility-check', route: 'tools/ai-visibility-check/', name: 'AI Visibility Pack',
    title: 'AI is naming advisors. Is it naming you?',
    summary: 'A free pack for wealth managers and RIAs: a 15-question self-check and 25 copy-paste prompts that show whether ChatGPT, Gemini, Perplexity and Google AI Overviews recommend your firm, or someone else.',
    gets: ['The 15-question self-check, with a fix for every gap', '25 prompts and a tracking sheet for who gets named', 'An interactive version that scores as you go'],
    cta: 'Get the free pack',
  },
  {
    slug: 'wealth-website-grader', route: 'tools/wealth-website-grader/', name: 'Wealth Website Scorecard',
    title: 'Is your website turning prospects away?',
    summary: 'A free scorecard for wealth management and RIA websites: twelve yes-or-no questions, a score out of 100 across five pillars, and a fix for every gap a prospect would notice.',
    gets: ['Twelve questions a prospect silently asks', 'A fix for every gap, with worked examples', 'An interactive version that scores as you go'],
    cta: 'Get the free scorecard',
  },
];

// ---------- AI Visibility Self-Check: 15 questions, 5 groups of 3. Yes = 2, Partly = 1, No = 0, scaled to 100. ----------
export const aiCheck = {
  options: [{ label: 'Yes', value: 2 }, { label: 'Partly', value: 1 }, { label: 'No', value: 0 }],
  bands: [
    { min: 75, name: 'Easy to recommend', text: 'The basics are in place. An AI tool has enough plain, consistent information to understand who you serve. Now run the prompts below to see whether it actually names you, and where it doesn’t.' },
    { min: 45, name: 'Readable, not yet recommended', text: 'AI tools can probably tell that you exist and roughly what you do. They don’t yet have a reason to pick you for a specific question. The fixes below are ordered by how much they matter.' },
    { min: 0, name: 'Hard to find', text: 'Right now an AI tool has very little to go on. That is common, and it is fixable: start with the first two gaps below, then run the prompts so you have a baseline.' },
  ],
  groups: [
    {
      id: 'clarity', name: 'Clarity', lead: 'Can a machine say what you do, and for whom?',
      questions: [
        { q: 'Does your homepage say, in one plain sentence, who the firm serves and what it does for them?', why: 'AI tools match a question to firms whose own words answer it. “Comprehensive wealth management for individuals and families” matches nothing.', fix: 'Write one sentence that names a kind of client and a kind of help, such as “Fee-only planning for physicians in Texas”, and put it at the top of the homepage as text.' },
        { q: 'Is there a separate page for each type of client or situation you want to be recommended for?', why: 'In Gregory’s 2026 study, specialist firms with pages for a niche beat much larger firms on questions about that niche.', fix: 'Pick your two best client types and give each its own page: who they are, the decisions they face, how you help and what it costs.' },
        { q: 'Does the site state where you work, who you take on and how you charge, in plain text?', why: 'Prompts usually include a place, an amount or a fee model. If your site doesn’t say “fee-only”, “Austin” or a minimum, you can’t match them.', fix: 'Add a short “Who we work with” block: locations or states served, any minimum, and your fee model in one line.' },
      ],
    },
    {
      id: 'crawlable', name: 'Crawlable', lead: 'Can the engines actually read the site?',
      questions: [
        { q: 'Is your key information real text on the page, not inside images, PDFs, sliders or video?', why: 'Text baked into a hero image or a brochure PDF is often skipped. If you can’t select it with a cursor, assume a crawler can’t read it.', fix: 'Move the headline, services, fees and team details into normal page text. Keep the brochure PDF as an extra, not the only copy.' },
        { q: 'Does your robots.txt let search and AI crawlers in, including Googlebot, Bingbot, OAI-SearchBot and PerplexityBot?', why: 'Some hosting and security services block AI crawlers by default. A blocked crawler can’t quote you.', fix: 'Open yourfirm.com/robots.txt. If any of those crawlers are disallowed, ask whoever runs the site to allow them on public pages.' },
        { q: 'Does each important page have a descriptive title and one clear main heading that says what the page is about?', why: 'Titles and headings are the first things a crawler uses to decide what a page answers. “Home” and “Services” say nothing.', fix: 'Rename page titles and main headings so they describe the content, for example “Financial planning for dentists | Firm name”.' },
      ],
    },
    {
      id: 'answers', name: 'Answers', lead: 'Do you answer what buyers really ask?',
      questions: [
        { q: 'Does the site answer buyers’ real questions, such as fees, minimums and how the first meeting works, in the first sentence or two?', why: 'AI answers are assembled from short passages that respond directly to a question. Long preambles get passed over.', fix: 'List the ten questions prospects ask on first calls. Answer each on the site, with the answer first and the detail after.' },
        { q: 'Do your key pages carry a short questions-and-answers section as visible text?', why: 'A question written the way a client would ask it, followed by a plain answer, is the easiest thing for an AI tool to lift and credit.', fix: 'Add four to six real questions and answers to the homepage, each niche page and the fees page.' },
        { q: 'Are your articles and guides signed by a named person, with credentials and a date?', why: 'For financial topics, search engines say they look for content tied to a qualified, identifiable author, and a date shows it is current.', fix: 'Add the author’s name, role and credentials (CFP, CFA and so on) and a published or updated date to every article.' },
      ],
    },
    {
      id: 'entity', name: 'Consistency', lead: 'Is the firm the same everywhere it appears?',
      questions: [
        { q: 'Are the firm’s name, address and phone number identical on your site, Google Business Profile, LinkedIn and your regulator’s public listing?', why: 'Mismatched names and addresses make it harder for a machine to be sure two listings are the same firm.', fix: 'Choose one exact form of the name and address. Correct every profile to match, starting with Google Business Profile and LinkedIn.' },
        { q: 'Does the site include basic structured data that names the organisation and links to its official profiles?', why: 'It is inexpensive hygiene, not a magic switch: it states plainly who you are and which profiles belong to you.', fix: 'Ask your developer to add Organization or FinancialService schema with the firm’s name, URL, address and “sameAs” links.' },
        { q: 'Does each adviser have a bio page with credentials and links to their public profiles?', why: 'People ask AI tools about advisers by name. A bio with credentials and outside links gives it something to confirm.', fix: 'Give each adviser their own page: role, credentials, who they work with, and links to LinkedIn and their regulatory record.' },
      ],
    },
    {
      id: 'mentions', name: 'Mentions', lead: 'Does anyone else vouch for you?',
      questions: [
        { q: 'Is the firm listed, with a complete profile, in the directories buyers and AI tools use for your niche?', why: 'In Gregory’s study, directories and listing sites were cited in 25% of AI answers about choosing an adviser.', fix: 'Complete your profiles on the directories that fit, such as NAPFA, XY Planning Network, the CFP Board’s Let’s Make a Plan, or SEBI’s list of registered intermediaries in India.' },
        { q: 'In the last 12 months, has a publication quoted or profiled the firm in connection with its speciality?', why: 'Business and financial media appeared in 24% of answers in the same study, and coverage tied to a niche lifted the firms it named.', fix: 'Offer one specific, useful point of view to a trade or local publication your clients read. One relevant mention beats ten generic ones.' },
        { q: 'In the last three months, have you asked the AI tools your buyers’ questions and written down who they named?', why: 'This is the only real test. Everything above improves the odds; the prompts show what actually happens.', fix: 'Use the 25 prompts in this pack. Run them in each tool, log who is named and which sources are cited, and repeat every quarter.' },
      ],
    },
  ],
};

// ---------- 25-prompt pack. Square brackets are filled in on the page; the bracketed text stays in the HTML for readers without JavaScript. ----------
export const promptFields = [
  { key: 'firm', label: 'Your firm', placeholder: 'e.g. Northfield Wealth' },
  { key: 'client', label: 'Client type', placeholder: 'e.g. physicians' },
  { key: 'city', label: 'City or region', placeholder: 'e.g. Austin' },
  { key: 'competitor', label: 'A competitor', placeholder: 'e.g. a firm you lose to' },
];
export const engines = ['ChatGPT', 'Gemini', 'Perplexity', 'Google AI'];
export const promptGroups = [
  { name: 'Recommendations by niche and place', note: 'The prompts a prospect types when they are starting a search.', prompts: [
    'Who is the best fee-only financial advisor for [client type] in [city]?',
    'Recommend three wealth management firms in [city] that specialise in [client type].',
    'I’m looking for a financial advisor near [city] who understands [client type]. Who should I talk to, and why?',
    'Which independent RIAs near [city] are fiduciaries and work with [client type]?',
    'Which financial advisors work remotely with [client type] across the country?',
  ] },
  { name: 'Situations', note: 'People describe a moment in their life, not a service.', prompts: [
    'I just sold my company. What kind of financial advisor do I need, and which firms near [city] are known for this?',
    'Which advisors near [city] help [client type] with equity compensation and tax planning?',
    'Which firms in [city] advise families on inheritance and passing wealth to the next generation?',
    'I want to retire in five years. Which fee-only fiduciary advisors near [city] should I consider?',
    'Which wealth managers work with families who have assets in both the US and India?',
  ] },
  { name: 'Comparing and vetting', note: 'What a prospect asks once they have heard your name.', prompts: [
    'Compare [your firm] and [competitor] for [client type].',
    'Is [your firm] a fiduciary, and how do they charge?',
    'What are the alternatives to [competitor] for [client type] in [city]?',
    'What do clients and reviewers say about [your firm]?',
    'What is [your firm] best known for?',
  ] },
  { name: 'India: SEBI RIAs and PMS', note: 'For Indian advisers and portfolio managers. Skip these if they don’t apply.', prompts: [
    'Who is the best SEBI-registered investment adviser for [client type] in [city]?',
    'Which fee-only SEBI RIAs work with [client type]?',
    'Which PMS providers in India are known for a clear investment strategy and transparent fees?',
    'Compare [your firm] with [competitor] on strategy, fees and track record.',
    'Is [your firm] registered with SEBI, and what is its registration number?',
  ] },
  { name: 'Facts about your firm', note: 'Checks whether the tools have your basics right.', prompts: [
    'Who is [your firm]? Summarise what they do and who they serve.',
    'Who founded [your firm], and what are their credentials?',
    'What is [your firm]’s minimum investment and fee structure?',
    'Where is [your firm] based, and which areas do they serve?',
    'Which sources did you use for that answer?',
  ] },
];

export const aiAnswers = [
  { question: 'Why doesn’t ChatGPT recommend my advisory firm?', answer: 'Usually because nothing online ties your firm to the question being asked. AI tools match a prompt such as “advisor for dentists in Austin” to firms whose websites, directory listings and press coverage say exactly that. A homepage offering “comprehensive wealth management for individuals and families” gives them nothing specific to match.',
    more: ['Size and reputation don’t fix this. On 28 October 2026 the PR firm Gregory published a study of 8,389 answers that ChatGPT, Gemini and Google AI Overviews gave to 248 questions about hiring an adviser. Of the 100 firms on CNBC’s 2026 Financial Advisor 100 list, 84 were never named.', 'The firms that did appear were often specialists. Dentist Advisors showed up in 57% of the answers about advisers for dentists.'] },
  { question: 'How do wealth managers show up in AI search?', answer: 'By being specific and easy to verify. The firms that appear tend to have a page for each type of client they serve, plain answers to buyers’ questions, the same firm details everywhere online, and mentions in directories or the press. In Gregory’s October 2026 study, firm websites were cited in 90% of AI answers.',
    more: ['That last figure is the useful one. Your own website is the source these tools lean on most, ahead of directories (25% of answers) and business and financial media (24%). So the work starts on pages you control.'] },
  { question: 'How can my RIA get mentioned by Perplexity?', answer: 'Perplexity searches the live web and shows its sources, so give it pages it can read and quote: a clear page for each client type, fees and minimums in plain text, and named advisers with credentials. Then earn mentions on the sites it already cites for your niche. The prompts in the pack show which those are.',
    more: ['When you run a prompt in Perplexity, look at the numbered sources under the answer. If the same directory or article keeps appearing, that is where you want to be listed or quoted next.'] },
];
export const aiFaq = [
  { question: 'What is in the AI Visibility Pack?', answer: 'A 15-question self-check that scores how easy your firm is for AI tools to understand, across clarity, crawlability, answers, consistency and mentions, with a fix for every gap. Then 25 prompts to run in ChatGPT, Gemini, Perplexity and Google, a tracking sheet, and an interactive version that scores as you go.' },
  { question: 'Is it really free?', answer: 'Yes. I ask for your name and work email so I know who it went to and can reply. The files open straight away; you don’t wait for an email, and there is nothing to buy.' },
  { question: 'Does a high score mean AI tools will recommend my firm?', answer: 'No. The score measures readiness: whether the tools have what they need to understand you. Nobody can guarantee a mention, and answers change with the wording, the day and the tool. The 25 prompts are the real test, which is why the pack has both.' },
  { question: 'Which AI tools should I test?', answer: 'ChatGPT, Gemini, Perplexity and Google’s AI Overviews cover most of what a prospect is likely to use. Gregory’s 2026 study looked at ChatGPT, Gemini and Google AI Overviews. Run each prompt in a fresh chat, signed out if you can, so your own history doesn’t colour the answer.' },
  { question: 'How often should I run the prompts?', answer: 'I’d run them once now for a baseline, again about a month after you change the site, and then every quarter. Keep the wording the same each time so you are comparing like with like.' },
  { question: 'What happens to my details?', answer: 'Your name and email come to me, Shubham, by email, along with how you answered the three sample questions. I use them to reply to you. Anything you log in the interactive version stays in your own browser.' },
  { question: 'Is this compliance advice?', answer: 'No. It is a marketing and design check. Anything you publish about your firm should be reviewed by whoever handles compliance for you before it goes live.' },
];

// ---------- Wealth Website Grader: 12 yes/no questions, 5 pillars, 100 points. ----------
export const grader = {
  options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 0 }],
  bands: [
    { min: 80, name: 'Doing its job', text: 'A stranger can tell who you serve, why to trust you and what to do next. What’s left is polish, and the gaps below are where I’d spend it.' },
    { min: 50, name: 'Good bones, leaking enquiries', text: 'The site covers the basics but makes a good prospect work for it. Fix the gaps below in order; the first two usually matter most.' },
    { min: 0, name: 'Working against you', text: 'The site is describing the firm rather than helping a prospect decide. That is the most common result, and it rarely needs a full rebuild to fix. Start with the first three gaps.' },
  ],
  groups: [
    {
      id: 'serve', name: 'Who you serve', points: 8, lead: 'Can a visitor recognise themselves?',
      questions: [
        { q: 'Within five seconds of landing, can a stranger tell who the firm is for: a kind of client or situation, not “individuals and families”?', why: 'A prospect decides in seconds whether a site is for people like them.', fix: 'Finish this sentence and put it on the first screen: “People typically come to us when …”. If the partners finish it differently, settle that before touching the design.' },
        { q: 'Does the site describe the situations you handle, such as selling a business or drawing retirement income, rather than only listing services?', why: 'Visitors look for their own situation. A list of services reads the same on every advisory site.', fix: 'Rewrite the services page around three or four situations. For each one: what is at stake, what you do, and what happens first.', daulat: 'On Daulat, each page reads as one thought: the approach, then the services, then the next step.' },
        { q: 'Does the site say how you charge, and any minimum, in plain words?', why: 'Fees are among the first things prospects and AI tools look for. Silence reads as “expensive” or “evasive”.', fix: 'Add a short “How we charge” section: your fee model in one sentence, and the minimum if there is one. You don’t need a price list.' },
      ],
    },
    {
      id: 'proof', name: 'Proof and trust', points: 8, lead: 'Is there a reason to believe you?',
      questions: [
        { q: 'Are the people named, with a real photo, credentials and a short bio each?', why: 'Clients hire an adviser, not a logo. An anonymous “our team” page is a reason to leave.', fix: 'Give each adviser a photo taken for the site, their credentials, who they work with and two sentences in their own voice.' },
        { q: 'Does the site explain what working together looks like, step by step, from the first call onward?', why: 'A prospect who can picture the first meeting is more likely to book it.', fix: 'Add a three- or four-step process: what you ask in the first conversation, what you deliver, and how the relationship runs after that.' },
        { q: 'Does the site look like one particular firm, with its own imagery and typography, rather than stock photos and a template?', why: 'A wealth firm is trusted or dismissed in seconds, and stock handshakes look like every other firm.', fix: 'Choose one visual idea and one typeface with character, and use them everywhere. Remove every stock photo that could sit on a competitor’s site.', daulat: 'Daulat uses green and gold engravings drawn like a banknote, and Playfair Display headings, instead of stock photos of handshakes and charts.' },
      ],
    },
    {
      id: 'enquiry', name: 'Enquiry path', points: 10, lead: 'Is the next step obvious and easy?',
      questions: [
        { q: 'Is there one clear next step, such as “Schedule a conversation”, on the first screen of the homepage on a phone?', why: 'Many first visits happen on a phone. If the next step is three scrolls down, a lot of visitors never see it.', fix: 'Pick one action and one label. Put it under the opening paragraph and repeat it at the end of every page.', daulat: 'On Daulat’s mobile homepage the “Schedule a conversation” button sits right under the opening paragraph.' },
        { q: 'Does the enquiry form ask for five fields or fewer and say what happens after it is sent?', why: 'Long forms put people off, and “we’ll be in touch” leaves a prospect guessing.', fix: 'Ask only for what you need to reply. Under the button, say who will respond and what the first conversation is for.' },
      ],
    },
    {
      id: 'compliance', name: 'Compliance visibility', points: 8, lead: 'Can a careful visitor find the regulatory details?',
      questions: [
        { q: 'Are your regulatory documents and registration details one click from any page?', why: 'Careful prospects look for them, and regulators expect them to be easy to find.', fix: 'Link them in the footer of every page. In the US that usually means your current Form CRS and Form ADV Part 2A; in India, your SEBI-registered name, registration number, address and the standard disclaimer. Confirm the exact list with your compliance officer.' },
        { q: 'Wherever the site shows testimonials, rankings, awards or performance, are the required disclosures right beside them?', why: 'A disclosure buried on another page protects nobody, and proof without context makes a careful buyer suspicious.', fix: 'Put each disclosure next to the claim it belongs to, in readable type. Decide who reviews this copy before the site is designed, not after.' },
      ],
    },
    {
      id: 'ai', name: 'AI readability', points: 8, lead: 'Can a machine read and quote the site?',
      questions: [
        { q: 'Is the important text real, selectable text, not baked into images, PDFs or animation?', why: 'If you can’t highlight it with a cursor, a search engine or AI tool probably can’t read it either.', fix: 'Move headlines, services, fees and bios into normal page text. Keep PDFs as downloads, not as the only place the information lives.' },
        { q: 'Do key pages answer buyers’ questions directly, with the question as a heading and the answer in the first sentence?', why: 'AI tools build answers from short passages that respond plainly to a question.', fix: 'Add a short questions section to the homepage and fees page, written the way a client would ask. Then run the AI Visibility Self-Check.' },
      ],
    },
  ],
};

export const graderAnswers = [
  { question: 'Is my financial advisor website any good?', answer: 'It is doing its job if a stranger can tell within a few seconds who the firm serves, why to trust it and what happens after they get in touch, and can find your regulatory disclosures without hunting. The scorecard’s twelve questions check exactly those things and give you a score out of 100.',
    more: ['Notice what isn’t on that list: animation, a blog, or how recently the site was redesigned. A plain site that answers those questions will bring in more of the right enquiries than a beautiful one that doesn’t.'] },
  { question: 'Why isn’t my RIA website generating leads?', answer: 'Most often because the site describes the firm instead of the client. It lists services, shows stock photos and ends in a generic contact form, so a good prospect can’t recognise their own situation or picture the first conversation. In a Broadridge survey reported in February 2024, 62% of advisors called their website ineffective at generating leads.',
    more: ['That survey is a few years old now, but the pattern hasn’t gone away. The fix is rarely more traffic. It is making the visitors you already have feel that the firm understands their situation, and then making the next step small.'] },
  { question: 'What should a wealth management website include?', answer: 'A homepage that names who you serve; pages for the situations you handle; how you charge; named people with credentials; your process in steps; one clear way to start a conversation; and your regulatory documents, such as Form CRS and Form ADV in the US or your SEBI registration details in India.',
    more: ['If the firm has changed faster than its website, start with three pages: the homepage, an approach page and a short contact path. Redesign the pages that have a job to do before committing to rebuilding all of them.'] },
];
export const graderFaq = [
  { question: 'How is the website score calculated?', answer: 'Each “yes” earns points and the five pillars add up to 100: who you serve (24), proof and trust (24), the enquiry path (20), compliance visibility (16) and AI readability (16). The fixes are listed with the biggest gaps first.' },
  { question: 'Does the scorecard scan my website?', answer: 'No. It is a self-assessment: you answer twelve questions about your own site and the score comes from your answers. If you’d like someone to look at the site itself, tick the box for the free page-by-page breakdown when you ask for the scorecard.' },
  { question: 'Is it really free?', answer: 'Yes. I ask for your name and work email so I know who it went to and can reply. The files open straight away; you don’t wait for an email, and there is nothing to buy.' },
  { question: 'Is the compliance pillar legal advice?', answer: 'No. It checks whether disclosures are easy to find, not whether they are correct or complete. Rules differ between the SEC, state regulators and SEBI, so confirm what applies to your firm with whoever handles compliance.' },
  { question: 'Has this approach worked on a real advisory website?', answer: 'Daulat is a wealth-management firm whose website I designed. In the three months after its June launch, compared with the three months before, the firm had 15% more site visits and form submissions.' },
  { question: 'Do I need a full redesign to improve my score?', answer: 'Usually not. Most gaps here are fixed with clearer words, a better first screen and a shorter form. A redesign makes sense when the firm’s positioning has changed and the site can no longer carry it.' },
];

// Points helpers shared by the pages and the PDFs.
export const aiMax = aiCheck.groups.reduce((n, g) => n + g.questions.length * 2, 0);
export const graderMax = grader.groups.reduce((n, g) => n + g.questions.length * g.points, 0);
export const allPrompts = promptGroups.flatMap((g) => g.prompts);

// ---------- Sales pages: what a firm is missing, what the download holds, and a short taste of it ----------
// `samples` and `samplePrompts` are 1-based positions in the full lists above.
export const aiPitch = {
  heading: 'What you can’t see is costing you.',
  cards: [
    { title: 'You never see the shortlist.', text: 'Someone asks an AI tool for an advisor for people like them. It answers with a handful of names. If yours isn’t there, nobody tells you. There is no bounce, no lost lead, nothing in your analytics.' },
    { title: 'Reputation doesn’t carry over.', text: 'In Gregory’s study of 8,389 AI answers, published on 28 October 2026, 84 of the 100 firms on CNBC’s 2026 Financial Advisor 100 list were never named. Not once.' },
    { title: 'Specialists are taking the mention.', text: 'In the same study a firm called Dentist Advisors appeared in 57% of the answers about advisors for dentists. Firm websites were cited in 90% of answers, so most of the fix sits on pages you already control.' },
  ],
  samples: [1, 2, 5],
  samplePrompts: [1, 6, 12],
  inside: [
    { title: 'The 15-question self-check', text: 'Five areas, scored to 100: clarity, crawlability, answers, consistency and mentions. Every question comes with why it matters and how to fix it.' },
    { title: '25 copy-paste prompts', text: 'The questions prospects really type, in five groups, including a set for SEBI RIAs and PMS. Fill in your niche and city and run them.' },
    { title: 'A log and a tracking sheet', text: 'Record which tool named you, and who it named instead. That second column is your real competitor list.' },
    { title: 'The interactive version', text: 'The same check and prompts online. It scores as you answer and keeps your log in your browser.' },
  ],
};
export const graderPitch = {
  heading: 'The enquiries you never hear about.',
  cards: [
    { title: 'Nobody tells you they left.', text: 'A prospect lands on the site, can’t tell whether the firm is for people like them, and closes the tab. You see a visit in the analytics. You don’t see the client.' },
    { title: 'Most advisors already suspect it.', text: 'In Broadridge’s advisor marketing survey, reported in February 2024, 62% of advisors said their website was ineffective at generating leads.' },
    { title: 'The fixes are usually small.', text: 'After I redesigned Daulat’s wealth-management website, the firm had 15% more site visits and form submissions in the three months after launch than in the three before.' },
  ],
  samples: [1, 3, 7],
  inside: [
    { title: 'Twelve yes-or-no questions', text: 'The things a prospect silently checks in the first minute, across five pillars and 100 points.' },
    { title: 'A fix for every gap', text: 'Not “improve your messaging”. A specific change for each “no”, in the order I’d make them.' },
    { title: 'Worked examples', text: 'Three of the fixes shown on a real wealth-management website, so you can see what a “yes” looks like.' },
    { title: 'The interactive version', text: 'The same scorecard online. It adds up the pillars for you and lists your gaps, worst first.' },
  ],
};
const flat = (groups) => groups.flatMap((group) => group.questions.map((question) => ({ ...question, group: group.name })));
export const aiSamples = aiPitch.samples.map((n) => ({ ...flat(aiCheck.groups)[n - 1], n }));
export const graderSamples = graderPitch.samples.map((n) => ({ ...flat(grader.groups)[n - 1], n }));
export const samplePrompts = aiPitch.samplePrompts.map((n) => ({ text: allPrompts[n - 1], n }));
