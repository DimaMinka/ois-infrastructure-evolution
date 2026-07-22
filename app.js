document.addEventListener('DOMContentLoaded', () => {
  // FAQ Accordion Interactivity
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const currentItem = trigger.closest('.faq-item');
      const isActive = currentItem.classList.contains('active');

      // Close all active items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      // Toggle current item if it wasn't active
      if (!isActive) {
        currentItem.classList.add('active');
      }
    });
  });

  // Smooth Scrolling for Navigation Links
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Master Plan Markdown Modal Viewer
  const modal = document.getElementById('master-plan-modal');
  const openBtn = document.getElementById('open-master-plan-btn');
  const closeBtn = document.getElementById('close-modal-btn');
  const viewerBody = document.getElementById('markdown-viewer-body');
  let isLoaded = false;

  if (openBtn && modal) {
    openBtn.addEventListener('click', async () => {
      modal.classList.add('active');

      if (!isLoaded) {
        try {
          const response = await fetch('./chat-overview.md');
          if (!response.ok) throw new Error('Markdown file not found');
          const markdownText = await response.text();
          
          if (window.marked) {
            viewerBody.innerHTML = window.marked.parse(markdownText);
          } else {
            viewerBody.textContent = markdownText;
          }
          isLoaded = true;
        } catch (err) {
          viewerBody.innerHTML = `<div class="error-msg" style="color: var(--accent-rose);">Failed to load Master Plan: ${err.message}</div>`;
        }
      }
    });

    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }
});
