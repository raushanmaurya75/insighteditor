/**
 * Instagram Insights Editor - Main Interactive Application Script
 * Features: Auto APK Download Trigger (instagram-insight-editor.apk), Lightbox Gallery, FAQ Accordions, Mobile Menu
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Automatic APK Download Trigger & Anti-Duplicate Download Manager
  // --------------------------------------------------------------------------
  const downloadBtns = document.querySelectorAll('.download-trigger-btn');
  const downloadModal = document.getElementById('downloadModal');
  const downloadModalOverlay = document.getElementById('downloadModalOverlay');
  const downloadModalClose = document.getElementById('downloadModalClose');
  const downloadProgressBar = document.getElementById('downloadProgressBar');
  const downloadStatusText = document.getElementById('downloadStatusText');
  const downloadPercentText = document.getElementById('downloadPercentText');
  const directDownloadLink = document.getElementById('directDownloadLink');

  // Direct GitHub release binary download URL (100% Client-Side, 0 Vercel bandwidth)
  const APK_DOWNLOAD_URL = 'https://github.com/raushanmaurya75/insight-editor-normal-for-download/releases/download/download/instagram.insight.editor.apk';

  // Anti-duplicate protection cooldown (20 seconds)
  const DUPLICATE_COOLDOWN_MS = 20000;
  let lastDownloadTimestamp = 0;
  let isProgressRunning = false;
  let retryTimerInterval = null;

  function executeClientDownload() {
    // Single client-side trigger direct to GitHub Releases (0 Vercel bandwidth)
    window.location.assign(APK_DOWNLOAD_URL);
  }

  function startFallbackCountdown() {
    if (!directDownloadLink) return;

    if (retryTimerInterval) {
      clearInterval(retryTimerInterval);
      retryTimerInterval = null;
    }

    let remainingSeconds = 10;
    directDownloadLink.classList.add('is-waiting');
    directDownloadLink.classList.remove('is-ready');
    directDownloadLink.textContent = `Download started! (Retry in ${remainingSeconds}s if needed)`;

    retryTimerInterval = setInterval(() => {
      remainingSeconds -= 1;
      if (remainingSeconds > 0) {
        directDownloadLink.textContent = `Download started! (Retry in ${remainingSeconds}s if needed)`;
      } else {
        clearInterval(retryTimerInterval);
        retryTimerInterval = null;
        directDownloadLink.classList.remove('is-waiting');
        directDownloadLink.classList.add('is-ready');
        directDownloadLink.textContent = 'Didn’t start automatically? Tap to retry download';
      }
    }, 1000);
  }

  function openDownloadModal() {
    if (downloadModal) {
      downloadModal.classList.add('active');
      downloadModal.setAttribute('aria-hidden', 'false');
    }
  }

  function runProgressBar() {
    if (isProgressRunning) return;
    isProgressRunning = true;

    if (downloadProgressBar) downloadProgressBar.style.width = '0%';
    if (downloadStatusText) downloadStatusText.textContent = 'Initiating download directly from secure cloud...';
    if (downloadPercentText) downloadPercentText.textContent = '0%';

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 20) + 15;

      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        isProgressRunning = false;

        if (downloadProgressBar) downloadProgressBar.style.width = '100%';
        if (downloadPercentText) downloadPercentText.textContent = '100%';
        if (downloadStatusText) downloadStatusText.textContent = 'Download started! Check your notification bar.';
      } else {
        if (downloadProgressBar) downloadProgressBar.style.width = `${progress}%`;
        if (downloadPercentText) downloadPercentText.textContent = `${progress}%`;

        if (progress > 30 && progress < 70) {
          if (downloadStatusText) downloadStatusText.textContent = 'Connecting to high-speed mirror...';
        } else if (progress >= 70) {
          if (downloadStatusText) downloadStatusText.textContent = 'Finalizing APK package...';
        }
      }
    }, 100);
  }

  function triggerAPKDownload() {
    const now = Date.now();
    const timeSinceLastDownload = now - lastDownloadTimestamp;

    openDownloadModal();

    // Prevent duplicate download if user clicked recently
    if (timeSinceLastDownload < DUPLICATE_COOLDOWN_MS) {
      if (downloadStatusText) {
        downloadStatusText.textContent = 'APK download already in progress! Check your notifications.';
      }
      if (downloadProgressBar) downloadProgressBar.style.width = '100%';
      if (downloadPercentText) downloadPercentText.textContent = '100%';
      return;
    }

    // Set lock timestamp immediately to block any rapid clicks / double taps
    lastDownloadTimestamp = now;

    // Trigger single download directly on client side
    executeClientDownload();

    // Start UI feedback and modal countdown
    runProgressBar();
    startFallbackCountdown();
  }

  // Intercept all download trigger buttons (prevents dual native+script firing)
  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      triggerAPKDownload();
    });
  });

  // Guard direct download link inside modal against accidental double-clicks
  if (directDownloadLink) {
    directDownloadLink.addEventListener('click', (e) => {
      const now = Date.now();
      const timeSinceLastDownload = now - lastDownloadTimestamp;

      // If clicked while countdown is running or within 10s cooldown
      if (timeSinceLastDownload < 10000) {
        e.preventDefault();
        e.stopPropagation();
        if (downloadStatusText) {
          downloadStatusText.textContent = 'Download already initiated! Please check your notification drawer.';
        }
        return;
      }

      // If user waited and clicked to retry
      e.preventDefault();
      lastDownloadTimestamp = now;
      executeClientDownload();
      if (downloadStatusText) {
        downloadStatusText.textContent = 'Download re-initiated! Check notifications.';
      }
      startFallbackCountdown();
    });
  }

  function closeDownloadModal() {
    if (downloadModal) {
      downloadModal.classList.remove('active');
      downloadModal.setAttribute('aria-hidden', 'true');
    }
  }

  if (downloadModalClose) downloadModalClose.addEventListener('click', closeDownloadModal);
  if (downloadModalOverlay) downloadModalOverlay.addEventListener('click', closeDownloadModal);

  // --------------------------------------------------------------------------
  // 2. Screenshot Lightbox Modal Gallery
  // --------------------------------------------------------------------------
  const screenshotCards = document.querySelectorAll('.screenshot-card');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  screenshotCards.forEach(card => {
    card.addEventListener('click', () => {
      const imgSrc = card.getAttribute('data-src');
      const captionText = card.getAttribute('data-caption');

      if (imgSrc && lightboxImg) {
        lightboxImg.src = imgSrc;
        lightboxCaption.textContent = captionText || 'Instagram Insights Editor Screenshot';
        lightboxModal.classList.add('active');
        lightboxModal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      lightboxModal.setAttribute('aria-hidden', 'true');
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxOverlay) lightboxOverlay.addEventListener('click', closeLightbox);

  // ESC Key listener for closing modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeDownloadModal();
    }
  });

  // --------------------------------------------------------------------------
  // 3. FAQ Accordion Logic
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all active items
      faqItems.forEach(otherItem => otherItem.classList.remove('active'));

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // --------------------------------------------------------------------------
  // 4. Mobile Menu Navigation Drawer
  // --------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 5. Scroll to Top Button
  // --------------------------------------------------------------------------
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
