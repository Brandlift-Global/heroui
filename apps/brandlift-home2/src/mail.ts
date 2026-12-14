/**
 * Email links without a readable address. The address is stored encoded and only assembled in the
 * browser when someone clicks, so it never appears in the page HTML for scrapers to collect.
 *
 * Usage: any element with `data-bl-mail` (optionally `data-bl-mail="Subject"`) opens the mail app.
 * Its href is a fallback for crawlers and no-JS visitors.
 */
const CODE = [
  96, 118, 112, 118, 121, 87, 117, 101, 118, 121, 115, 123, 126, 113, 99, 112, 123, 120, 117, 118,
  123, 57, 116, 120, 122,
];

export const MAIL_FALLBACK = "/contact/";

const address = () => String.fromCharCode(...CODE.map((c) => c ^ 23));

export const openMail = (subject?: string) => {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";

  window.location.href = `mailto:${address()}${query}`;
};

/** One delegated listener covers React components and static HTML alike. */
export const bindMailLinks = () => {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    const link = (event.target as Element | null)?.closest?.<HTMLElement>("[data-bl-mail]");

    if (!link) return;
    event.preventDefault();
    openMail(link.dataset["blMail"] || undefined);
  });
};
