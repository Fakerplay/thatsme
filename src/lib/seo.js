import { linkedIn } from './profile.js';
import fs from 'node:fs';
import path from 'node:path';
import data from '../data/portfolio.json';
import {companies} from './links.js';
export const origin='https://studioshubham.vercel.app/';
const root=process.cwd();
const absolute=relative=>new URL(relative,origin).href;
export { linkedIn };
export const serviceCountries = ['India', 'United States', 'Australia'].map(name => ({
  '@type': 'Country', name,
}));
const person = {
  '@type': 'Person',
  '@id': absolute('#person'),
  name: 'Shubham Shinde',
  url: origin,
  description: 'Design lead and art director based in Bengaluru, India. Shubham began freelance design work in 2019.',
  jobTitle: 'Graphic Design Lead',
  email: 'mailto:shubhamshinde52@gmail.com',
  worksFor: { '@type': 'Organization', '@id': 'https://wizcommerce.com/#organization', name: 'WizCommerce', url: companies.WizCommerce },
  homeLocation: { '@type': 'Place', name: 'Bengaluru, India' },
  sameAs: ['https://www.behance.net/shubhamshinde', linkedIn],
  knowsAbout: ['Brand identity', 'Art direction', 'Motion design', 'Website design', 'AI-assisted design', 'Creative coding', 'Interactive web experiences'],
  image: absolute('assets/about-shubham-red.webp'),
};
const practice = {
  '@type': 'Service',
  '@id': absolute('#practice'),
  name: 'Freelance design and art direction by Shubham Shinde',
  url: absolute('services/'),
  description: 'Brand identity, website design, art direction and motion for founders, marketing teams and design studios.',
  provider: { '@id': person['@id'] },
  areaServed: serviceCountries,
  serviceType: ['Brand identity', 'Website design', 'Art direction', 'Motion design'],
};
export function metadata(page){
 const canonical=absolute(page.route);
 const visuals = (page.project?.assets || []).map(key => data.A[key]).filter(Boolean);
 // The opening shot of the report film is an abstract detail. Share the cover instead.
 if (page.project?.id === 'benchmark-report' && data.A['benchmark-report']) visuals.unshift(data.A['benchmark-report']);
 const hero=visuals.map(file=>file.endsWith('.mp4')?file.replace(/\.mp4$/,'.jpg'):file).find(file=>/\.(webp|png|jpe?g)$/i.test(file)&&fs.existsSync(path.join(root,file)))||'assets/og-g1-yellow.jpg';
 const pageType=page.page==='about'?'AboutPage':page.page==='contact'?'ContactPage':page.page==='work'||page.page==='studies'||page.page==='experiments'||page.page==='blog'&&page.route==='blog/'?'CollectionPage':'WebPage';
 const website = {
   '@type': 'WebSite',
   '@id': absolute('#website'),
   url: origin,
   name: 'Shubham Shinde — Portfolio',
   inLanguage: 'en',
   publisher: { '@id': person['@id'] },
 };
 const webpage = {
   '@type': pageType,
   '@id': canonical + '#webpage',
   url: canonical,
   name: page.title,
   description: page.description,
   isPartOf: { '@id': website['@id'] },
   about: { '@id': person['@id'] },
   inLanguage: 'en',
 };
 const graph = [person, practice, website, webpage];
 if (page.project) {
   webpage.mainEntity = { '@id': canonical + '#work' };
   graph.push({
     '@type': 'CreativeWork',
     '@id': canonical + '#work',
     name: page.project.title,
     description: page.description,
     url: canonical,
     contributor: { '@id': person['@id'] },
     image: absolute(hero),
   });
 }
 if(page.route){
  const crumbs=[{name:'Home',item:origin}];
  if(page.project)crumbs.push({name:'Work',item:absolute('work/')});
  else if(page.route.startsWith('blog/')){
   if(page.route==='blog/')crumbs.push({name:'Blog',item:canonical});
   else crumbs.push({name:'Blog',item:absolute('blog/')});
  }
  if(page.route!=='blog/')crumbs.push({name:page.project?page.project.title:page.title.replace(/ — Shubham Shinde$/,''),item:canonical});
  graph.push({'@type':'BreadcrumbList','@id':canonical+'#breadcrumbs',itemListElement:crumbs.map((crumb,index)=>({'@type':'ListItem',position:index+1,...crumb}))});
  webpage.breadcrumb={'@id':canonical+'#breadcrumbs'};
 }

return {canonical,hero,graph};
}
