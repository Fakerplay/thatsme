import fs from 'node:fs';
import path from 'node:path';
import data from '../data/portfolio.json';
import {companies} from './links.js';
export const origin='https://studioshubham.com/';
const root=process.cwd();
const absolute=relative=>new URL(relative,origin).href;
const person={'@type':'Person','@id':absolute('#person'),name:'Shubham Shinde',url:absolute('about/'),affiliation:{'@id':absolute('#practice')},description:'Design lead and art director with 7+ years across SaaS, film and brand work. Shubham Shinde leads design at WizCommerce and runs Studio Shubham, designing brands, websites and launch films for founder-led teams in B2B SaaS, fintech and wealth management.',jobTitle:'Graphic Design Lead',email:'mailto:shubhamshinde52@gmail.com',worksFor:{'@type':'Organization','@id':'https://wizcommerce.com/#organization',name:'WizCommerce',url:companies.WizCommerce},homeLocation:{'@type':'Place',name:'Bengaluru, India'},sameAs:['https://dribbble.com/Fak3rplaymaker','https://www.behance.net/shubhamshinde','https://www.linkedin.com/in/shubham-shinde-design/'],knowsAbout:['Brand identity','Art direction','Motion design','Website design','Figma','Framer development','Product launch films','AI-assisted design','Creative coding','Interactive web experiences'],image:absolute('assets/about-shubham-red.webp')};
const practice={'@type':'Organization','@id':absolute('#practice'),name:'Studio Shubham',url:origin,image:absolute('assets/about-shubham-red.webp'),description:'Studio Shubham is an independent design studio by Shubham Shinde, for founder-led brands. Services include brand identity, website design in Figma, Framer development and launch films. Projects run remotely with teams in the US, Australia and India.',founder:{'@id':person['@id']},employee:{'@id':person['@id']},email:'mailto:shubhamshinde52@gmail.com',areaServed:[{'@type':'Country',name:'United States'},{'@type':'Country',name:'Australia'},{'@type':'Country',name:'India'}],location:{'@type':'Place',name:'Bengaluru, India'},knowsAbout:['Brand identity','Website design','Landing page design','Website redesign','Framer development','Art direction','SaaS launch films']};
export function metadata(page){
 const canonical=absolute(page.route);
 const visuals=page.project?page.project.assets.map(key=>data.A[key]).filter(Boolean):[];
 const hero=visuals.map(file=>file.endsWith('.mp4')?file.replace(/\.mp4$/,'.jpg'):file).find(file=>/\.(webp|png|jpe?g)$/i.test(file)&&fs.existsSync(path.join(root,file)))||'assets/og-g1-yellow.jpg';
 const pageType=page.page==='about'?'AboutPage':page.page==='contact'?'ContactPage':page.page==='work'||page.page==='studies'||page.page==='experiments'||page.route==='tools/'||page.page==='blog'&&page.route==='blog/'?'CollectionPage':'WebPage';
 const graph=[person,practice,{'@type':'WebSite','@id':absolute('#website'),url:origin,name:practice.name,alternateName:'Studio Shubham by Shubham Shinde',inLanguage:'en',publisher:{'@id':practice['@id']},creator:{'@id':person['@id']}},{'@type':pageType,'@id':canonical+'#webpage',url:canonical,name:page.title,description:page.description,isPartOf:{'@id':absolute('#website')},publisher:{'@id':practice['@id']},inLanguage:'en'}];
 const webPage=graph[3];
 if(page.page==='home'||page.page==='about'){
  webPage.mainEntity={'@id':practice['@id']};
  webPage.about=[{'@id':practice['@id']},{'@id':person['@id']}];
 }else if(page.project){
  webPage.mainEntity={'@id':canonical+'#work'};
 }else if(page.page==='services'||page.page==='contact'){
  webPage.about={'@id':practice['@id']};
 }
 if(page.published){graph[3].author={'@id':person['@id']};graph[3].datePublished=page.published;graph[3].dateModified=page.modified||page.published;}
 if(page.project)graph.push({'@type':'CreativeWork','@id':canonical+'#work',name:page.project.title,description:page.description,url:canonical,contributor:{'@id':person['@id']},image:absolute(hero)});
 if(page.route){
  const crumbs=[{name:'Home',item:origin}];
  if(page.project)crumbs.push({name:'Work',item:absolute('work/')});
  else if(page.route.startsWith('blog/')){
   if(page.route==='blog/')crumbs.push({name:'Blog',item:canonical});
   else crumbs.push({name:'Blog',item:absolute('blog/')});
  }
  else if(page.route.startsWith('tools/')&&page.route!=='tools/')crumbs.push({name:'Tools',item:absolute('tools/')});
  if(page.route!=='blog/')crumbs.push({name:page.project?page.project.title:page.title.replace(/ — Shubham Shinde$/,''),item:canonical});
  graph.push({'@type':'BreadcrumbList','@id':canonical+'#breadcrumbs',itemListElement:crumbs.map((crumb,index)=>({'@type':'ListItem',position:index+1,...crumb}))});
  graph[3].breadcrumb={'@id':canonical+'#breadcrumbs'};
 }

return {canonical,hero,graph};
}
