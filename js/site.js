/* ============================================================
   Feb Vincent Salomon — portfolio interactions
   filters, scroll reveal, drag-scroll quotes, copy email
   ============================================================ */
(function () {
    'use strict';

    /* header state on scroll */
    var header = document.getElementById('siteHeader');
    function onScroll() {
        if (header) header.classList.toggle('is-scrolled', window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* hero video — mouse scrubs the timeline (left/right = earlier/later) */
    var hero      = document.querySelector('.hero');
    var heroMedia = document.querySelector('.hero__media');
    var heroVideo = heroMedia ? heroMedia.querySelector('video') : null;
    var finePointer = window.matchMedia('(pointer: fine)').matches;
    var reduced     = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hero && heroVideo && finePointer && !reduced) {
        var targetTime = -1;

        /* reversed: mouse left = end of video, mouse right = start */
        hero.addEventListener('mousemove', function (e) {
            if (!heroVideo.duration) return;
            var r = hero.getBoundingClientRect();
            var p = 1 - Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
            targetTime = p * heroVideo.duration;
            heroVideo.pause();
        });

        /* single rAF loop — only seek when needed and not mid-seek (no lag) */
        (function scrubLoop() {
            if (targetTime >= 0 && !heroVideo.seeking &&
                Math.abs(heroVideo.currentTime - targetTime) > 0.12) {
                heroVideo.currentTime = targetTime;
            }
            requestAnimationFrame(scrubLoop);
        })();

        hero.addEventListener('mouseleave', function () {
            targetTime = -1;
            heroVideo.play();
        });
    }

    /* scroll reveal */
    var revealEls = document.querySelectorAll(
        '.section-head, .about__head, .about__bio p, .about__list-block, .quote, .contact__inner > *'
    );
    revealEls.forEach(function (el, i) {
        el.classList.add('reveal');
        el.style.setProperty('--reveal-delay', Math.min(i % 6, 5) * 80 + 'ms');
    });
    // work + video cards reveal in row order
    document.querySelectorAll('.work-card, .video-card').forEach(function (card, i) {
        card.classList.add('reveal');
        card.style.setProperty('--reveal-delay', (i % 4) * 90 + 'ms');
    });

    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-inview');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    } else {
        document.querySelectorAll('.reveal').forEach(function (el) {
            el.classList.add('is-inview');
        });
    }

    /* works filter */
    var filters = document.querySelectorAll('.filter[data-filter]');
    var cards   = document.querySelectorAll('.work-card');

    filters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var cat = btn.dataset.filter;
            document.querySelectorAll('.filter[data-filter]').forEach(function (b) {
                b.classList.toggle('is-active', b === btn);
            });
            cards.forEach(function (card) {
                var show = cat === 'all' || card.dataset.cat === cat;
                card.classList.toggle('is-hidden', !show);
            });
        });
    });

    /* aspect-ratio badges on video cards */
    document.querySelectorAll('.video-card').forEach(function (card) {
        var figure = card.querySelector('figure');
        if (!figure || figure.querySelector('.ratio-badge')) return;
        var badge = document.createElement('span');
        badge.className = 'ratio-badge';
        badge.textContent = card.classList.contains('video-card--wide') ? '16:9' : '9:16';
        figure.appendChild(badge);
    });

    /* videos filter */
    var vfilters = document.querySelectorAll('.filter[data-vfilter]');
    var vcards   = document.querySelectorAll('.video-card');

    vfilters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var cat = btn.dataset.vfilter;
            document.querySelectorAll('.filter[data-vfilter]').forEach(function (b) {
                b.classList.toggle('is-active', b === btn);
            });
            vcards.forEach(function (card) {
                var show = cat === 'all' || card.dataset.cat === cat;
                card.classList.toggle('is-hidden', !show);
            });
        });
    });

    /* image lightbox (static ads) */
    var imageModal    = document.getElementById('imageModal');
    var imageModalImg = document.getElementById('imageModalImg');

    function closeImageModal() {
        imageModal.hidden = true;
        imageModalImg.src = '';
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.work-card').forEach(function (card) {
        card.addEventListener('click', function (e) {
            e.preventDefault();
            var img = card.querySelector('img');
            imageModalImg.src = card.href;
            imageModalImg.alt = img ? img.alt : '';
            imageModal.hidden = false;
            document.body.style.overflow = 'hidden';
        });
    });

    if (imageModal) {
        imageModal.querySelectorAll('[data-close]').forEach(function (el) {
            el.addEventListener('click', closeImageModal);
        });
    }

    /* video modal (Google Drive embed) */
    var modal      = document.getElementById('videoModal');
    var modalFrame = document.getElementById('videoModalFrame');
    var modalTitle = document.getElementById('videoModalTitle');

    function closeModal() {
        modal.hidden = true;
        modalFrame.src = 'about:blank'; // stops playback
        document.body.style.overflow = '';
    }

    vcards.forEach(function (card) {
        card.addEventListener('click', function () {
            var id = card.dataset.drive;
            if (!id) return;
            modalTitle.textContent = card.dataset.title || '';
            modalFrame.src = 'https://drive.google.com/file/d/' + id + '/preview';
            modal.hidden = false;
            document.body.style.overflow = 'hidden';
        });
    });

    if (modal) {
        modal.querySelectorAll('[data-close]').forEach(function (el) {
            el.addEventListener('click', closeModal);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape') return;
            if (modal && !modal.hidden) closeModal();
            if (imageModal && !imageModal.hidden) closeImageModal();
        });
    }

    /* drag-scroll for quotes track */
    var track = document.querySelector('.quotes__track');
    if (track) {
        var down = false, startX = 0, startScroll = 0, moved = false;

        track.addEventListener('pointerdown', function (e) {
            down = true; moved = false;
            startX = e.clientX;
            startScroll = track.scrollLeft;
            track.classList.add('is-dragging');
        });
        window.addEventListener('pointermove', function (e) {
            if (!down) return;
            var dx = e.clientX - startX;
            if (Math.abs(dx) > 6) moved = true;
            track.scrollLeft = startScroll - dx;
        });
        window.addEventListener('pointerup', function () {
            down = false;
            track.classList.remove('is-dragging');
        });
        track.addEventListener('click', function (e) {
            if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
        }, true);
    }

    /* copy email */
    var copyBtn = document.getElementById('copyEmail');
    if (copyBtn) {
        copyBtn.addEventListener('click', function () {
            var email = 'febvincetnsalomon2@gmail.com';
            function done() {
                copyBtn.textContent = 'Copied!';
                copyBtn.classList.add('is-copied');
                setTimeout(function () {
                    copyBtn.textContent = 'Copy email';
                    copyBtn.classList.remove('is-copied');
                }, 2000);
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(done, done);
            } else {
                var ta = document.createElement('textarea');
                ta.value = email;
                document.body.appendChild(ta);
                ta.select();
                try { document.execCommand('copy'); } catch (e) {}
                document.body.removeChild(ta);
                done();
            }
        });
    }
})();
