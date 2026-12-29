import {offers} from '../lib/launch-services.js';
import {PROJECTS} from '../lib/projects.js';
import {origin} from '../lib/seo.js';
import {getCollection} from 'astro:content';
import {tools,TOOLS_UPDATED} from '../lib/tools.js';
export async function GET(){
 const posts=await getCollection('blog');
 const routes=['','about/','work/','studies/','design-studio-for-us-startups/','services/',...Object.keys(offers).map(slug=>slug+'/'),'contact/','blog/','tools/',...tools.map(tool=>tool.route),'experiments/','experiments/dither-boil/','experiments/happy-diwali-3d/','experiments/dither-tool/','experiments/diwali-isometric-motion/','experiments/happy-diwali-3d-card/',...PROJECTS.map(p=>'project/'+p.id+'/'),...posts.map(post=>'blog/'+post.data.slug+'/')];
 const urls=routes.map(route=>{
  const post=posts.find(item=>route==='blog/'+item.data.slug+'/');
  const lastmod=post?(post.data.updatedDate||post.data.pubDate).toISOString().slice(0,10):(['','about/','design-studio-for-us-startups/','services/','contact/','project/wizshop/','project/wizcrm/'].includes(route)||Object.hasOwn(offers,route.slice(0,-1)))?'2026-12-29':route.startsWith('tools/')?TOOLS_UPDATED:'2026-12-06';
  return '<url><loc>'+new URL(route,origin).href+'</loc><lastmod>'+lastmod+'</lastmod></url>';
 }).join('\n');
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls+'\n</urlset>',{headers:{'Content-Type':'application/xml'}});
}
