/**
 * Email links without a readable address. The address is stored encoded and only assembled in the
 * browser when a visitor points at, focuses or taps a link, so it never appears in the page HTML
 * for scrapers to collect.
 *
 * Usage: any element with `data-bl-mail` becomes a real `mailto:` link on interaction. Its href in
 * the HTML is a fallback for crawlers and no-JS visitors.
 */
const CODE = [
  96, 118, 112, 118, 121, 87, 117, 101, 118, 121, 115, 123, 126, 113, 99, 112, 123, 120, 117, 118,
  123, 57, 116, 120, 122,
];

export const MAIL_FALLBACK = "/contact/";

const mailto = () => `mailto:${String.fromCharCode(...CODE.map((c) => c ^ 23))}`;

const mailLink = (target: EventTarget | null) =>
  (target as Element | null)?.closest?.<HTMLAnchorElement>("a[data-bl-mail]") ?? null;

/** Swap in the real address so the browser shows and follows a normal mailto link. */
const arm = (event: Event) => {
  const link = mailLink(event.target);

  if (link && !link.href.startsWith("mailto:")) link.setAttribute("href", mailto());
};

/** Delegated listeners cover React components and static HTML alike. */
export const bindMailLinks = () => {
  for (const type of ["pointerover", "focusin", "touchstart"]) {
    document.addEventListener(type, arm, {passive: true});
  }
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    const link = mailLink(event.target);

    if (!link) return;
    event.preventDefault();
    link.setAttribute("href", mailto());
    window.location.href = mailto();
  });
};
