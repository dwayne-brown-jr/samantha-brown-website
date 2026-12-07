/* Links: real hrefs to the app's pages; in-app pages switch without a reload */
export function pageHref(to) {
  if (!to || to === "home") return "/";
  return /^(https?:|mailto:)/.test(to) ? to : `/#${to}`;
}

/* Switch page, then land on a section of it (or the top) */
export function navigateTo(setPage, target, section) {
  setPage(target);
  if (section) {
    const land = (behavior) => document.getElementById(section)?.scrollIntoView({ behavior });
    requestAnimationFrame(() => land("smooth"));
    // Embeds (like the newsletter form) load a moment later and push the section down:
    // re-aim once things settle, unless the visitor has started scrolling themselves
    let moved = false;
    const stop = () => { moved = true; };
    window.addEventListener("wheel", stop, { once: true, passive: true });
    window.addEventListener("touchstart", stop, { once: true, passive: true });
    [900, 1800].forEach((ms) => setTimeout(() => {
      const el = document.getElementById(section);
      if (!moved && el && Math.abs(el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)) > 8) land("auto");
    }, ms));
  }
  else window.scrollTo({ top: 0, behavior: "smooth" });
}
