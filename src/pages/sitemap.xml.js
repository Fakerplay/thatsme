import {PROJECTS} from '../lib/projects.js';
import {origin} from '../lib/seo.js';
import {getCollection} from 'astro:content';
export async function GET(){
 const posts=await getCollection('blog');
 const routes=['','about/','work/','studies/','services/','contact/','blog/','experiments/','experiments/dither-boil/','experiments/happy-diwali-3d/','experiments/dither-tool/','experiments/diwali-isometric-motion/','experiments/happy-diwali-3d-card/',...PROJECTS.map(p=>'project/'+p.id+'/'),...posts.map(post=>'blog/'+post.data.slug+'/')];
 const urls=routes.map(route=>{
  const post=posts.find(item=>route==='blog/'+item.data.slug+'/');
  const modified = post && (post.data.updatedDate || post.data.pubDate);
  const lastmod = modified ? `<lastmod>${modified.toISOString().slice(0, 10)}</lastmod>` : '';
  return `<url><loc>${new URL(route, origin).href}</loc>${lastmod}</url>`;
 }).join('\n');
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls+'\n</urlset>',{headers:{'Content-Type':'application/xml'}});
}
