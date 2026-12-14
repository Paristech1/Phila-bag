// ===================================
// TIMELINE SCROLL ANIMATION
// Vanilla JS - no jQuery
// ===================================

// Used only by timeline.html. Each timeline entry starts hidden (timeline.css)
// and gets the 'animated' class, which reveals it, as you scroll near it.
document.addEventListener('DOMContentLoaded', function () {
    const animationElements = document.querySelectorAll('.timeline-movement.anim');

    // Without IntersectionObserver, just show everything
    if (!('IntersectionObserver' in window)) {
        animationElements.forEach(function (el) { el.classList.add('animated'); });
        return;
    }

    // IntersectionObserver reports when an element is about to be visible.
    // unobserve() means each entry animates only once.
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '100px 0px' });

    animationElements.forEach(function (el) { observer.observe(el); });
});
