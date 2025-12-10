
// Initialize AOS (Animate On Scroll)
AOS.init({
  duration: 800,
  once: true,
  offset: 100,
  easing: 'ease-out'
});

// ===================================
// Banner Carousel Functionality
// ===================================
class BannerCarousel {
  constructor() {
    this.slides = document.querySelectorAll('.banner-slide');
    this.indicators = document.querySelectorAll('.indicator');
    this.currentSlide = 0;
    this.autoPlayInterval = null;
    this.autoPlayDelay = 5000; // 5 seconds

    if (this.slides.length > 0) {
      this.init();
    }
  }

  init() {
    // Add click handlers to indicators
    this.indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => this.goToSlide(index));
    });

    // Start auto play
    this.startAutoPlay();

    // Pause on hover
    const bannerCarousel = document.querySelector('.banner-carousel');
    if (bannerCarousel) {
      bannerCarousel.addEventListener('mouseenter', () => this.stopAutoPlay());
      bannerCarousel.addEventListener('mouseleave', () => this.startAutoPlay());
    }
  }

  goToSlide(index) {
    // Remove active class from all slides and indicators
    this.slides.forEach(slide => slide.classList.remove('active'));
    this.indicators.forEach(indicator => indicator.classList.remove('active'));

    // Add active class to current slide and indicator
    this.currentSlide = index;
    this.slides[this.currentSlide].classList.add('active');
    this.indicators[this.currentSlide].classList.add('active');

    // Reset auto play
    this.stopAutoPlay();
    this.startAutoPlay();
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.goToSlide(this.currentSlide);
  }

  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => this.nextSlide(), this.autoPlayDelay);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
  }
}

// Initialize banner carousel
const carousel = new BannerCarousel();

// ===================================
// Custom Cursor
// ===================================
const cursor = document.getElementById('cursor');
if (cursor) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  // Expand cursor on hover over clickable elements
  const clickables = document.querySelectorAll('a, button, .btn, .nav-link');
  clickables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(1.5)';
      cursor.style.borderColor = '#ff6b35';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.borderColor = '#0066cc';
    });
  });
}

// ===================================
// Smooth Scrolling for Anchor Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    // Skip if it's just "#" or empty
    if (href === '#' || href === '') {
      e.preventDefault();
      return;
    }
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offsetTop = target.offsetTop - 80; // Account for fixed navbar
      
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ===================================
// Navbar Scroll Effect
// ===================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  // Add shadow on scroll
  if (currentScroll > 50) {
    navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    navbar.style.padding = '0.5rem 0';
  } else {
    navbar.style.boxShadow = '0 2px 5px rgba(0,0,0,0.05)';
    navbar.style.padding = '1rem 0';
  }
  
  lastScroll = currentScroll;
});

// ===================================
// Active Navigation Link
// ===================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (pageYOffset >= sectionTop - 150) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    
    if (href && href.includes(current) && current !== '') {
      link.classList.add('active');
    }
  });
});

// ===================================
// Mobile Menu Close on Link Click
// ===================================
const navLinksMenu = document.querySelectorAll('.navbar-nav .nav-link');
const menuToggle = document.getElementById('menu');
const bsCollapse = menuToggle ? new bootstrap.Collapse(menuToggle, { toggle: false }) : null;

navLinksMenu.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 992 && bsCollapse) {
      bsCollapse.hide();
    }
  });
});

// ===================================
// Contact Form Submission
// ===================================
const contactForm = document.querySelector('.contact-form form');
const bannerContactForm = document.querySelector('#bannerContactForm');

function setupFormSubmission(form) {
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      // Show loading state
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
      submitBtn.disabled = true;
      
      // Simulate form submission (replace with actual API call)
      setTimeout(() => {
        // Show success message
        showNotification('success', 'Thank you for your message! We will contact you shortly.');
        
        // Reset form
        this.reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }
}

setupFormSubmission(contactForm);
setupFormSubmission(bannerContactForm);

// ===================================
// Notification System
// ===================================
function showNotification(type, message) {
  // Remove existing notifications
  const existing = document.querySelector('.custom-notification');
  if (existing) {
    existing.remove();
  }
  
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `custom-notification alert alert-${type === 'success' ? 'success' : 'danger'} alert-dismissible fade show`;
  notification.style.cssText = 'position: fixed; top: 100px; right: 20px; z-index: 9999; min-width: 300px; box-shadow: 0 5px 20px rgba(0,0,0,0.2);';
  
  notification.innerHTML = `
    <div class="d-flex align-items-center">
      <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2"></i>
      <div>${message}</div>
      <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert"></button>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.remove();
  }, 5000);
}

// ===================================
// Counter Animation for Stats
// ===================================
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start).toLocaleString();
    }
  }, 16);
}

// Trigger counter animation when stats are in view
const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statBoxes = entry.target.querySelectorAll('.stat-box h3');
      statBoxes.forEach(stat => {
        const text = stat.textContent;
        const number = parseInt(text.replace(/\D/g, ''));
        if (number && !stat.classList.contains('animated')) {
          stat.classList.add('animated');
          animateCounter(stat, number);
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const aboutSection = document.querySelector('.about');
if (aboutSection) {
  statsObserver.observe(aboutSection);
}

// ===================================
// Testimonial Slider (Optional Enhancement)
// ===================================
const testimonialSection = document.querySelector('#reviews .row');
if (testimonialSection && window.innerWidth < 768) {
  // Add swipe functionality for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  
  testimonialSection.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  });
  
  testimonialSection.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });
  
  function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
      // Swipe left - could implement carousel navigation here
    }
    if (touchEndX > touchStartX + 50) {
      // Swipe right - could implement carousel navigation here
    }
  }
}

const backToTop = document.createElement('button');
backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTop.className = 'back-to-top';
backToTop.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #0066cc, #00a8e8);
  color: white;
  border: none;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s;
  z-index: 1000;
  box-shadow: 0 5px 20px rgba(0, 102, 204, 0.3);
  font-size: 1.2rem;
`;

document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTop.style.opacity = '1';
    backToTop.style.visibility = 'visible';
  } else {
    backToTop.style.opacity = '0';
    backToTop.style.visibility = 'hidden';
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

backToTop.addEventListener('mouseenter', () => {
  backToTop.style.transform = 'translateY(-5px)';
});

backToTop.addEventListener('mouseleave', () => {
  backToTop.style.transform = 'translateY(0)';
});


window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

const images = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      imageObserver.unobserve(img);
    }
  });
});

images.forEach(img => imageObserver.observe(img));