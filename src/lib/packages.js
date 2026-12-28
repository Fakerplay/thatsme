// Package IDs also identify the editable selection on the enquiry form.
export const packages = {
  'startup-launch': [
    ['brand-site','Brand + website','You need a credible first site and a visual identity to build on.', ['Logo, colours and typography','Responsive landing page','Figma handoff or Framer build'],['Brand identity','Website']],
    ['full-launch','Complete launch','You want one designer to take the product from first impression to demo.', ['Brand identity and usage guide','Marketing website and mobile layouts','Product film and homepage loop'],['Complete launch']],
    ['site-film','Website + film','You have a brand and need to show buyers how the product works.', ['Landing page design','Storyboard and animated walkthrough','Web and social exports'],['Website','Launch film or motion']]
  ],
  'brand-identity': [
    ['logo-kit','Logo design','You need a recognisable mark for a new business.', ['Primary logo and small icon','Colour and monochrome versions','SVG, PNG and print files'],['Brand identity']],
    ['identity','Brand identity','Several people create your materials and need a shared visual language.', ['Logo family and colour palette','Typography and layout examples','Brand guidelines and source files'],['Brand identity']],
    ['refresh','Brand refresh','Your business has changed, but customers still know your name.', ['Review of current brand assets','Refined mark and visual direction','Before-and-after applications'],['Brand identity','Art direction']]
  ],
  'website-design': [
    ['landing','Landing page','You’re promoting one product, campaign or event.', ['Page structure and CTA planning','Desktop and mobile layouts','Form and interaction states'],['Website']],
    ['marketing','Marketing website','You need a new site for more than one product or audience.', ['Sitemap and page templates','Responsive design system','Figma handoff or Framer build'],['Website']],
    ['redesign','Website redesign','You want to improve an existing site without losing what works.', ['Current site and content review','Revised navigation and page layouts','Design files for your developers'],['Website']]
  ],
  'saas-launch-films': [
    ['loop','Homepage animation','Visitors should see one feature in action without pressing play.', ['One product interaction','Silent, looping animation','Web export and poster frame'],['Launch film or motion']],
    ['demo','Product demo video','Your team keeps explaining the same workflow on sales calls.', ['Script and storyboard','Animated UI walkthrough','Captions and demo export'],['Launch film or motion']],
    ['film','Launch film','You’re announcing a new product or major release.', ['Creative direction and style frames','Edited product launch film','Short cuts for social channels'],['Launch film or motion','Art direction']]
  ],
  'fintech-design': [
    ['practice','Advisor website','You’re introducing an independent wealth management practice.', ['Client and service page structure','Advisor profile and consultation flow','Responsive website layouts'],['Website']],
    ['fintech','Fintech launch','You need to explain a financial product to a new audience.', ['Visual identity and brand guide','Product landing page','Demo animation using sample data'],['Complete launch']],
    ['investor','Investor materials','You have an approved investment story and need a consistent presentation.', ['Presentation art direction','Chart and table design','Reusable deck or report layouts'],['Art direction']]
  ]
};
export const topics = {
  'startup-launch':'Startup launch packages',
  'brand-identity':'Logo and branding packages',
  'website-design':'Website design packages',
  'saas-launch-films':'Product video packages',
  'fintech-design':'Financial services design packages'
};
export const checkpoints = {
  'startup-launch':['Pick the launch message and the one action a visitor should take.','Review a logo, a homepage section and a film frame together before full production.','Check the website on mobile, review the final cut and collect the agreed brand files.'],
  'brand-identity':['Identify what people already recognise and where the mark must work.','Compare the direction on a small screen and a real application such as a business card.','Check logo variants and approve export formats, usage rules and font licences.'],
  'website-design':['Map each audience to a page and a next step. Flag content worth keeping.','Review mobile and desktop layouts on the most important page before extending the design.','Walk through Figma with your developers or test forms, editing and publishing on the Framer build.'],
  'saas-launch-films':['Choose the exact workflow and agree on runtime, channel and aspect ratios.','Approve the storyboard and sample frames before animation. Check any sensitive information.','Review timing, captions and interface accuracy, then check each export at its intended size.'],
  'fintech-design':['List the audiences, approved wording and required disclosures with your reviewers.','Review the layout using representative data. Check charts, labels and disclosure placement.','Your authorised reviewers approve the final content before the files or layouts are released.']
};
export function packageCatalog(slug,origin){
  return {'@type':'OfferCatalog',name:topics[slug],'@id':origin+slug+'/#packages',
    itemListElement:packages[slug].map(([id,name,description,items])=>({
      '@type':'Offer',url:origin+slug+'/#'+id,seller:{'@id':origin+'#practice'},
      itemOffered:{'@type':'Service',name,description:description+' '+items.join(', '),provider:{'@id':origin+'#practice'}}
    }))};
}
