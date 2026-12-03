/**
 * Smoothly scrolls to a section selector (or top for '#home'), accounting for the fixed navbar height.
 */
export function scrollToSection(href: string, delayMs = 0): void {
  const performScroll = () => {
    if (href === '#home' || href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    const navbar = document.querySelector('header.navbar');
    const navbarHeight = navbar ? navbar.getBoundingClientRect().height : 72;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - navbarHeight - 8;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
  };

  if (delayMs > 0) {
    window.setTimeout(performScroll, delayMs);
  } else {
    performScroll();
  }
}
