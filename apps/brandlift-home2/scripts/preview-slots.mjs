/** Stand-in content for WordPress slots, so local previews show realistic blog pages. */
const card = (title, cat, excerpt, img) => `<a class="bl-post-card" href="/blog/sample-post/">
<div class="bl-post-card__media">${img ? `<img src="${img}" alt="" loading="lazy">` : `<span class="bl-post-card__fallback">BL</span>`}</div>
<div class="bl-post-card__body"><div class="bl-post-card__meta"><span class="bl-post-card__cat">${cat}</span><span>Nov 17, 2026</span><span class="bl-post-meta__dot">•</span><span>5 min read</span></div>
<h2 class="bl-post-card__title">${title}</h2><p class="bl-post-card__excerpt">${excerpt}</p><span class="bl-post-card__more">Read article →</span></div></a>`;

const img = "/wp-content/uploads/bl-site/img/pg-geo.webp";
const cards = [
  card(
    "How HVAC companies can dominate the Google map pack",
    "Local SEO",
    "The local ranking factors that move service businesses into the top three map results.",
    img,
  ),
  card(
    "Local Services Ads vs PPC: which wins for home services?",
    "Paid ads",
    "Where each channel shines, what they cost, and how to split budget between them.",
    "",
  ),
  card(
    "5 signs your brand needs a refresh",
    "Branding",
    "From inconsistent visuals to a message that no longer fits, the signals worth acting on.",
    "/wp-content/uploads/bl-site/img/pg-branding.webp",
  ),
].join("");

export const previewSlots = {
  blog: {
    "blog-cats": `<a class="bl-chip-link" aria-current="page" href="/blog/">All</a><a class="bl-chip-link" href="#">Branding</a><a class="bl-chip-link" href="#">Local SEO</a><a class="bl-chip-link" href="#">Paid ads</a>`,
    "blog-lead":
      "Practical playbooks on branding, websites, local SEO, AI visibility and automation.",
    "blog-pagination": "",
    "blog-posts": cards,
    "blog-title": "Ideas that help small businesses grow",
  },
  post: {
    "post-cats": `<a class="bl-chip-link" href="#">Local SEO</a>`,
    "post-content": `<p>Ranking in the Google map pack is one of the highest-intent channels a home-service business can own. Here is how to earn it.</p><h2>1. Complete your Google Business Profile</h2><p>Fill in every field, choose precise categories and add real photos of your team and work.</p><ul><li>Primary and secondary categories</li><li>Service areas and hours</li><li>Weekly photo updates</li></ul><h2>2. Earn reviews consistently</h2><p>A steady pace of fresh reviews matters more than a one-time burst.</p><blockquote>Ask at the moment of delight: right after the job is done.</blockquote><h3>Respond to every review</h3><p>Replies show prospects that you care, and they give Google more context.</p>`,
    "post-image": `<img class="bl-post-hero-img" src="${img}" alt="">`,
    "post-meta": `<span>BrandLift Global Team</span><span class="bl-post-meta__dot">•</span><span>Nov 17, 2026</span><span class="bl-post-meta__dot">•</span><span>6 min read</span>`,
    "post-related": cards,
    "post-title": "How HVAC companies can dominate the Google map pack",
  },
};
