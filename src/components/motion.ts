export const isCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// Runs `fn` once per element when it first scrolls into view. Returns a cleanup function.
export function onceVisible(els: Iterable<Element>, options: IntersectionObserverInit, fn: (el: Element) => void) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        fn(entry.target);
    }), options);
    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
}
