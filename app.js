// ==========================================================================
// Samsung PRISM VLM-TAMP Progress Update: Client Interactivity
// SRM Institute of Science and Technology & Samsung PRISM
// ==========================================================================

// Filter Video Cards
function filterVideos(category, btnElement) {
  const cards = document.querySelectorAll('.video-card');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach(btn => btn.classList.remove('active'));
  
  if (btnElement) {
    btnElement.classList.add('active');
  } else if (window.event && window.event.target && window.event.target.classList.contains('filter-btn')) {
    window.event.target.classList.add('active');
  }

  cards.forEach(card => {
    const cardCats = (card.getAttribute('data-category') || '').split(' ');
    if (category === 'all' || cardCats.includes(category)) {
      card.style.display = 'flex';
      card.style.animation = 'fadeIn 0.35s ease forwards';
    } else {
      card.style.display = 'none';
    }
  });
}

// Switch between Active Sprint Runs (Run 3 vs Run 2 vs Run 1 vs All)
function switchRunTab(runId, btnElement) {
  const buttons = document.querySelectorAll('.run-tab-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  if (btnElement) {
    btnElement.classList.add('active');
  }

  const runCards = document.querySelectorAll('.sprint-run-card');
  runCards.forEach(card => {
    if (runId === 'all' || card.getAttribute('data-run') === runId) {
      card.style.display = 'block';
      card.style.animation = 'fadeIn 0.4s ease forwards';
      const vid = card.querySelector('video');
      if (vid && vid.paused) {
        vid.play().catch(() => {});
      }
    } else {
      card.style.display = 'none';
    }
  });
}

// Modal Media Viewer with robust streaming & auto-play fallback
const modal = document.getElementById('mediaModal');
const modalTitle = document.getElementById('modalTitle');
const modalMediaWrap = document.getElementById('modalMediaWrap');
const modalCaption = document.getElementById('modalCaption');

function openMediaModal(src, type, caption) {
  if (!modal || !modalTitle || !modalMediaWrap || !modalCaption) return;

  modalTitle.textContent = type === 'image' ? 'Image Specification' : 'Experimental Video Demonstration';
  modalCaption.textContent = caption;

  if (type === 'image') {
    modalMediaWrap.innerHTML = `<img src="${src}" alt="Presentation Asset" style="max-height: 72vh; width: auto; max-width: 100%; border-radius: 8px;">`;
  } else if (type === 'video') {
    const cleanSrc = src.trim();
    const base = cleanSrc.replace(/\.(mp4|webm)$/i, '');
    const poster = base === 'new_3' || base === 'new 3' ? 'new_3_poster.jpg' :
                   base === 'new_2' || base === 'new 2' ? 'new_2_poster.jpg' : 
                   base === 'new_1' || base === 'new 1' ? 'new_1_poster.jpg' : '';

    modalMediaWrap.innerHTML = `
      <video controls autoplay playsinline ${poster ? `poster="${poster}"` : ''} style="max-height: 72vh; width: 100%; border-radius: 8px; background: #000;">
        <source src="${base}.mp4" type="video/mp4">
        <source src="${base}.webm" type="video/webm">
        <source src="${cleanSrc}">
        Your browser does not support the video tag.
      </video>
    `;

    const activeVideo = modalMediaWrap.querySelector('video');
    if (activeVideo) {
      // Attempt playback; fallback to muted if browser blocks audio autoplay
      activeVideo.play().catch(() => {
        activeVideo.muted = true;
        activeVideo.play().catch(err => console.log('Autoplay muted fallback:', err));
      });
    }
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMediaModal() {
  if (!modal || !modalMediaWrap) return;
  const activeVideo = modalMediaWrap.querySelector('video');
  if (activeVideo) {
    activeVideo.pause();
  }
  modal.classList.remove('open');
  modalMediaWrap.innerHTML = '';
  document.body.style.overflow = '';
}

function handleBackdropClick(event) {
  if (event.target === modal) {
    closeMediaModal();
  }
}

// Keyboard shortcuts (Escape key)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
    closeMediaModal();
  }
});

// Active nav link highlight on scroll
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 140;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Ensure initial run visibility on page load (Run 3 active by default)
document.addEventListener('DOMContentLoaded', () => {
  const defaultTab = document.querySelector('.run-tab-btn.active');
  if (defaultTab) {
    const runCards = document.querySelectorAll('.sprint-run-card');
    runCards.forEach(card => {
      if (card.getAttribute('data-run') === 'run3') {
        card.style.display = 'block';
        const vid = card.querySelector('video');
        if (vid) vid.play().catch(() => {});
      } else {
        card.style.display = 'none';
      }
    });
  }
});

console.log("Samsung PRISM VLM-TAMP Closed-Loop Progress Portal initialized.");
