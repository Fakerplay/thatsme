// Cover image for each note, used for social sharing and for the thumbnails in the Notes list on the homepage.
const covers = {
  'wealth-management-website-redesign-checklist': '/assets/notes/advisory-website-checklist.jpg?v=e85d442',
  'daulat-wealth-management-website-design': '/assets/notes/daulat-design-decisions.jpg?v=e85d442',
  'three-wishes': '/three-wishes-lilies.jpg',
  'brand-designer-bengaluru-how-to-hire': '/assets/approach-studio.png',
  'logo-vs-brand-identity': '/assets/hero-vistara-poster.jpg',
  'rebranding-checklist-indian-startups': '/assets/ecolab1.webp',
  'webflow-vs-wordpress-small-business-india': '/assets/portfolio-files/daulat-case-typography.webp',
  'pindrop-pinterest-references-for-ai-video': '/assets/pindrop-launch-poster.jpg',
};
export const blogCover = (slug) => covers[slug] || '/assets/og-g1-yellow.jpg';
