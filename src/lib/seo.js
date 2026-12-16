import fs from 'node:fs';
import path from 'node:path';
import data from '../data/portfolio.json';
import {companies} from './links.js';
export const origin='https://studioshubham.vercel.app/';
const root=process.cwd();
const absolute=relative=>new URL(relative,origin).href;
const person={'@type':'Person','@id':absolute('#person'),name:'Shubham Shinde',url:origin,description:'Design Lead, Art Director and hands-on designer based in Bengaluru, with 7+ years in design including freelance work that began in 2019.',jobTitle:'Graphic Design Lead',email:'mailto:shubhamshinde52@gmail.com',worksFor:{'@type':'Organization','@id':'https://wizcommerce.com/#organization',name:'WizCommerce',url:companies.WizCommerce},homeLocation:{'@type':'Place',name:'Bengaluru, India'},sameAs:['https://www.behance.net/shubhamshinde','https://www.linkedin.com/in/shubham-shinde-design/'],knowsAbout:['Brand identity','Art direction','Motion design','Website design','AI-assisted design','Creative coding','Interactive web experiences'],image:absolute('assets/about-shubham-red.webp')};
const practice={'@type':'ProfessionalService','@id':absolute('#practice'),name:'Shubham Shinde',url:origin,image:absolute('assets/about-shubham-red.webp'),description:'Freelance brand identity, website design, art direction and motion by Shubham Shinde in Bengaluru, for teams in the US, Australia and India.',founder:{'@id':person['@id']},employee:{'@id':person['@id']},email:'mailto:shubhamshinde52@gmail.com',areaServed:[{'@type':'Country',name:'United States'},{'@type':'Country',name:'Australia'},{'@type':'Country',name:'India'}],priceRange:'From USD 1,000',serviceType:['Brand identity','Website design','Art direction','Motion']};
export function metadata(page){
 const canonical=absolute(page.route);
 const visuals=page.project?page.project.assets.map(key=>data.A[key]).filter(Boolean):[];
 const hero=visuals.map(file=>file.endsWith('.mp4')?file.replace(/\.mp4$/,'.jpg'):file).find(file=>/\.(webp|png|jpe?g)$/i.test(file)&&fs.existsSync(path.join(root,file)))||'assets/og-g1-yellow.jpg';
 const pageType=page.page==='about'?'AboutPage':page.page==='contact'?'ContactPage':page.page==='work'||page.page==='studies'||page.page==='experiments'||page.page==='blog'&&page.route==='blog/'?'CollectionPage':'WebPage';
 const graph=[person,practice,{'@type':'WebSite','@id':absolute('#website'),url:origin,name:'Shubham Shinde — Portfolio',inLanguage:'en',publisher:{'@id':person['@id']}},{'@type':pageType,'@id':canonical+'#webpage',url:canonical,name:page.title,description:page.description,isPartOf:{'@id':absolute('#website')},about:{'@id':person['@id']},inLanguage:'en'}];
 if(page.project)graph.push({'@type':'CreativeWork','@id':canonical+'#work',name:page.project.title,description:page.description,url:canonical,contributor:{'@id':person['@id']},image:absolute(hero)});
 if(page.route){
  const crumbs=[{name:'Home',item:origin}];
  if(page.project)crumbs.push({name:'Work',item:absolute('work/')});
  else if(page.route.startsWith('blog/')){
   if(page.route==='blog/')crumbs.push({name:'Blog',item:canonical});
   else crumbs.push({name:'Blog',item:absolute('blog/')});
  }
  if(page.route!=='blog/')crumbs.push({name:page.project?page.project.title:page.title.replace(/ — Shubham Shinde$/,''),item:canonical});
  graph.push({'@type':'BreadcrumbList','@id':canonical+'#breadcrumbs',itemListElement:crumbs.map((crumb,index)=>({'@type':'ListItem',position:index+1,...crumb}))});
  graph[3].breadcrumb={'@id':canonical+'#breadcrumbs'};
 }

return {canonical,hero,graph};
}
