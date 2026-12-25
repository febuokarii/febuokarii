/* ===================================================================
 * Hudson 1.0.0 - Main JS
 *
 * ------------------------------------------------------------------- */

(function(html) {

    'use strict';


   /* preloader
    * -------------------------------------------------- */
    const ssPreloader = function() {

        const siteBody = document.querySelector('body');
        const preloader = document.querySelector('#preloader');
        if (!preloader) return;

        html.classList.add('ss-preload');
        
        window.addEventListener('load', function() {
            html.classList.remove('ss-preload');
            html.classList.add('ss-loaded');
            
            preloader.addEventListener('transitionend', function afterTransition(e) {
                if (e.target.matches('#preloader'))  {
                    siteBody.classList.add('ss-show');
                    e.target.style.display = 'none';
                    preloader.removeEventListener(e.type, afterTransition);
                }
            });
        });

    }; // end ssPreloader


   /* move header
    * -------------------------------------------------- */
    const ssMoveHeader = function () {

        const hdr = document.querySelector('.s-header');
        const hero = document.querySelector('#intro');
        let triggerHeight;

        if (!(hdr && hero)) return;

        setTimeout(function() {
            triggerHeight = hero.offsetHeight - 170;
        }, 300);

        window.addEventListener('scroll', function () {

            let loc = window.scrollY;

            if (loc > triggerHeight) {
                hdr.classList.add('sticky');
            } else {
                hdr.classList.remove('sticky');
            }

            if (loc > triggerHeight + 20) {
                hdr.classList.add('offset');
            } else {
                hdr.classList.remove('offset');
            }

            if (loc > triggerHeight + 150) {
                hdr.classList.add('scrolling');
            } else {
                hdr.classList.remove('scrolling');
            }

        });

    }; // end ssMoveHeader


   /* mobile menu
    * ---------------------------------------------------- */ 
    const ssMobileMenu = function() {

        const toggleButton = document.querySelector('.s-header__menu-toggle');
        const mainNavWrap = document.querySelector('.s-header__nav');
        const siteBody = document.querySelector('body');

        if (!(toggleButton && mainNavWrap)) return;

        toggleButton.addEventListener('click', function(e) {
            e.preventDefault();
            toggleButton.classList.toggle('is-clicked');
            siteBody.classList.toggle('menu-is-open');
        });

        mainNavWrap.querySelectorAll('.s-header__nav a').forEach(function(link) {

            link.addEventListener("click", function(event) {

                // at 900px and below
                if (window.matchMedia('(max-width: 900px)').matches) {
                    toggleButton.classList.toggle('is-clicked');
                    siteBody.classList.toggle('menu-is-open');
                }
            });
        });

        window.addEventListener('resize', function() {

            // above 900px
            if (window.matchMedia('(min-width: 901px)').matches) {
                if (siteBody.classList.contains('menu-is-open')) siteBody.classList.remove('menu-is-open');
                if (toggleButton.classList.contains('is-clicked')) toggleButton.classList.remove('is-clicked');
            }
        });

    }; // end ssMobileMenu


   /* highlight active menu link on pagescroll
    * ------------------------------------------------------ */
    const ssScrollSpy = function() {

        const sections = document.querySelectorAll('.target-section');
        if (!sections) return;

        // Add an event listener listening for scroll
        window.addEventListener('scroll', navHighlight);

        function navHighlight() {
        
            // Get current scroll position
            let scrollY = window.pageYOffset;
        
            // Loop through sections to get height(including padding and border), 
            // top and ID values for each
            sections.forEach(function(current) {
                const sectionHeight = current.offsetHeight;
                const sectionTop = current.offsetTop - 50;
                const sectionId = current.getAttribute('id');
            
               /* If our current scroll position enters the space where current section 
                * on screen is, add .current class to parent element(li) of the thecorresponding 
                * navigation link, else remove it. To know which link is active, we use 
                * sectionId variable we are getting while looping through sections as 
                * an selector
                */
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document.querySelector('.s-header__nav a[href*=' + sectionId + ']').parentNode.classList.add('current');
                } else {
                    document.querySelector('.s-header__nav a[href*=' + sectionId + ']').parentNode.classList.remove('current');
                }
            });
        }

    }; // end ssScrollSpy


   /* glightbox
    * ------------------------------------------------------ */ 
    const ssGLightbox = function() {

        const lightbox = GLightbox({
            selector: '.glightbox',
            zoomable: false,
            touchNavigation: true,
            loop: false,
            autoplayVideos: true,
            svg: {
                close: '<svg clip-rule="evenodd" fill-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m12 10.93 5.719-5.72c.146-.146.339-.219.531-.219.404 0 .75.324.75.749 0 .193-.073.385-.219.532l-5.72 5.719 5.719 5.719c.147.147.22.339.22.531 0 .427-.349.75-.75.75-.192 0-.385-.073-.531-.219l-5.719-5.719-5.719 5.719c-.146.146-.339.219-.531.219-.401 0-.75-.323-.75-.75 0-.192.073-.384.22-.531l5.719-5.719-5.72-5.719c-.146-.147-.219-.339-.219-.532 0-.425.346-.749.75-.749.192 0 .385.073.531.219z"/></svg>',
                prev: '<svg clip-rule="evenodd" fill-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m9.474 5.209s-4.501 4.505-6.254 6.259c-.147.146-.22.338-.22.53s.073.384.22.53c1.752 1.754 6.252 6.257 6.252 6.257.145.145.336.217.527.217.191-.001.383-.074.53-.221.293-.293.294-.766.004-1.057l-4.976-4.976h14.692c.414 0 .75-.336.75-.75s-.336-.75-.75-.75h-14.692l4.978-4.979c.289-.289.287-.761-.006-1.054-.147-.147-.339-.221-.53-.221-.191-.001-.38.071-.525.215z" fill-rule="nonzero"/></svg>',
                next: '<svg clip-rule="evenodd" fill-rule="evenodd" stroke-linejoin="round" stroke-miterlimit="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m14.523 18.787s4.501-4.505 6.255-6.26c.146-.146.219-.338.219-.53s-.073-.383-.219-.53c-1.753-1.754-6.255-6.258-6.255-6.258-.144-.145-.334-.217-.524-.217-.193 0-.385.074-.532.221-.293.292-.295.766-.004 1.056l4.978 4.978h-14.692c-.414 0-.75.336-.75.75s.336.75.75.75h14.692l-4.979 4.979c-.289.289-.286.762.006 1.054.148.148.341.222.533.222.19 0 .378-.072.522-.215z" fill-rule="nonzero"/></svg>'
            }
        });        

    } // end ssGLightbox


   /* testimonials scroller
    * ------------------------------------------------------ */
    const ssTestimonials = function() {

        const slider = document.querySelector('.s-testimonials__slider');
        if (!slider) return;

        const track = slider.querySelector('.s-testimonials__track');
        const first = track ? track.querySelector('.s-testimonials__slide') : null;
        if (!track || !first) return;

        const step = function() {
            const gap = parseFloat(window.getComputedStyle(first).marginRight) || 0;
            return first.offsetWidth + gap;
        };

        // arrow buttons
        const arrows = [
            { cls: 's-testimonials__arrow--prev', label: 'Previous reviews', dir: -1, path: 'M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z' },
            { cls: 's-testimonials__arrow--next', label: 'Next reviews',     dir:  1, path: 'M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z' }
        ];

        arrows.forEach(function(cfg) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 's-testimonials__arrow ' + cfg.cls;
            btn.setAttribute('aria-label', cfg.label);
            btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + cfg.path + '"/></svg>';
            btn.addEventListener('click', function() {
                slider.scrollBy({ left: cfg.dir * step(), behavior: 'smooth' });
            });
            slider.appendChild(btn);
        });

        // drag to scroll
        let isDown = false, startX = 0, startScroll = 0, moved = false;

        slider.addEventListener('pointerdown', function(e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            isDown = true;
            moved = false;
            startX = e.clientX;
            startScroll = slider.scrollLeft;
            slider.classList.add('is-dragging');
            slider.setPointerCapture(e.pointerId);
        });

        slider.addEventListener('pointermove', function(e) {
            if (!isDown) return;
            const dx = e.clientX - startX;
            if (Math.abs(dx) > 4) moved = true;
            slider.scrollLeft = startScroll - dx;
        });

        const endDrag = function() {
            isDown = false;
            slider.classList.remove('is-dragging');
        };

        slider.addEventListener('pointerup', endDrag);
        slider.addEventListener('pointercancel', endDrag);

        // suppress click after a drag so links don't fire accidentally
        slider.addEventListener('click', function(e) {
            if (moved) {
                e.preventDefault();
                e.stopPropagation();
                moved = false;
            }
        }, true);

    }; // end ssTestimonials


   /* alert boxes
    * ------------------------------------------------------ */
    const ssAlertBoxes = function() {

        const boxes = document.querySelectorAll('.alert-box');
  
        boxes.forEach(function(box){

            box.addEventListener('click', function(e) {
                if (e.target.matches('.alert-box__close')) {
                    e.stopPropagation();
                    e.target.parentElement.classList.add('hideit');

                    setTimeout(function() {
                        box.style.display = 'none';
                    }, 500)
                }
            });
        })

    }; // end ssAlertBoxes


    /* Back to Top
    * ------------------------------------------------------ */
    const ssBackToTop = function() {

        const pxShow = 900;
        const goTopButton = document.querySelector(".ss-go-top");

        if (!goTopButton) return;

        // Show or hide the button
        if (window.scrollY >= pxShow) goTopButton.classList.add("link-is-visible");

        window.addEventListener('scroll', function() {
            if (window.scrollY >= pxShow) {
                if(!goTopButton.classList.contains('link-is-visible')) goTopButton.classList.add("link-is-visible")
            } else {
                goTopButton.classList.remove("link-is-visible")
            }
        });

    }; // end ssBackToTop


   /* smoothscroll
    * ------------------------------------------------------ */
    const ssMoveTo = function() {

        const easeFunctions = {
            easeInQuad: function (t, b, c, d) {
                t /= d;
                return c * t * t + b;
            },
            easeOutQuad: function (t, b, c, d) {
                t /= d;
                return -c * t* (t - 2) + b;
            },
            easeInOutQuad: function (t, b, c, d) {
                t /= d/2;
                if (t < 1) return c/2*t*t + b;
                t--;
                return -c/2 * (t*(t-2) - 1) + b;
            },
            easeInOutCubic: function (t, b, c, d) {
                t /= d/2;
                if (t < 1) return c/2*t*t*t + b;
                t -= 2;
                return c/2*(t*t*t + 2) + b;
            }
        }

        const triggers = document.querySelectorAll('.smoothscroll');
        
        const moveTo = new MoveTo({
            tolerance: 0,
            duration: 1200,
            easing: 'easeInOutCubic',
            container: window
        }, easeFunctions);

        triggers.forEach(function(trigger) {
            moveTo.registerTrigger(trigger);
        });

    }; // end ssMoveTo


   /* scroll reveal
    * ------------------------------------------------------ */
    const ssScrollReveal = function() {

        const targets = document.querySelectorAll(
            '.section-header, .s-about__block, .folio-entries .entry, ' +
            '.counter-items__item, .s-footer__block'
        );

        if (!targets.length || !('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-inview');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold : 0.12,
            rootMargin: '0px 0px -8% 0px'
        });

        targets.forEach(function(el) {
            const siblings = Array.from(el.parentElement.children);
            const index    = siblings.indexOf(el);
            el.style.transitionDelay = Math.min(index * 90, 360) + 'ms';
            el.classList.add('s-reveal');
            observer.observe(el);
        });

    }; // end ssScrollReveal


   /* scroll-driven storytelling
    * progress bar, hero scroll-out, section header parallax
    * ------------------------------------------------------ */
    const ssScrollStory = function() {

        const progressBar = document.querySelector('.s-scroll-progress');
        const hero        = document.querySelector('#intro');
        const heroFade    = hero ? hero.querySelectorAll(
            '.s-intro__content, .s-intro__social, .s-intro__scroll-down, .s-intro__btn-download'
        ) : [];
        const heroMedia   = hero ? hero.querySelector('.s-intro__content-media') : null;
        const sectionHeads = document.querySelectorAll('.section-header');

        let ticking = false;

        function update() {

            ticking = false;

            const y     = window.scrollY;
            const docH  = document.documentElement.scrollHeight - window.innerHeight;
            const docP  = docH > 0 ? Math.min(Math.max(y / docH, 0), 1) : 0;

            // reading progress bar
            if (progressBar) {
                progressBar.style.transform = 'scaleX(' + docP + ')';
            }

            // hero scroll-out (only once scrolling starts, so the
            // intro entrance animation is not overridden at the top)
            if (hero) {
                const hp = Math.min(y / hero.offsetHeight, 1);
                heroFade.forEach(function(el) {
                    if (hp <= 0.001) {
                        el.style.opacity   = '';
                        el.style.transform = '';
                    } else {
                        el.style.opacity   = Math.max(1 - hp * 1.4, 0);
                        el.style.transform = 'translateY(' + (-hp * 90) + 'px)';
                    }
                });
                if (heroMedia) {
                    heroMedia.style.transform = hp > 0.001
                        ? 'scale(' + (1 + hp * 0.12) + ')'
                        : '';
                }
            }

            // section header titles drift at different speed (parallax)
            const vhCenter = window.innerHeight / 2;
            sectionHeads.forEach(function(header) {
                if (!header.classList.contains('is-inview')) return;
                const title = header.querySelector('.text-display-title');
                if (!title) return;
                const r = header.getBoundingClientRect();
                const off = ((r.top + r.height / 2) - vhCenter) / vhCenter;
                title.style.transform = 'translateY(' + (-off * 26).toFixed(1) + 'px)';
            });
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }, { passive: true });

        window.addEventListener('resize', update);
        update();

    }; // end ssScrollStory


   /* animated counters
    * ------------------------------------------------------ */
    const ssCounters = function() {

        const nums = document.querySelectorAll('.counter-items .num');
        if (!nums.length || !('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (!entry.isIntersecting) return;
                observer.unobserve(entry.target);

                const el    = entry.target;
                const node = el.childNodes[0];
                const text = node ? node.textContent.trim() : '';
                const m    = text.match(/^([\d.]+)([kKmM]?)$/);
                if (!m) return;

                const target   = parseFloat(m[1]);
                const suffix   = m[2] || '';
                const decimal  = m[1].indexOf('.') !== -1;
                const duration = 1600;
                const t0       = performance.now();

                function tick(t) {
                    const p = Math.min((t - t0) / duration, 1);
                    const e = 1 - Math.pow(1 - p, 3);
                    const v = target * e;
                    node.textContent = (decimal ? v.toFixed(1) : Math.round(v)) + suffix;
                    if (p < 1) requestAnimationFrame(tick);
                }

                requestAnimationFrame(tick);
            });
        }, { threshold: 0.4 });

        nums.forEach(function(num) { observer.observe(num); });

    }; // end ssCounters


   /* masked word-by-word title reveal
    * ------------------------------------------------------ */
    const ssTitleReveal = function() {

        document.querySelectorAll('.text-display-title').forEach(function(title) {

            const words = title.textContent.trim().split(/\s+/);
            if (!words.length) return;

            title.textContent = '';

            words.forEach(function(word, i) {
                const mask  = document.createElement('span');
                const inner = document.createElement('span');

                mask.className  = 'tt-word';
                inner.className = 'tt-inner';
                inner.textContent = word;
                inner.style.setProperty('--tt-delay', (i * 70) + 'ms');

                mask.appendChild(inner);
                title.appendChild(mask);

                if (i < words.length - 1) {
                    title.appendChild(document.createTextNode(' '));
                }
            });
        });

    }; // end ssTitleReveal


   /* Initialize
    * ------------------------------------------------------ */
    (function ssInit() {

        ssPreloader();
        ssMoveHeader();
        ssMobileMenu();
        ssScrollSpy();
        ssGLightbox();
        ssTestimonials();
        ssAlertBoxes();
        ssMoveTo();
        ssScrollReveal();
        ssScrollStory();
        ssCounters();
        ssTitleReveal();

    })();

})(document.documentElement);