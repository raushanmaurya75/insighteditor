/**
 * Instagram Insights Editor - Main Interactive Application Script
 * Features: Auto APK Download Trigger (instagram-insight-editor.apk), Lightbox Gallery, FAQ Accordions, Mobile Menu
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. APK Download Trigger & Telegram Redirect Manager
  // --------------------------------------------------------------------------
  const downloadBtns = document.querySelectorAll('.download-trigger-btn');
  const downloadModal = document.getElementById('downloadModal');
  const downloadModalOverlay = document.getElementById('downloadModalOverlay');
  const downloadModalClose = document.getElementById('downloadModalClose');
  const downloadProgressBar = document.getElementById('downloadProgressBar');
  const downloadStatusText = document.getElementById('downloadStatusText');
  const downloadPercentText = document.getElementById('downloadPercentText');
  const directDownloadLink = document.getElementById('directDownloadLink');
  const directDownloadBtnText = document.getElementById('directDownloadBtnText');

  // Official Telegram APK Download URL
  const APK_DOWNLOAD_URL = 'https://t.me/insighteditorapk/113';

  let redirectTimeout = null;
  let progressInterval = null;
  let isRedirectRunning = false;

  function executeRedirect() {
    window.location.assign(APK_DOWNLOAD_URL);
  }

  function openDownloadModal() {
    if (downloadModal) {
      downloadModal.classList.add('active');
      downloadModal.setAttribute('aria-hidden', 'false');
    }
  }

  function closeDownloadModal() {
    if (downloadModal) {
      downloadModal.classList.remove('active');
      downloadModal.setAttribute('aria-hidden', 'true');
    }
    // Cancel scheduled redirect if modal was dismissed
    if (redirectTimeout) {
      clearTimeout(redirectTimeout);
      redirectTimeout = null;
    }
    if (progressInterval) {
      clearInterval(progressInterval);
      progressInterval = null;
    }
    isRedirectRunning = false;
  }

  function startTelegramRedirect() {
    openDownloadModal();

    if (isRedirectRunning) return;
    isRedirectRunning = true;

    if (downloadProgressBar) downloadProgressBar.style.width = '0%';
    if (downloadPercentText) downloadPercentText.textContent = '0%';
    if (downloadStatusText) downloadStatusText.textContent = 'Preparing redirect to Telegram...';
    if (directDownloadBtnText) {
      directDownloadBtnText.textContent = 'Download from Telegram (Click if not redirected)';
    }

    let progress = 0;
    const TOTAL_MS = 2200; // 2.2 seconds redirect notice countdown
    const STEP_MS = 100;
    const increment = 100 / (TOTAL_MS / STEP_MS);

    if (progressInterval) clearInterval(progressInterval);

    progressInterval = setInterval(() => {
      progress += increment;

      if (progress >= 100) {
        progress = 100;
        clearInterval(progressInterval);
        progressInterval = null;

        if (downloadProgressBar) downloadProgressBar.style.width = '100%';
        if (downloadPercentText) downloadPercentText.textContent = '100%';
        if (downloadStatusText) downloadStatusText.textContent = 'Opening Telegram channel now...';
        if (directDownloadBtnText) {
          directDownloadBtnText.textContent = 'Opening Telegram... Tap here if not opened';
        }

        // Trigger redirection
        executeRedirect();
      } else {
        const rounded = Math.min(100, Math.round(progress));
        if (downloadProgressBar) downloadProgressBar.style.width = `${rounded}%`;
        if (downloadPercentText) downloadPercentText.textContent = `${rounded}%`;

        if (progress > 25 && progress < 70) {
          if (downloadStatusText) downloadStatusText.textContent = 'Connecting to Telegram download post...';
        } else if (progress >= 70) {
          if (downloadStatusText) downloadStatusText.textContent = 'Redirecting to Telegram now...';
        }
      }
    }, STEP_MS);
  }

  // Intercept all download trigger buttons
  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      startTelegramRedirect();
    });
  });

  // Direct Telegram CTA inside modal
  if (directDownloadLink) {
    directDownloadLink.addEventListener('click', () => {
      if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
      }
      if (redirectTimeout) {
        clearTimeout(redirectTimeout);
        redirectTimeout = null;
      }
      if (downloadProgressBar) downloadProgressBar.style.width = '100%';
      if (downloadPercentText) downloadPercentText.textContent = '100%';
      if (downloadStatusText) {
        downloadStatusText.textContent = 'Opening Telegram channel...';
      }
      if (directDownloadBtnText) {
        directDownloadBtnText.textContent = 'Opening Telegram... Tap here to retry';
      }
    });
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
