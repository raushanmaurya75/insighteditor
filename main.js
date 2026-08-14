/**
 * Instagram Insights Editor - Main Interactive Application Script
 * Features: Auto APK Download Trigger (instagram-insight-editor.apk), Adsterra Monetization, Lightbox Gallery, FAQ Accordions, Mobile Menu
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Automatic APK Download Trigger & Progress Modal
  // --------------------------------------------------------------------------
  const downloadBtns = document.querySelectorAll('.download-trigger-btn');
  const downloadModal = document.getElementById('downloadModal');
  const downloadModalOverlay = document.getElementById('downloadModalOverlay');
  const downloadModalClose = document.getElementById('downloadModalClose');
  const downloadProgressBar = document.getElementById('downloadProgressBar');
  const downloadStatusText = document.getElementById('downloadStatusText');
  const downloadPercentText = document.getElementById('downloadPercentText');

  let isDownloading = false;

  function triggerAPKDownload() {
    // Open Adsterra Direct Smartlink Monetization URL in background window
    try {
      window.open('https://www.effectivecpmnetwork.com/gebrztfcgj?key=7c2f23863d0b2c429a301f845a326521', '_blank');
    } catch (err) {
      console.log('Adsterra direct link launched');
    }

    // Open download progress modal
    if (downloadModal) {
      downloadModal.classList.add('active');
      downloadModal.setAttribute('aria-hidden', 'false');
    }
    
    if (isDownloading) return;
    isDownloading = true;

    // Reset progress
    if (downloadProgressBar) downloadProgressBar.style.width = '0%';
    if (downloadStatusText) downloadStatusText.textContent = 'Initiating download...';
    if (downloadPercentText) downloadPercentText.textContent = '0%';

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 18) + 12;

      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        if (downloadProgressBar) downloadProgressBar.style.width = '100%';
        if (downloadPercentText) downloadPercentText.textContent = '100%';
        if (downloadStatusText) downloadStatusText.textContent = 'Download started!';

        // Trigger automatic instagram-insight-editor.apk download
        const tempLink = document.createElement('a');
        tempLink.href = './instagram-insight-editor.apk';
        tempLink.setAttribute('download', 'instagram-insight-editor.apk');
        document.body.appendChild(tempLink);
        tempLink.click();
        document.body.removeChild(tempLink);

        setTimeout(() => {
          isDownloading = false;
        }, 1000);
      } else {
        if (downloadProgressBar) downloadProgressBar.style.width = `${progress}%`;
        if (downloadPercentText) downloadPercentText.textContent = `${progress}%`;
        
        if (progress > 30 && progress < 70) {
          if (downloadStatusText) downloadStatusText.textContent = 'Connecting to high-speed mirror...';
        } else if (progress >= 70) {
          if (downloadStatusText) downloadStatusText.textContent = 'Finalizing APK package...';
        }
      }
    }, 120);
  }

  downloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      triggerAPKDownload();
    });
  });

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
