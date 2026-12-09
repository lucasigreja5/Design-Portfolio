/* ==========================================================================
   Lucas Igreja Portfolio — Interactive UI, Art-Directed Covers & Modals
   ========================================================================== */

(function attachPortfolioUI(global) {
  let lang = 'en';
  let activeFilter = 'all';
  let activeDisciplineId = 'uiux';
  let activeCareerTab = 'experience';
  let currentModalProjectId = null;
  let activeModalGalleryStepper = null;
  let isLightboxOpen = false;
  let activeLightboxController = null;
  let lastFocusedEl = null;
  let toastTimer = null;
  const activeScrollLocks = new Set();
  let lockTouchStartY = 0;

  const DATA = global.PORTFOLIO_DATA;

  function onLockedTouchStart(e) {
    if (e.touches && e.touches.length) {
      lockTouchStartY = e.touches[0].clientY;
    }
  }

  function preventLockedScroll(e, deltaY) {
    if (activeScrollLocks.size === 0) return;
    if (e.target && e.target.closest && e.target.closest('.lightbox-thumbs')) return;
    const scroller = e.target && e.target.closest ? e.target.closest('.modal-panel, .mobile-drawer-panel') : null;
    if (!scroller) {
      e.preventDefault();
      return;
    }
    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll <= 1) {
      if (e.target.closest('.modal-gallery-strip')) return;
      e.preventDefault();
      return;
    }
    if ((deltaY < 0 && scroller.scrollTop <= 0) || (deltaY > 0 && scroller.scrollTop >= maxScroll - 1)) {
      e.preventDefault();
    }
  }

  function onLockedWheel(e) {
    preventLockedScroll(e, e.deltaY);
  }

  function onLockedTouchMove(e) {
    const dy = e.touches && e.touches.length ? lockTouchStartY - e.touches[0].clientY : 0;
    preventLockedScroll(e, dy);
  }

  function setScrollLock(owner, locked) {
    const wasLocked = activeScrollLocks.size > 0;
    if (locked) {
      activeScrollLocks.add(owner);
    } else {
      activeScrollLocks.delete(owner);
    }
    const isLocked = activeScrollLocks.size > 0;
    const overflow = isLocked ? 'hidden' : '';
    document.documentElement.style.overflow = overflow;
    document.body.style.overflow = overflow;

    if (isLocked && !wasLocked) {
      document.addEventListener('wheel', onLockedWheel, { passive: false });
      document.addEventListener('touchstart', onLockedTouchStart, { passive: true });
      document.addEventListener('touchmove', onLockedTouchMove, { passive: false });
    } else if (!isLocked && wasLocked) {
      document.removeEventListener('wheel', onLockedWheel);
      document.removeEventListener('touchstart', onLockedTouchStart);
      document.removeEventListener('touchmove', onLockedTouchMove);
    }
  }

  function trapFocus(container, e) {
    if (!container || e.key !== 'Tab') return;
    const focusables = Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hasAttribute('disabled') && el.getClientRects().length > 0);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function getNestedCopy(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : ''), obj);
  }

  function showToast(message) {
    const toast = document.getElementById('siteToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
  }

  function getVisibleProjects() {
    return DATA.projects.filter((p) => p.visible !== false);
  }

  function getFilteredProjects() {
    const visible = getVisibleProjects();
    if (activeFilter === 'all') return visible;
    return visible.filter((p) => p.category === activeFilter);
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function isMobileVideoMode() {
    return Boolean(window.matchMedia && window.matchMedia('(max-width: 767px)').matches);
  }

  function resolveVideoSrc(desktopSrc, mobileSrc) {
    if (mobileSrc && isMobileVideoMode()) return mobileSrc;
    return desktopSrc || '';
  }

  function resolveImageSrc(desktopSrc, mobileSrc) {
    if (mobileSrc && isMobileVideoMode()) return mobileSrc;
    return desktopSrc || '';
  }

  function syncHeroBannerVideo() {
    const heroFrame = document.getElementById('heroMediaFrame');
    const heroVideo = document.getElementById('heroBannerVideo');
    const heroImg = document.getElementById('heroBannerImg');
    if (!heroFrame || !heroVideo || !heroImg) return;

    if (prefersReducedMotion()) {
      if (!heroVideo.paused) heroVideo.pause();
      heroVideo.hidden = true;
      heroImg.hidden = false;
      heroFrame.classList.remove('is-video-active');
      global.PortfolioMotion?.syncHeroVideo?.();
      return;
    }

    const targetSrc = resolveVideoSrc(heroVideo.dataset.srcDesktop, heroVideo.dataset.srcMobile);
    if (targetSrc && heroVideo.getAttribute('src') !== targetSrc) {
      const wasPlaying = !heroVideo.paused;
      heroVideo.src = targetSrc;
      heroVideo.load();
      if (wasPlaying) {
        const playPromise = heroVideo.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    }
    heroImg.hidden = true;
    heroVideo.hidden = false;
    heroFrame.classList.add('is-video-active');
    global.PortfolioMotion?.syncHeroVideo?.();
  }

  function syncResponsiveVideos() {
    syncHeroBannerVideo();
    const useMobile = isMobileVideoMode();
    document.querySelectorAll('.project-video[data-src-desktop]').forEach((video) => {
      const targetSrc = resolveVideoSrc(video.dataset.srcDesktop, video.dataset.srcMobile);
      if (!targetSrc || video.getAttribute('src') === targetSrc) return;
      const wasPlaying = !video.paused;
      video.src = targetSrc;
      video.load();
      if (wasPlaying) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    });

    const heroVideoEl = document.getElementById('modalHeroVideo');
    const heroImgEl = document.getElementById('modalHeroImg');
    const heroStageEl = (heroVideoEl || heroImgEl)?.closest('.modal-hero-stage');
    if (heroVideoEl && !heroVideoEl.hidden && heroVideoEl.dataset.srcDesktop) {
      heroStageEl?.classList.remove('is-portrait-media');
      const targetSrc = resolveVideoSrc(heroVideoEl.dataset.srcDesktop, heroVideoEl.dataset.srcMobile);
      const usePortrait = Boolean(heroVideoEl.dataset.srcMobile && useMobile && !prefersReducedMotion());
      heroStageEl?.classList.toggle('is-portrait-video', usePortrait);
      if (targetSrc && heroVideoEl.getAttribute('src') !== targetSrc) {
        const wasPlaying = !heroVideoEl.paused;
        heroVideoEl.src = targetSrc;
        heroVideoEl.load();
        if (wasPlaying) {
          if (!isLightboxOpen) {
            const playPromise = heroVideoEl.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => {});
            }
          } else {
            heroVideoEl.pause();
          }
        }
      }
    } else if (heroImgEl && !heroImgEl.hidden && heroImgEl.dataset.srcDesktop) {
      heroStageEl?.classList.remove('is-portrait-video');
      const targetImgSrc = resolveImageSrc(heroImgEl.dataset.srcDesktop, heroImgEl.dataset.srcMobile);
      if (targetImgSrc && heroImgEl.getAttribute('src') !== targetImgSrc) {
        heroImgEl.src = targetImgSrc;
      }
      const usePortraitMedia = Boolean((heroImgEl.dataset.srcMobile || heroImgEl.dataset.portraitMobile === 'true') && useMobile);
      heroStageEl?.classList.toggle('is-portrait-media', usePortraitMedia);
    } else {
      heroStageEl?.classList.remove('is-portrait-video', 'is-portrait-media');
    }

    global.PortfolioMotion?.syncCarouselVideos?.();

    const lbVideoEl = document.getElementById('lightboxVideo');
    const lbImgEl = document.getElementById('lightboxImg');
    if (isLightboxOpen && lbVideoEl && !lbVideoEl.hidden && lbVideoEl.dataset.srcDesktop) {
      const lbSrc = resolveVideoSrc(lbVideoEl.dataset.srcDesktop, lbVideoEl.dataset.srcMobile);
      if (lbSrc && lbVideoEl.getAttribute('src') !== lbSrc) {
        const wasPlaying = !lbVideoEl.paused;
        lbVideoEl.src = lbSrc;
        lbVideoEl.load();
        if (wasPlaying) {
          const playPromise = lbVideoEl.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        }
      }
    } else if (isLightboxOpen && lbImgEl && !lbImgEl.hidden && lbImgEl.dataset.srcDesktop) {
      const lbImgSrc = resolveImageSrc(lbImgEl.dataset.srcDesktop, lbImgEl.dataset.srcMobile);
      if (lbImgSrc && lbImgEl.getAttribute('src') !== lbImgSrc) {
        lbImgEl.src = lbImgSrc;
      }
    }
  }

  function closeLightbox() {
    const lb = document.getElementById('galleryLightbox');
    if (!lb || !isLightboxOpen) return;
    const returnEl = activeLightboxController ? activeLightboxController.returnFocusEl : null;
    if (activeLightboxController && typeof activeLightboxController.destroy === 'function') {
      activeLightboxController.destroy();
    }
    const lbVideo = document.getElementById('lightboxVideo');
    if (lbVideo && typeof lbVideo.pause === 'function') {
      lbVideo.pause();
    }
    lb.classList.remove('is-open', 'is-zoomed', 'is-dragging', 'is-video-slide');
    lb.setAttribute('aria-hidden', 'true');
    lb.inert = true;
    isLightboxOpen = false;
    activeLightboxController = null;
    setScrollLock('lightbox', false);
    const modalHeroVid = document.getElementById('modalHeroVideo');
    if (modalHeroVid && !modalHeroVid.hidden && !prefersReducedMotion()) {
      const p = modalHeroVid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    if (returnEl && typeof returnEl.focus === 'function' && document.contains(returnEl)) {
      returnEl.focus();
    }
  }

  function openLightbox(project, startIdx, onSyncModalSlide, returnFocusEl) {
    const lb = document.getElementById('galleryLightbox');
    const gallery = Array.isArray(project?.gallery) ? project.gallery : null;
    if (!lb || !gallery || !gallery.length) return;

    const loc = project[lang];
    const m = DATA.copy[lang].modal;
    const prevGalleryLabel = lang === 'pt' ? 'Imagem anterior' : 'Previous image';
    const nextGalleryLabel = lang === 'pt' ? 'Próxima imagem' : 'Next image';

    const heroStageEl = document.querySelector('#caseModalContent .modal-hero-stage');
    heroStageEl?.classList.remove('is-hover-preview', 'is-portrait-video', 'is-portrait-media');
    pauseModalVideo();
    const heroVideoEl = document.getElementById('modalHeroVideo');
    if (heroVideoEl) heroVideoEl.hidden = true;

    const totalPad = String(gallery.length).padStart(2, '0');
    const dotsHtml = gallery.length > 1
      ? gallery.map((item, idx) => {
          const label = (lang === 'pt' ? item.labelPt : item.labelEn) || loc.title;
          return `<button type="button" class="lightbox-dot-btn" data-lb-idx="${idx}" aria-label="${label}" title="${label}">${String(idx + 1).padStart(2, '0')}</button>`;
        }).join('')
      : '';

    const navHtml = gallery.length > 1
      ? `<button type="button" id="lightboxPrevBtn" class="lightbox-nav is-prev" aria-label="${prevGalleryLabel}">
           <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10.5 3.2 5.7 8l4.8 4.8" /></svg>
         </button>
         <button type="button" id="lightboxNextBtn" class="lightbox-nav is-next" aria-label="${nextGalleryLabel}">
           <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5.5 3.2 10.3 8l-4.8 4.8" /></svg>
         </button>`
      : '';

    lb.innerHTML = `
      <div class="lightbox-topbar">
        <div class="lightbox-meta">
          <span class="lightbox-counter" id="lightboxCounter">01 / ${totalPad}</span>
          <span class="lightbox-caption" id="lightboxCaption"></span>
        </div>
        <div class="lightbox-controls">
          <div class="lightbox-zoom-group" id="lightboxZoomGroup">
            <button type="button" class="lightbox-zoom-btn" id="lightboxZoomOutBtn" aria-label="${m.zoomOut || 'Zoom out'}">−</button>
            <button type="button" class="lightbox-zoom-readout" id="lightboxZoomResetBtn" aria-label="${m.zoomReset || 'Reset zoom'}" title="${m.zoomReset || 'Reset zoom'}">100%</button>
            <button type="button" class="lightbox-zoom-btn" id="lightboxZoomInBtn" aria-label="${m.zoomIn || 'Zoom in'}">+</button>
          </div>
          <span class="lightbox-divider" aria-hidden="true"></span>
          <button type="button" class="lightbox-close-btn" id="lightboxCloseBtn" aria-label="${m.lightboxClose || 'Close fullscreen view'}">
            <span class="drawer-close-icon" aria-hidden="true">
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>
      <div class="lightbox-viewport" id="lightboxViewport">
        <div class="lightbox-media-wrap" id="lightboxMediaWrap">
          <video id="lightboxVideo" class="lightbox-video" controls muted loop playsinline preload="metadata" hidden></video>
          <img id="lightboxImg" class="lightbox-img" src="" alt="" />
        </div>
        ${navHtml}
      </div>
      <div class="lightbox-footer">
        <span class="lightbox-hint lightbox-hint-desktop">${m.lightboxHint || 'CLICK IMAGE TO ZOOM · DRAG TO PAN · ← / → NAVIGATE'}</span>
        <span class="lightbox-hint lightbox-hint-mobile">${m.lightboxHintMobile || 'DOUBLE-TAP OR PINCH TO ZOOM · SWIPE TO NAVIGATE'}</span>
        ${dotsHtml ? `<div class="lightbox-thumbs" role="tablist" aria-label="${m.galleryHint || 'Project Gallery'}">${dotsHtml}</div>` : ''}
      </div>
    `;

    let lbIdx = ((startIdx % gallery.length) + gallery.length) % gallery.length;
    let zoom = 1;
    let tx = 0;
    let ty = 0;
    let isPointerDown = false;
    let didDrag = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOriginTx = 0;
    let dragOriginTy = 0;
    let touchPinchStartDist = 0;
    let touchPinchStartZoom = 1;
    let touchSwipeStartX = 0;
    let touchSwipeStartY = 0;
    let lastTapTime = 0;
    let didPinch = false;

    const counterEl = document.getElementById('lightboxCounter');
    const captionEl = document.getElementById('lightboxCaption');
    const zoomGroupEl = document.getElementById('lightboxZoomGroup');
    const zoomOutBtn = document.getElementById('lightboxZoomOutBtn');
    const zoomResetBtn = document.getElementById('lightboxZoomResetBtn');
    const zoomInBtn = document.getElementById('lightboxZoomInBtn');
    const closeBtn = document.getElementById('lightboxCloseBtn');
    const viewportEl = document.getElementById('lightboxViewport');
    const mediaWrapEl = document.getElementById('lightboxMediaWrap');
    const lbImgEl = document.getElementById('lightboxImg');
    const lbVideoEl = document.getElementById('lightboxVideo');
    const prevBtn = document.getElementById('lightboxPrevBtn');
    const nextBtn = document.getElementById('lightboxNextBtn');
    const dotBtns = lb.querySelectorAll('.lightbox-dot-btn');

    function clampPan(nextTx, nextTy, targetZoom) {
      if (!viewportEl || !lbImgEl || targetZoom <= 1.005) {
        return { x: 0, y: 0 };
      }
      const vw = viewportEl.clientWidth;
      const vh = viewportEl.clientHeight;
      const iw = lbImgEl.offsetWidth * targetZoom;
      const ih = lbImgEl.offsetHeight * targetZoom;
      const maxX = Math.max(0, (iw - vw) / 2 + 24);
      const maxY = Math.max(0, (ih - vh) / 2 + 24);
      return {
        x: Math.max(-maxX, Math.min(maxX, nextTx)),
        y: Math.max(-maxY, Math.min(maxY, nextTy))
      };
    }

    function applyTransform(animate) {
      if (!mediaWrapEl) return;
      mediaWrapEl.classList.toggle('is-animating', Boolean(animate));
      const clamped = clampPan(tx, ty, zoom);
      tx = clamped.x;
      ty = clamped.y;
      mediaWrapEl.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
      lb.classList.toggle('is-zoomed', zoom > 1.01);
      if (zoomResetBtn) {
        zoomResetBtn.textContent = `${Math.round(zoom * 100)}%`;
      }
      if (zoomOutBtn) zoomOutBtn.disabled = zoom <= 1.01;
      if (zoomInBtn) zoomInBtn.disabled = zoom >= 2.49;
    }

    function setZoomLevel(nextZoom, focalClientX, focalClientY, animate) {
      const clampedZoom = Math.max(1, Math.min(2.5, Number(nextZoom.toFixed(2))));
      if (clampedZoom <= 1.01) {
        zoom = 1;
        tx = 0;
        ty = 0;
      } else {
        if (typeof focalClientX === 'number' && typeof focalClientY === 'number' && viewportEl) {
          const rect = viewportEl.getBoundingClientRect();
          const dx = focalClientX - (rect.left + rect.width / 2);
          const dy = focalClientY - (rect.top + rect.height / 2);
          const factor = (clampedZoom - zoom) / Math.max(1, zoom);
          tx = tx - dx * factor * 0.85;
          ty = ty - dy * factor * 0.85;
        }
        zoom = clampedZoom;
      }
      applyTransform(animate);
    }

    function showLightboxSlide(nextIdx) {
      const count = gallery.length;
      lbIdx = ((nextIdx % count) + count) % count;
      const item = gallery[lbIdx];
      if (!item) return;

      const label = (lang === 'pt' ? item.labelPt : item.labelEn) || loc.title;
      if (counterEl) {
        counterEl.textContent = `${String(lbIdx + 1).padStart(2, '0')} / ${totalPad}`;
      }
      if (captionEl) captionEl.textContent = label;

      dotBtns.forEach((btn, i) => {
        const active = i === lbIdx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-current', active ? 'true' : 'false');
      });

      zoom = 1;
      tx = 0;
      ty = 0;
      applyTransform(false);

      const showVideo = item.type === 'video' && !prefersReducedMotion();
      lb.classList.toggle('is-video-slide', showVideo);
      if (zoomGroupEl) zoomGroupEl.hidden = showVideo;

      if (showVideo && lbVideoEl && lbImgEl) {
        const videoSrc = resolveVideoSrc(item.src, item.mobileSrc);
        lbImgEl.hidden = true;
        lbVideoEl.dataset.srcDesktop = item.src || '';
        lbVideoEl.dataset.srcMobile = item.mobileSrc || '';
        lbVideoEl.src = videoSrc;
        lbVideoEl.poster = item.poster || project.image || '';
        lbVideoEl.setAttribute('aria-label', `${loc.title} — ${label}`);
        lbVideoEl.hidden = false;
        try {
          lbVideoEl.currentTime = 0;
        } catch (_err) {
          // Ignore seek errors before metadata loads
        }
        const p = lbVideoEl.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else if (lbImgEl && lbVideoEl) {
        lbVideoEl.pause();
        lbVideoEl.hidden = true;
        const desktopImg = item.type === 'video' ? (item.poster || project.image || '') : (item.src || '');
        const mobileImg = item.type === 'video' ? '' : (item.mobileSrc || '');
        lbImgEl.dataset.srcDesktop = desktopImg;
        lbImgEl.dataset.srcMobile = mobileImg;
        lbImgEl.src = resolveImageSrc(desktopImg, mobileImg);
        lbImgEl.alt = `${loc.title} — ${label}`;
        lbImgEl.hidden = false;
      }

      if (typeof onSyncModalSlide === 'function') {
        onSyncModalSlide(lbIdx);
      }
    }

    let downOnImg = false;

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return;
      if (e.target.closest('.lightbox-nav')) return;
      if (lb.classList.contains('is-video-slide')) {
        if (e.target === viewportEl) closeLightbox();
        return;
      }
      if (e.target !== lbImgEl) {
        if (zoom <= 1.01) closeLightbox();
        return;
      }
      isPointerDown = true;
      downOnImg = true;
      didDrag = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragOriginTx = tx;
      dragOriginTy = ty;
      if (zoom > 1.01) {
        lb.classList.add('is-dragging');
        viewportEl.setPointerCapture?.(e.pointerId);
      }
    };

    const onPointerMove = (e) => {
      if (!isPointerDown || e.pointerType === 'touch' || zoom <= 1.01) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.hypot(dx, dy) >= 5) didDrag = true;
      tx = dragOriginTx + dx;
      ty = dragOriginTy + dy;
      applyTransform(false);
    };

    const onPointerUp = (e) => {
      if (!isPointerDown || e.pointerType === 'touch') return;
      isPointerDown = false;
      lb.classList.remove('is-dragging');
      if (viewportEl.hasPointerCapture?.(e.pointerId)) {
        viewportEl.releasePointerCapture(e.pointerId);
      }
      if (!didDrag && downOnImg) {
        if (zoom <= 1.01) {
          setZoomLevel(2, e.clientX, e.clientY, true);
        } else {
          setZoomLevel(1, null, null, true);
        }
      }
      downOnImg = false;
    };

    const onWheel = (e) => {
      if (lb.classList.contains('is-video-slide')) return;
      e.preventDefault();
      const step = e.deltaY < 0 ? 0.25 : -0.25;
      setZoomLevel(zoom + step, e.clientX, e.clientY, false);
    };

    const getTouchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    const onTouchStart = (e) => {
      if (e.target.closest('.lightbox-nav') || lb.classList.contains('is-video-slide')) return;
      if (e.touches.length === 2) {
        didPinch = true;
        touchPinchStartDist = getTouchDist(e.touches[0], e.touches[1]);
        touchPinchStartZoom = zoom;
      } else if (e.touches.length === 1) {
        didPinch = false;
        didDrag = false;
        touchSwipeStartX = e.touches[0].clientX;
        touchSwipeStartY = e.touches[0].clientY;
        dragStartX = touchSwipeStartX;
        dragStartY = touchSwipeStartY;
        dragOriginTx = tx;
        dragOriginTy = ty;
      }
    };

    const onTouchMove = (e) => {
      if (lb.classList.contains('is-video-slide')) return;
      if (e.touches.length === 2 && touchPinchStartDist > 0) {
        e.preventDefault();
        const dist = getTouchDist(e.touches[0], e.touches[1]);
        const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        setZoomLevel(touchPinchStartZoom * (dist / touchPinchStartDist), cx, cy, false);
      } else if (e.touches.length === 1 && zoom > 1.01) {
        e.preventDefault();
        const dx = e.touches[0].clientX - dragStartX;
        const dy = e.touches[0].clientY - dragStartY;
        if (Math.hypot(dx, dy) >= 6) didDrag = true;
        tx = dragOriginTx + dx;
        ty = dragOriginTy + dy;
        applyTransform(false);
      }
    };

    const onTouchEnd = (e) => {
      if (lb.classList.contains('is-video-slide') || didPinch) {
        if (e.touches.length === 0) didPinch = false;
        return;
      }
      if (!e.changedTouches || !e.changedTouches.length) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchSwipeStartX;
      const dy = t.clientY - touchSwipeStartY;
      if (zoom <= 1.01 && Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) && gallery.length > 1) {
        showLightboxSlide(lbIdx + (dx < 0 ? 1 : -1));
        return;
      }
      if (!didDrag && Math.hypot(dx, dy) < 10 && e.target === lbImgEl) {
        const now = Date.now();
        if (now - lastTapTime < 300) {
          lastTapTime = 0;
          if (zoom <= 1.01) {
            setZoomLevel(2, t.clientX, t.clientY, true);
          } else {
            setZoomLevel(1, null, null, true);
          }
        } else {
          lastTapTime = now;
        }
      }
    };

    closeBtn?.addEventListener('click', closeLightbox);
    prevBtn?.addEventListener('click', () => showLightboxSlide(lbIdx - 1));
    nextBtn?.addEventListener('click', () => showLightboxSlide(lbIdx + 1));
    zoomInBtn?.addEventListener('click', () => setZoomLevel(zoom + 0.5, null, null, true));
    zoomOutBtn?.addEventListener('click', () => setZoomLevel(zoom - 0.5, null, null, true));
    zoomResetBtn?.addEventListener('click', () => setZoomLevel(zoom > 1.01 ? 1 : 2, null, null, true));
    dotBtns.forEach((btn) => {
      btn.addEventListener('click', () => showLightboxSlide(Number(btn.dataset.lbIdx)));
    });
    viewportEl?.addEventListener('pointerdown', onPointerDown);
    viewportEl?.addEventListener('pointermove', onPointerMove);
    viewportEl?.addEventListener('pointerup', onPointerUp);
    viewportEl?.addEventListener('pointercancel', onPointerUp);
    viewportEl?.addEventListener('wheel', onWheel, { passive: false });
    viewportEl?.addEventListener('touchstart', onTouchStart, { passive: true });
    viewportEl?.addEventListener('touchmove', onTouchMove, { passive: false });
    viewportEl?.addEventListener('touchend', onTouchEnd, { passive: true });

    activeLightboxController = {
      returnFocusEl: returnFocusEl || document.activeElement,
      step: (delta) => showLightboxSlide(lbIdx + delta),
      adjustZoom: (delta) => {
        if (!lb.classList.contains('is-video-slide')) {
          setZoomLevel(zoom + delta, null, null, true);
        }
      },
      resetZoom: () => {
        if (!lb.classList.contains('is-video-slide')) {
          setZoomLevel(1, null, null, true);
        }
      },
      destroy: () => {
        viewportEl?.removeEventListener('pointerdown', onPointerDown);
        viewportEl?.removeEventListener('pointermove', onPointerMove);
        viewportEl?.removeEventListener('pointerup', onPointerUp);
        viewportEl?.removeEventListener('pointercancel', onPointerUp);
        viewportEl?.removeEventListener('wheel', onWheel);
        viewportEl?.removeEventListener('touchstart', onTouchStart);
        viewportEl?.removeEventListener('touchmove', onTouchMove);
        viewportEl?.removeEventListener('touchend', onTouchEnd);
      }
    };

    isLightboxOpen = true;
    lb.inert = false;
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    setScrollLock('lightbox', true);
    showLightboxSlide(startIdx);
    closeBtn?.focus();
  }

  function pauseModalVideo() {
    const heroVideoEl = document.getElementById('modalHeroVideo');
    if (heroVideoEl && typeof heroVideoEl.pause === 'function') {
      heroVideoEl.pause();
    }
  }

  /* Bespoke SVG/HTML cover art matching each of the 9 Behance projects */
  function renderCoverVisual(project, currentLang) {
    const loc = project[currentLang];
    if (project.video && !prefersReducedMotion()) {
      const initialSrc = resolveVideoSrc(project.video, project.videoMobile);
      return `
        <img src="${project.image || ''}" alt="${loc.title}" class="project-photo project-cover-img" loading="lazy" />
        <video class="project-photo project-video is-hover-video" src="${initialSrc}" data-src-desktop="${project.video}" data-src-mobile="${project.videoMobile || ''}" poster="${project.image || ''}" muted loop playsinline preload="metadata" aria-hidden="true"></video>`;
    }
    if (project.image) {
      return `<img src="${project.image}" alt="${loc.title}" class="project-photo" loading="lazy" />`;
    }

    switch (project.coverStyle) {
      case 'sonar-bsb':
        return `
          <div class="art-canvas art-sonar-bsb">
            <div>
              <span class="art-badge-mono" style="color: #D4FF00;">FREQUENCY FOUND · V1.0</span>
              <div class="art-headline">SONAR<br/>BSB</div>
              <p class="art-subcopy">${loc.subtitle}</p>
            </div>
            <div class="art-phone-frame" aria-hidden="true">
              <div style="height: 10px; width: 55%; background: #0A0A0C;"></div>
              <div style="flex: 1; background: linear-gradient(145deg, #4C1D95 0%, #D4FF00 100%); display: flex; align-items: flex-end; padding: 8px;">
                <div style="width: 100%; height: 14px; background: #0A0A0C;"></div>
              </div>
              <div style="height: 8px; width: 85%; background: #D4D2CC;"></div>
              <div style="height: 8px; width: 62%; background: #D4D2CC;"></div>
            </div>
          </div>`;

      case 'olivias-coffee':
        return `
          <div class="art-canvas art-olivias-coffee">
            <div>
              <span class="art-badge-mono" style="color: #E7D8B1;">ECO-FIRST ESPRESSO</span>
              <div class="art-headline" style="color: #F4EFE4;">OLIVIA'S<br/>COFFEE</div>
              <p class="art-subcopy">${loc.subtitle}</p>
            </div>
            <div class="art-phone-frame" style="background: #103324; border-color: #E7D8B1;" aria-hidden="true">
              <div style="width: 34px; height: 34px; border-radius: 50%; border: 2px solid #E7D8B1; margin: 0 auto;"></div>
              <div style="height: 46%; background: #E7D8B1;"></div>
              <div style="height: 8px; width: 80%; background: rgba(231,216,177,0.45);"></div>
              <div style="height: 8px; width: 55%; background: rgba(231,216,177,0.3);"></div>
            </div>
          </div>`;

      case 'gdf-cic':
        return `
          <div class="art-canvas art-gdf-cic">
            <div>
              <span class="art-badge-mono" style="color: #93C5FD;">GDF / SECOM · 2022</span>
              <div class="art-headline">BSB 2022<br/>CIC CULTURAS</div>
              <p class="art-subcopy">${loc.subtitle}</p>
            </div>
            <div class="art-emblem-card" aria-hidden="true">
              <div class="font-display" style="color: #14234B; font-size: 1.5rem; line-height: 0.95; text-align: center;">BSB<br/>2022</div>
            </div>
          </div>`;

      case 'gdf-undf':
        return `
          <div class="art-canvas art-gdf-undf">
            <div>
              <span class="art-badge-mono" style="color: #60A5FA;">GDF / FUNAB · 2021</span>
              <div class="art-headline">UNDF<br/>IDENTITY</div>
              <p class="art-subcopy">${loc.subtitle}</p>
            </div>
            <div class="art-emblem-card" aria-hidden="true">
              <svg viewBox="0 0 140 120" width="120" height="104" fill="none">
                <polygon points="36,20 74,48 36,76 20,64 46,48 20,32" fill="#0F2F61" />
                <polygon points="62,20 100,48 62,76 46,64 72,48 46,32" fill="#2563EB" />
                <polygon points="88,20 126,48 88,76 72,64 98,48 72,32" fill="#60A5FA" />
                <text x="70" y="106" text-anchor="middle" fill="#0A192F" font-family="Inter, sans-serif" font-weight="700" font-size="18" letter-spacing="2">UnDF</text>
              </svg>
            </div>
          </div>`;

      case 'gdf-economia':
        return `
          <div class="art-canvas art-gdf-economia">
            <div>
              <span class="art-badge-mono" style="color: #93C5FD;">GDF · 2021</span>
              <div class="art-headline">SECRETARIA<br/>DE ECONOMIA</div>
              <p class="art-subcopy">${loc.subtitle}</p>
            </div>
            <div class="art-emblem-card" aria-hidden="true">
              <svg viewBox="0 0 120 120" width="110" height="110" fill="none">
                <circle cx="60" cy="60" r="46" fill="#1E40AF" />
                <polygon points="60,26 68,52 94,60 68,68 60,94 52,68 26,60 52,52" fill="#FACC15" />
                <rect x="55" y="42" width="10" height="36" fill="#16A34A" />
                <rect x="42" y="55" width="36" height="10" fill="#16A34A" />
              </svg>
            </div>
          </div>`;

      case 'gdf-clube':
        return `
          <div class="art-canvas art-gdf-clube">
            <div>
              <span class="art-badge-mono" style="color: #FB923C;">GDF · 2020</span>
              <div class="art-headline">CLUBE DE<br/>DESCONTO</div>
              <p class="art-subcopy">${loc.subtitle}</p>
            </div>
            <div class="art-emblem-card" aria-hidden="true">
              <svg viewBox="0 0 120 120" width="110" height="110" fill="none">
                <rect x="22" y="38" width="38" height="48" fill="#F97316" />
                <rect x="46" y="30" width="38" height="56" fill="#2563EB" opacity="0.9" />
                <rect x="64" y="42" width="34" height="44" fill="#38BDF8" opacity="0.88" />
                <path d="M40 72 Q60 88 80 72" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" />
              </svg>
            </div>
          </div>`;

      case 'gdf-fabrica':
        return `
          <div class="art-canvas art-gdf-fabrica">
            <div>
              <span class="art-badge-mono" style="color: #FBBF24;">GDF / SECOM · 2020</span>
              <div class="art-headline">FÁBRICA<br/>SOCIAL</div>
              <p class="art-subcopy">${loc.subtitle}</p>
            </div>
            <div class="art-emblem-card" aria-hidden="true">
              <svg viewBox="0 0 120 120" width="110" height="110" fill="none">
                <circle cx="44" cy="74" r="22" stroke="#1D4ED8" stroke-width="10" stroke-dasharray="9 6" />
                <circle cx="76" cy="78" r="16" stroke="#2563EB" stroke-width="8" stroke-dasharray="7 5" />
                <circle cx="64" cy="44" r="11" fill="#F59E0B" />
                <circle cx="78" cy="28" r="7" fill="#FB923C" />
              </svg>
            </div>
          </div>`;

      case 'volvo-xc60':
        return `
          <div class="art-canvas art-volvo-xc60">
            <div>
              <span class="art-badge-mono" style="color: #CBD5E1;">CHAMPION VOLVO · 2018</span>
              <div class="art-headline">NOVO XC60<br/>EMPENA OOH</div>
              <p class="art-subcopy">${loc.subtitle}</p>
            </div>
            <div class="art-editorial-sheet" style="background: #14181D; color: #FFFFFF; border: 1px solid rgba(255,255,255,0.22);" aria-hidden="true">
              <span class="font-mono" style="font-size: 0.65rem; color: #94A3B8;">OUTDOOR / EMPENA</span>
              <div>
                <div class="font-display" style="font-size: 1.5rem; line-height: 0.95;">O CARRO QUE DIRIGE COM VOCÊ.</div>
                <div style="height: 2px; width: 48px; background: #FFFFFF; margin-top: 12px;"></div>
              </div>
            </div>
          </div>`;

      case 'volvo-selekt':
        return `
          <div class="art-canvas art-volvo-selekt">
            <div>
              <span class="art-badge-mono" style="color: #93C5FD;">CHAMPION VOLVO · 2018</span>
              <div class="art-headline">VOLVO<br/>SELEKT</div>
              <p class="art-subcopy">${loc.subtitle}</p>
            </div>
            <div class="art-editorial-sheet" style="background: #F8FAFC; color: #0F172A;" aria-hidden="true">
              <svg viewBox="0 0 120 70" width="110" height="64" fill="none">
                <path d="M12 62 C26 16, 94 16, 108 62 Z" fill="#CBD5E1" />
                <rect x="8" y="62" width="104" height="4" fill="#0F172A" />
              </svg>
              <div>
                <div class="font-display" style="font-size: 1.25rem; line-height: 1;">BRASÍLIA DESIGN</div>
                <span class="font-mono" style="font-size: 0.62rem; color: #475569;">PRINT ADVERTISING</span>
              </div>
            </div>
          </div>`;

      case 'caubr-editorial':
      default:
        return `
          <div class="art-canvas art-caubr-editorial">
            <div>
              <span class="art-badge-mono" style="color: #7DD3FC;">CAU/BR · 2015</span>
              <div class="art-headline">INFORMES<br/>EDITORIAIS</div>
              <p class="art-subcopy">${loc.subtitle}</p>
            </div>
            <div class="art-editorial-sheet" style="background: #0284C7; color: #FFFFFF;" aria-hidden="true">
              <div class="font-display" style="font-size: 1.1rem; line-height: 1.05;">ELEIÇÕES DO CAU/BR</div>
              <div style="background: #FFFFFF; padding: 10px; display: flex; flex-direction: column; gap: 6px;">
                <div style="height: 6px; width: 90%; background: #0F172A;"></div>
                <div style="height: 6px; width: 75%; background: #94A3B8;"></div>
                <div style="height: 6px; width: 82%; background: #94A3B8;"></div>
              </div>
            </div>
          </div>`;
    }
  }

  function renderProjects() {
    const stack = document.getElementById('projectsStack');
    const totalEl = document.getElementById('stickyCounterTotal');
    const numEl = document.getElementById('stickyCounterNum');
    const titleEl = document.getElementById('railTitle');
    const progressEl = document.getElementById('railProgressFill');
    if (!stack) return;

    const list = getFilteredProjects();
    const copy = DATA.copy[lang].projects;
    const preservedIdx =
      global.PortfolioMotion && typeof global.PortfolioMotion.getActiveProjectIndex === 'function'
        ? global.PortfolioMotion.getActiveProjectIndex()
        : 0;

    stack.innerHTML = '';
    list.forEach((proj, idx) => {
      const loc = proj[lang];
      const displayNum = String(idx + 1).padStart(2, '0');
      const card = document.createElement('article');
      card.className = 'project-card';
      card.dataset.projectId = proj.id;
      card.dataset.displayIndex = displayNum;
      card.dataset.era = loc.era;
      card.dataset.title = loc.title;
      card.innerHTML = `
        <button class="project-trigger" type="button" data-open-project="${proj.id}" aria-label="${loc.title} — ${copy.viewCase}">
          <div class="project-media-box">
            <div class="project-artwork">
              ${renderCoverVisual(proj, lang)}
            </div>
          </div>
          <div class="project-caption-bar">
            <h3 class="project-caption-title" title="${displayNum} / ${loc.title}">${displayNum} / ${loc.title}</h3>
            <span class="project-caption-meta">${loc.categoryLabel}</span>
          </div>
        </button>
      `;
      stack.appendChild(card);
    });

    if (list.length > 0) {
      const firstLoc = list[0][lang];
      if (numEl) numEl.textContent = '01';
      if (totalEl) totalEl.textContent = `/ ${String(list.length).padStart(2, '0')}`;
      if (titleEl) titleEl.textContent = firstLoc.title;
      if (progressEl) progressEl.style.transform = `scaleX(${1 / list.length})`;
    }

    stack.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openProjectModal(btn.dataset.openProject, btn);
      });
    });

    stack.querySelectorAll('.project-card').forEach((card) => {
      const hoverVideo = card.querySelector('.project-video.is-hover-video');
      if (!hoverVideo) return;
      card.addEventListener('mouseenter', () => {
        if (prefersReducedMotion() || document.getElementById('caseModalBackdrop')?.classList.contains('is-open')) {
          return;
        }
        card.classList.add('is-video-hover');
        try {
          hoverVideo.currentTime = 0;
        } catch (_err) {
          // Ignore if metadata is not ready yet
        }
        const playPromise = hoverVideo.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('is-video-hover');
        if (!hoverVideo.paused) hoverVideo.pause();
      });
    });

    const prevBtn = document.getElementById('projectsPrevBtn');
    const nextBtn = document.getElementById('projectsNextBtn');
    if (prevBtn && copy.prevProject) prevBtn.setAttribute('aria-label', copy.prevProject);
    if (nextBtn && copy.nextProject) nextBtn.setAttribute('aria-label', copy.nextProject);

    if (global.PortfolioMotion && typeof global.PortfolioMotion.refreshSticky === 'function') {
      global.PortfolioMotion.refreshSticky(list.length, preservedIdx);
    }
  }

  function syncCareerToggle() {
    document.querySelectorAll('#careerToggle .career-option').forEach((btn) => {
      const isCurrent = btn.dataset.careerTab === activeCareerTab;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
    });
    const panel = document.getElementById('careerContent');
    if (panel) {
      panel.setAttribute(
        'aria-labelledby',
        activeCareerTab === 'education' ? 'careerTabEducation' : 'careerTabExperience'
      );
    }
  }

  function renderCareer() {
    const container = document.getElementById('careerContent');
    if (!container) return;

    syncCareerToggle();

    const items = DATA.evolution.filter((item) => item.category === activeCareerTab);
    const rowsHtml = items
      .map((item) => {
        const loc = item[lang];
        return `
          <div class="evolution-row">
            <div class="font-mono evolution-period">${loc.period || item.period}</div>
            <div>
              <h3 class="evolution-role">${loc.role}</h3>
              <div class="evolution-org">${loc.org}</div>
              <p class="evolution-detail">${loc.detail}</p>
            </div>
          </div>`;
      })
      .join('');

    container.innerHTML = `<div class="evolution-list">${rowsHtml}</div>`;
  }

  function setCareerTab(nextTab) {
    if ((nextTab !== 'experience' && nextTab !== 'education') || nextTab === activeCareerTab) return;
    activeCareerTab = nextTab;
    renderCareer();
    if (global.ScrollTrigger && typeof global.ScrollTrigger.refresh === 'function') {
      global.ScrollTrigger.refresh();
    }
    if (global.PortfolioMotion && typeof global.PortfolioMotion.refreshNavSpy === 'function') {
      global.PortfolioMotion.refreshNavSpy();
    }
  }

  function renderDisciplines() {
    const listEl = document.getElementById('disciplinesList');
    const copyEl = document.getElementById('disciplineCopy');
    const bgLayers = document.querySelectorAll('.disc-bg-layer');
    if (!listEl) return;

    listEl.innerHTML = '';
    DATA.disciplines.forEach((disc) => {
      const loc = disc[lang];
      const isActive = disc.id === activeDisciplineId;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = `discipline-tab${isActive ? ' is-active' : ''}`;
      btn.setAttribute('aria-selected', String(isActive));
      btn.setAttribute('aria-controls', 'disciplineCopy');
      btn.dataset.discId = disc.id;
      btn.innerHTML = `
        <span class="word-primary">${loc.primary}</span>
        <span class="word-secondary">${loc.secondary}</span>
      `;

      const activate = () => {
        activeDisciplineId = disc.id;
        listEl.querySelectorAll('.discipline-tab').forEach((el) => {
          const active = el.dataset.discId === disc.id;
          el.classList.toggle('is-active', active);
          el.setAttribute('aria-selected', String(active));
        });
        bgLayers.forEach((layer) => {
          layer.classList.toggle('is-active', layer.dataset.discBg === disc.id);
        });
        if (copyEl) copyEl.textContent = loc.description;
      };

      btn.addEventListener('click', activate);
      btn.addEventListener('mouseenter', activate);
      listEl.appendChild(btn);

      if (isActive) {
        if (copyEl) copyEl.textContent = loc.description;
      }
    });
  }

  function applyStaticCopy() {
    const copy = DATA.copy[lang];
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = getNestedCopy(copy, el.dataset.i18n);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const val = getNestedCopy(copy, el.dataset.i18nAria);
      if (val) el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('#langToggle .lang-option').forEach((btn) => {
      const isCurrent = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
  }

  /* ------------------------------------------------------------------------
     MODALS (CASE STUDY)
     ------------------------------------------------------------------------ */
  function getModalNeighbors(projectId) {
    const activeList = getFilteredProjects();
    const visibleList = getVisibleProjects();
    const listForNav = activeList.some((p) => p.id === projectId) ? activeList : visibleList;
    const idx = listForNav.findIndex((p) => p.id === projectId);
    const safeIdx = idx >= 0 ? idx : 0;
    const total = listForNav.length;
    const prevIdx = (safeIdx - 1 + total) % total;
    const nextIdx = (safeIdx + 1) % total;
    return {
      listForNav,
      totalCount: total,
      displayIndex: String(safeIdx + 1).padStart(2, '0'),
      prevDisplayIndex: String(prevIdx + 1).padStart(2, '0'),
      nextDisplayIndex: String(nextIdx + 1).padStart(2, '0'),
      project: listForNav[safeIdx],
      prevProj: listForNav[prevIdx],
      nextProj: listForNav[nextIdx]
    };
  }

  function openProjectModal(projectId, triggerEl, focusTargetId) {
    const backdrop = document.getElementById('caseModalBackdrop');
    const bodyEl = document.getElementById('caseModalContent');
    if (!backdrop || !bodyEl) return;

    const { project, prevProj, nextProj, displayIndex, prevDisplayIndex, nextDisplayIndex, totalCount } = getModalNeighbors(projectId);
    if (!project) return;

    const wasAlreadyOpen = backdrop.classList.contains('is-open');
    currentModalProjectId = project.id;
    activeModalGalleryStepper = null;
    if (!wasAlreadyOpen || triggerEl) {
      lastFocusedEl = triggerEl || document.activeElement;
    }
    global.PortfolioMotion?.setModalOpen?.(true);

    const loc = project[lang];
    const m = DATA.copy[lang].modal;
    const pCopy = DATA.copy[lang].projects;
    const toolsHtml = project.tools.map((tool) => `<li>${tool}</li>`).join('');

    const totalProjectsPad = String(totalCount).padStart(2, '0');
    const prevLabel = m.prevProjectBtn || m.prevShort;
    const nextLabel = m.nextProjectBtn || m.nextShort;

    bodyEl.innerHTML = `
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-index">${displayIndex}</span>
          <h2 class="modal-title" id="modalHeading">${loc.title}</h2>
        </div>
        <div class="modal-header-actions">
          <div class="modal-header-nav" role="group" aria-label="${pCopy.heading}">
            <button
              class="modal-step-btn"
              id="modalPrevBtn"
              type="button"
              data-modal-jump="${prevProj.id}"
              aria-label="${prevLabel}: ${prevProj[lang].title}"
              title="${prevDisplayIndex} · ${prevProj[lang].title}"
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M16 10H4M4 10L9 5M4 10L9 15" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
              </svg>
              <span class="roll-wrap modal-step-label">
                <span class="roll-track">
                  <span>${prevLabel}</span>
                  <span aria-hidden="true">${prevLabel}</span>
                </span>
              </span>
            </button>
            <span class="modal-step-sep" aria-hidden="true">/</span>
            <span class="modal-step-mobile-count" aria-hidden="true">${displayIndex}/${totalProjectsPad}</span>
            <button
              class="modal-step-btn"
              id="modalNextBtn"
              type="button"
              data-modal-jump="${nextProj.id}"
              aria-label="${nextLabel}: ${nextProj[lang].title}"
              title="${nextDisplayIndex} · ${nextProj[lang].title}"
            >
              <span class="roll-wrap modal-step-label">
                <span class="roll-track">
                  <span>${nextLabel}</span>
                  <span aria-hidden="true">${nextLabel}</span>
                </span>
              </span>
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
              </svg>
            </button>
          </div>
          <span class="modal-header-divider" aria-hidden="true"></span>
          <button class="modal-close-icon-btn" type="button" id="modalCloseBtn" aria-label="${m.closeBtn}">
            <span class="drawer-close-icon" aria-hidden="true">
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>
      <div class="modal-body">
        ${(() => {
          const gallery = Array.isArray(project.gallery) && project.gallery.length ? project.gallery : null;
          if (!gallery) {
            return `<div class="modal-hero-art">${renderCoverVisual(project, lang)}</div>`;
          }
          const firstItem = gallery[0];
          const firstLabel = (lang === 'pt' ? firstItem.labelPt : firstItem.labelEn) || loc.title;
          const prevGalleryLabel = lang === 'pt' ? 'Imagem anterior' : 'Previous image';
          const nextGalleryLabel = lang === 'pt' ? 'Próxima imagem' : 'Next image';
          const expandSlideLabel = m.expandSlide || 'Expand slide fullscreen';
          const stageControlsHtml = `
                <button type="button" id="modalStageExpandBtn" class="modal-stage-expand" aria-label="${expandSlideLabel}" title="${expandSlideLabel}">
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" aria-hidden="true">
                    <path d="M10 2.5h3.5V6M13.5 2.5 9.2 6.8M6 13.5H2.5V10M2.5 13.5l4.3-4.3" />
                  </svg>
                </button>` + (gallery.length > 1 ? `
                <button type="button" id="modalGalleryPrevBtn" class="modal-stage-nav is-prev" aria-label="${prevGalleryLabel}">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10.5 3.2 5.7 8l4.8 4.8" /></svg>
                </button>
                <button type="button" id="modalGalleryNextBtn" class="modal-stage-nav is-next" aria-label="${nextGalleryLabel}">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5.5 3.2 10.3 8l-4.8 4.8" /></svg>
                </button>` : '');
          const thumbsHtml = gallery.map((item, idx) => {
            const label = (lang === 'pt' ? item.labelPt : item.labelEn) || loc.title;
            const isVideo = item.type === 'video';
            const thumbSrc = item.poster || item.src;
            const playBadge = isVideo
              ? '<span class="modal-thumb-play" aria-hidden="true"><svg viewBox="0 0 12 12" width="10" height="10" fill="currentColor"><polygon points="2,1 11,6 2,11"/></svg></span>'
              : '';
            return `
              <button
                type="button"
                class="modal-gallery-thumb${idx === 0 ? ' is-active' : ''}${isVideo ? ' is-video-thumb' : ''}"
                data-gallery-idx="${idx}"
                role="tab"
                aria-selected="${idx === 0 ? 'true' : 'false'}"
                aria-label="${label}"
                title="${label}"
              >
                <img src="${thumbSrc}" alt="${label}" loading="lazy" />${playBadge}
              </button>
            `;
          }).join('');
          const firstImgDesktop = firstItem.type === 'video' ? (firstItem.poster || project.image || '') : (firstItem.src || '');
          const firstImgMobile = firstItem.type === 'video' ? '' : (firstItem.mobileSrc || '');
          const firstImgSrc = resolveImageSrc(firstImgDesktop, firstImgMobile);
          return `
            <div class="modal-hero-showcase">
              <div class="modal-hero-art modal-hero-stage">
                <video id="modalHeroVideo" class="modal-hero-video" muted loop playsinline preload="metadata" hidden></video>
                <img id="modalHeroImg" class="modal-hero-img" src="${firstImgSrc}" data-src-desktop="${firstImgDesktop}" data-src-mobile="${firstImgMobile}" data-portrait-mobile="${firstItem.portraitMobile ? 'true' : ''}" alt="${loc.title} — ${firstLabel}" />${stageControlsHtml}
              </div>
              <div class="modal-gallery-strip" role="tablist" aria-label="${m.galleryHint || 'Project Gallery'}">
                ${thumbsHtml}
              </div>
            </div>
          `;
        })()}
        <div class="modal-narrative-grid">
          <div class="modal-narrative-col modal-overview-col">
            <h4>${m.overview}</h4>
            <p>${loc.context}</p>
            <p>${loc.approach}</p>
            <p>${loc.outcome}</p>
          </div>
          <div class="modal-narrative-col modal-tools-col">
            <h4>${m.toolsHeading}</h4>
            <ul class="modal-tools-list">${toolsHtml}</ul>
            ${(() => {
              if (!project.liveDemoUrl) return '';
              const demoLabel = (lang === 'pt' ? project.liveDemoLabelPt : project.liveDemoLabelEn) || m.liveDemoCta || 'OPEN LIVE DEMO';
              return `
                <div class="modal-demo-wrap">
                  <a class="modal-demo-link" href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer">${demoLabel}</a>
                </div>
              `;
            })()}
          </div>
        </div>
      </div>
    `;

    bodyEl.scrollTop = 0;
    backdrop.inert = false;
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-labelledby', 'modalHeading');
    setScrollLock('modal', true);

    const closeBtn = document.getElementById('modalCloseBtn');
    closeBtn?.addEventListener('click', closeModal);

    bodyEl.querySelectorAll('[data-modal-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pauseModalVideo();
        openProjectModal(btn.dataset.modalJump, lastFocusedEl, btn.id);
      });
    });

    const heroVideoEl = document.getElementById('modalHeroVideo');
    const heroImgEl = document.getElementById('modalHeroImg');
    const expandStageBtn = document.getElementById('modalStageExpandBtn');
    const galleryPrevBtn = document.getElementById('modalGalleryPrevBtn');
    const galleryNextBtn = document.getElementById('modalGalleryNextBtn');
    const thumbBtns = bodyEl.querySelectorAll('.modal-gallery-thumb');

    if (heroImgEl && thumbBtns.length && Array.isArray(project.gallery)) {
      let activeGalleryIdx = 0;

      const heroStageEl = bodyEl.querySelector('.modal-hero-stage');
      const showGallerySlide = (nextIdx) => {
        const count = project.gallery.length;
        const wrappedIdx = ((nextIdx % count) + count) % count;
        const item = project.gallery[wrappedIdx];
        if (!item) return;
        heroStageEl?.classList.remove('is-hover-preview');
        activeGalleryIdx = wrappedIdx;
        const label = (lang === 'pt' ? item.labelPt : item.labelEn) || loc.title;
        const showDedicatedVideo = item.type === 'video' && heroVideoEl && !prefersReducedMotion();
        heroStageEl?.classList.toggle('is-zoomable', !showDedicatedVideo);
        if (showDedicatedVideo) {
          heroStageEl?.classList.remove('is-portrait-media');
          const videoSrc = resolveVideoSrc(item.src, item.mobileSrc);
          const usePortraitStage = Boolean(item.mobileSrc && isMobileVideoMode());
          heroStageEl?.classList.toggle('is-portrait-video', usePortraitStage);
          heroImgEl.hidden = true;
          heroVideoEl.dataset.srcDesktop = item.src || '';
          heroVideoEl.dataset.srcMobile = item.mobileSrc || '';
          heroVideoEl.src = videoSrc;
          heroVideoEl.poster = item.poster || project.image || '';
          heroVideoEl.setAttribute('aria-label', `${loc.title} — ${label}`);
          heroVideoEl.hidden = false;
          try {
            heroVideoEl.currentTime = 0;
          } catch (_err) {
            // Ignore if media metadata is not ready yet
          }
          if (!isLightboxOpen) {
            const playPromise = heroVideoEl.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => {});
            }
          } else {
            heroVideoEl.pause();
          }
        } else {
          heroStageEl?.classList.remove('is-portrait-video');
          if (heroVideoEl) {
            heroVideoEl.pause();
            heroVideoEl.hidden = true;
          }
          const desktopImg = item.type === 'video' ? (item.poster || project.image || '') : (item.src || '');
          const mobileImg = item.type === 'video' ? '' : (item.mobileSrc || '');
          const usePortraitMedia = Boolean((mobileImg || item.portraitMobile) && isMobileVideoMode());
          heroStageEl?.classList.toggle('is-portrait-media', usePortraitMedia);
          heroImgEl.dataset.srcDesktop = desktopImg;
          heroImgEl.dataset.srcMobile = mobileImg;
          heroImgEl.dataset.portraitMobile = item.portraitMobile ? 'true' : '';
          heroImgEl.src = resolveImageSrc(desktopImg, mobileImg);
          heroImgEl.alt = `${loc.title} — ${label}`;
          heroImgEl.hidden = false;
        }
        thumbBtns.forEach((btn, i) => {
          const isCurrent = i === wrappedIdx;
          btn.classList.toggle('is-active', isCurrent);
          btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
          if (isCurrent) {
            btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
          }
        });
      };

      showGallerySlide(0);

      expandStageBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(project, activeGalleryIdx, showGallerySlide, expandStageBtn);
      });

      heroStageEl?.addEventListener('click', (e) => {
        if (e.target.closest('.modal-stage-nav, #modalStageExpandBtn')) return;
        const curItem = project.gallery[activeGalleryIdx];
        if (!curItem) return;
        if (curItem.type !== 'video' || prefersReducedMotion()) {
          openLightbox(project, activeGalleryIdx, showGallerySlide, expandStageBtn || heroStageEl);
        }
      });

      if (heroStageEl && heroVideoEl && project.video) {
        heroStageEl.addEventListener('mouseenter', () => {
          if (activeGalleryIdx !== 0 || prefersReducedMotion()) return;
          const videoSrc = resolveVideoSrc(project.video, project.videoMobile);
          const usePortraitStage = Boolean(project.videoMobile && isMobileVideoMode());
          heroStageEl.classList.remove('is-portrait-media');
          heroStageEl.classList.toggle('is-portrait-video', usePortraitStage);
          if (heroVideoEl.getAttribute('src') !== videoSrc) {
            heroVideoEl.src = videoSrc;
          }
          heroVideoEl.dataset.srcDesktop = project.video || '';
          heroVideoEl.dataset.srcMobile = project.videoMobile || '';
          heroVideoEl.poster = project.image || '';
          heroVideoEl.hidden = false;
          heroStageEl.classList.add('is-hover-preview');
          try {
            heroVideoEl.currentTime = 0;
          } catch (_err) {
            // Ignore if metadata is not ready yet
          }
          if (!isLightboxOpen) {
            const playPromise = heroVideoEl.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => {});
            }
          } else {
            heroVideoEl.pause();
          }
        });
        heroStageEl.addEventListener('mouseleave', () => {
          if (!heroStageEl.classList.contains('is-hover-preview')) return;
          heroStageEl.classList.remove('is-hover-preview', 'is-portrait-video');
          heroVideoEl.pause();
          heroVideoEl.hidden = true;
        });
      }

      thumbBtns.forEach((thumb) => {
        thumb.addEventListener('click', () => {
          showGallerySlide(Number(thumb.dataset.galleryIdx));
        });
      });

      galleryPrevBtn?.addEventListener('click', () => showGallerySlide(activeGalleryIdx - 1));
      galleryNextBtn?.addEventListener('click', () => showGallerySlide(activeGalleryIdx + 1));

      if (project.gallery.length > 1) {
        activeModalGalleryStepper = (delta) => showGallerySlide(activeGalleryIdx + delta);

        const heroStageEl = bodyEl.querySelector('.modal-hero-stage');
        if (heroStageEl) {
          let touchStartX = 0;
          let touchStartY = 0;
          heroStageEl.addEventListener(
            'touchstart',
            (e) => {
              if (!e.touches || !e.touches.length) return;
              touchStartX = e.touches[0].clientX;
              touchStartY = e.touches[0].clientY;
            },
            { passive: true }
          );
          heroStageEl.addEventListener(
            'touchend',
            (e) => {
              if (!e.changedTouches || !e.changedTouches.length) return;
              const dx = e.changedTouches[0].clientX - touchStartX;
              const dy = e.changedTouches[0].clientY - touchStartY;
              if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
                showGallerySlide(activeGalleryIdx + (dx < 0 ? 1 : -1));
              }
            },
            { passive: true }
          );
        }
      }
    }

    const targetFocus = focusTargetId ? document.getElementById(focusTargetId) : closeBtn;
    targetFocus?.focus();
  }

  function closeModal() {
    if (isLightboxOpen) closeLightbox();
    const backdrop = document.getElementById('caseModalBackdrop');
    if (!backdrop || !backdrop.classList.contains('is-open')) return;
    pauseModalVideo();
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.removeAttribute('aria-labelledby');
    backdrop.inert = true;
    setScrollLock('modal', false);
    global.PortfolioMotion?.setModalOpen?.(false);
    currentModalProjectId = null;
    activeModalGalleryStepper = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function setLanguage(nextLang) {
    if (!nextLang || (nextLang !== 'en' && nextLang !== 'pt') || nextLang === lang) return;
    lang = nextLang;
    applyStaticCopy();
    renderProjects();
    renderCareer();
    renderDisciplines();

    if (currentModalProjectId) {
      openProjectModal(currentModalProjectId, lastFocusedEl);
    }
    if (global.ScrollTrigger && typeof global.ScrollTrigger.refresh === 'function') {
      global.ScrollTrigger.refresh();
    }
    if (global.PortfolioMotion && typeof global.PortfolioMotion.refreshNavSpy === 'function') {
      global.PortfolioMotion.refreshNavSpy();
    }
  }

  function toggleLanguage() {
    setLanguage(lang === 'en' ? 'pt' : 'en');
  }

  function init() {
    applyStaticCopy();
    syncHeroBannerVideo();
    renderProjects();
    renderCareer();
    renderDisciplines();

    // Language toggle (clicking inactive switches to it; clicking active or '/' toggles)
    const langToggle = document.getElementById('langToggle');
    langToggle?.addEventListener('click', (e) => {
      const opt = e.target.closest('.lang-option');
      if (opt && opt.dataset.lang && opt.dataset.lang !== lang) {
        setLanguage(opt.dataset.lang);
      } else {
        toggleLanguage();
      }
    });

    // Career section toggle (clicking option activates it; clicking '/' flips between tabs)
    const careerToggle = document.getElementById('careerToggle');
    careerToggle?.addEventListener('click', (e) => {
      const opt = e.target.closest('.career-option');
      if (opt && opt.dataset.careerTab) {
        setCareerTab(opt.dataset.careerTab);
      } else if (e.target.closest('.career-sep')) {
        setCareerTab(activeCareerTab === 'experience' ? 'education' : 'experience');
      }
    });
    careerToggle?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = activeCareerTab === 'experience' ? 'education' : 'experience';
        setCareerTab(next);
        const nextBtn = careerToggle.querySelector(`[data-career-tab="${next}"]`);
        nextBtn?.focus();
      }
    });

    // Disciplines tablist keyboard navigation
    const disciplinesList = document.getElementById('disciplinesList');
    disciplinesList?.addEventListener('keydown', (e) => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const tabs = Array.from(disciplinesList.querySelectorAll('.discipline-tab'));
      if (!tabs.length) return;
      e.preventDefault();
      const idx = tabs.indexOf(document.activeElement);
      const delta = e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 1;
      const nextIdx = idx >= 0 ? (idx + delta + tabs.length) % tabs.length : 0;
      tabs[nextIdx].click();
      tabs[nextIdx].focus();
    });

    const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', () => {
        syncHeroBannerVideo();
        renderProjects();
        if (currentModalProjectId) {
          pauseModalVideo();
          openProjectModal(currentModalProjectId, lastFocusedEl);
        }
      });
    }

    const mobileVideoQuery = window.matchMedia ? window.matchMedia('(max-width: 767px)') : null;
    if (mobileVideoQuery && typeof mobileVideoQuery.addEventListener === 'function') {
      mobileVideoQuery.addEventListener('change', syncResponsiveVideos);
    }

    // Modal backdrop + Esc + Tab focus trap + ArrowLeft/ArrowRight navigation
    const backdrop = document.getElementById('caseModalBackdrop');
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (isLightboxOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeLightbox();
          return;
        }
        const lbEl = document.getElementById('galleryLightbox');
        if (e.key === 'Tab') {
          trapFocus(lbEl, e);
          return;
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          activeLightboxController?.step?.(e.key === 'ArrowLeft' ? -1 : 1);
          return;
        }
        if (e.key === '+' || e.key === '=') {
          e.preventDefault();
          activeLightboxController?.adjustZoom?.(0.5);
          return;
        }
        if (e.key === '-') {
          e.preventDefault();
          activeLightboxController?.adjustZoom?.(-0.5);
          return;
        }
        if (e.key === '0') {
          e.preventDefault();
          activeLightboxController?.resetZoom?.();
          return;
        }
        return;
      }
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      if (!currentModalProjectId) return;
      if (e.key === 'Tab') {
        trapFocus(backdrop, e);
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const delta = e.key === 'ArrowLeft' ? -1 : 1;
        if (!e.shiftKey && typeof activeModalGalleryStepper === 'function') {
          activeModalGalleryStepper(delta);
          return;
        }
        const { prevProj, nextProj } = getModalNeighbors(currentModalProjectId);
        pauseModalVideo();
        if (delta < 0) {
          openProjectModal(prevProj.id, lastFocusedEl, 'modalPrevBtn');
        } else {
          openProjectModal(nextProj.id, lastFocusedEl, 'modalNextBtn');
        }
      }
    });
  }

  global.PortfolioUI = {
    init,
    openProjectModal,
    closeModal,
    setScrollLock,
    trapFocus
  };
})(window);
