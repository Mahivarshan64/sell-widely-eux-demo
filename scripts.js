/* ============================================
   SELL WIDELY — scripts.js
   All Interactions, Filters, Modals, Forms
   ============================================ */

/* ---- Navbar scroll behavior ---- */
(function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const isTransparent = navbar.classList.contains('transparent');

  function onScroll() {
    if (isTransparent) {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---- Mobile menu ---- */
(function initMobileMenu() {
  const hamburger = document.querySelector('.navbar__hamburger');
  const mobileMenu = document.querySelector('.navbar__mobile');
  const mobileClose = document.querySelector('.navbar__mobile-close');
  const mobileLinks = document.querySelectorAll('.navbar__mobile a');

  if (!hamburger || !mobileMenu) return;

  function openMenu() {
    hamburger.classList.add('open');
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));
})();

/* ---- Active nav link ---- */
(function setActiveLink() {
  const links = document.querySelectorAll('.navbar__nav a, .navbar__mobile a');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ---- Scroll animations ---- */
(function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();

/* ---- Counter animation ---- */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), target);
      el.textContent = current.toLocaleString() + suffix;
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ---- Property Filter ---- */
(function initPropertyFilter() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const propertyCards = document.querySelectorAll('[data-type]');

  if (!filterTabs.length) return;

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');

      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      propertyCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-type') === filter) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.35s ease both';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
})();

/* ---- Property Modal ---- */
const propertyData = [
  {
    id: 1,
    title: '3 BHK Luxury Apartment',
    type: 'Apartment',
    price: '₹65 Lakhs',
    location: 'Nagercoil Town Center',
    area: '1,450 sq.ft',
    bhk: '3 BHK',
    floor: '4th Floor',
    facing: 'East',
    status: 'Ready to Move',
    desc: 'Spacious 3 BHK apartment in the heart of Nagercoil. Modern interiors, premium fixtures, and excellent ventilation. Close to schools, hospitals, and shopping centers. Gated community with 24/7 security.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80',
    badge: 'Featured',
    badgeType: 'gold'
  },
  {
    id: 2,
    title: 'Luxury Villa with Garden',
    type: 'Villa',
    price: '₹1.2 Crore',
    location: 'Marthandam Road',
    area: '2,800 sq.ft',
    bhk: '4 BHK',
    floor: 'Ground + 1',
    facing: 'North',
    status: 'Ready to Move',
    desc: 'Exquisite 4 BHK independent villa with private garden, car park, and modern amenities. Premium location with easy highway access. Perfect for families seeking luxury and privacy.',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900&q=80',
    badge: 'Premium',
    badgeType: 'navy'
  },
  {
    id: 3,
    title: 'Residential Plot',
    type: 'Plot',
    price: '₹28 Lakhs',
    location: 'Colachel Highway',
    area: '2,400 sq.ft',
    bhk: '—',
    floor: '—',
    facing: 'South',
    status: 'Clear Title',
    desc: 'DTCP approved residential plot in a fast-developing area. Good road connectivity, clear documentation, and excellent investment potential. Ideal for constructing your dream home.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80',
    badge: 'DTCP Approved',
    badgeType: 'green'
  },
  {
    id: 4,
    title: 'Commercial Shop Space',
    type: 'Commercial',
    price: '₹45 Lakhs',
    location: 'Main Road, Nagercoil',
    area: '750 sq.ft',
    bhk: '—',
    floor: 'Ground Floor',
    facing: 'West',
    status: 'Available',
    desc: 'Prime commercial space on main road with heavy footfall. Ideal for retail, medical, or office use. Excellent visibility, ample parking, and high ROI potential.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80',
    badge: 'High ROI',
    badgeType: 'gold'
  },
  {
    id: 5,
    title: '2 BHK Modern Flat',
    type: 'Apartment',
    price: '₹38 Lakhs',
    location: 'Kanyakumari Road',
    area: '980 sq.ft',
    bhk: '2 BHK',
    floor: '2nd Floor',
    facing: 'North-East',
    status: 'Ready to Move',
    desc: 'Compact and modern 2 BHK flat with quality construction. Close to transport, market, and all daily conveniences. Perfect for young families and first-time buyers.',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&q=80',
    badge: 'Best Value',
    badgeType: 'navy'
  },
  {
    id: 6,
    title: 'Waterfront Property',
    type: 'Villa',
    price: '₹2.5 Crore',
    location: 'Kanyakumari Coastal Road',
    area: '5,200 sq.ft',
    bhk: '5 BHK',
    floor: 'Ground + 2',
    facing: 'Sea Facing',
    status: 'Limited',
    desc: 'Rare waterfront property with stunning ocean views. Expansive layout, private terrace, and premium finishes. Once-in-a-lifetime investment opportunity for discerning buyers.',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=900&q=80',
    badge: 'Rare Find',
    badgeType: 'gold'
  },
  {
    id: 7,
    title: 'Farm Land Plot',
    type: 'Plot',
    price: '₹18 Lakhs',
    location: 'Agastheeswaram',
    area: '10,000 sq.ft',
    bhk: '—',
    floor: '—',
    facing: 'East',
    status: 'Available',
    desc: 'Agricultural land with patta documents. Water source available, surrounded by coconut plantation. Good investment for agriculture or eco-resort development.',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900&q=80',
    badge: 'Investment',
    badgeType: 'navy'
  },
  {
    id: 8,
    title: 'Office Space Complex',
    type: 'Commercial',
    price: '₹85 Lakhs',
    location: 'Bypass Road, Nagercoil',
    area: '2,100 sq.ft',
    bhk: '—',
    floor: '1st Floor',
    facing: 'North',
    status: 'Available',
    desc: 'Modern office complex with open plan layout, conference room, and dedicated parking. High-speed internet ready, 24/7 power backup. Ideal for IT, finance, or co-working.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=80',
    badge: 'New Listing',
    badgeType: 'green'
  },
  {
    id: 9,
    title: '4 BHK Premium Apartment',
    type: 'Apartment',
    price: '₹95 Lakhs',
    location: 'Civil Lines, Nagercoil',
    area: '2,100 sq.ft',
    bhk: '4 BHK',
    floor: '7th Floor',
    facing: 'South-West',
    status: 'Under Construction',
    desc: 'Under-construction luxury apartment in a prestigious location. High floor with panoramic city views. RERA registered, bank-approved, and set for completion within 12 months.',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=80',
    badge: 'Pre-Launch',
    badgeType: 'gold'
  },
  {
    id: 10,
    title: 'Duplex Villa',
    type: 'Villa',
    price: '₹78 Lakhs',
    location: 'Thuckalay Road',
    area: '1,900 sq.ft',
    bhk: '3 BHK Duplex',
    floor: 'G + 1',
    facing: 'East',
    status: 'Ready to Move',
    desc: 'Elegant duplex villa with separate living areas on each floor. Private terrace, open car park, and well-maintained community. Gated society with club and play area.',
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=900&q=80',
    badge: 'Popular',
    badgeType: 'navy'
  },
  {
    id: 11,
    title: 'Residential Corner Plot',
    type: 'Plot',
    price: '₹32 Lakhs',
    location: 'Kottar, Nagercoil',
    area: '2,000 sq.ft',
    bhk: '—',
    floor: '—',
    facing: 'North-East Corner',
    status: 'Clear Title',
    desc: 'Prime corner plot in well-established locality. Two-road facing, DTCP approved, patta in hand. Excellent for constructing commercial-cum-residential building.',
    image: 'https://images.unsplash.com/photo-1504615755583-2916b52192a3?w=900&q=80',
    badge: 'Corner Plot',
    badgeType: 'gold'
  },
  {
    id: 12,
    title: 'Showroom Space',
    type: 'Commercial',
    price: '₹1.1 Crore',
    location: 'Central Market Area',
    area: '3,500 sq.ft',
    bhk: '—',
    floor: 'Ground + Mezzanine',
    facing: 'Main Road',
    status: 'Available',
    desc: 'Huge ground-floor showroom in the busiest commercial district. Double-height ceiling, glass façade, and ample street parking. Suitable for automobile showroom, appliance store, or supermarket.',
    image: 'https://images.unsplash.com/photo-1464082354059-27db6ce50048?w=900&q=80',
    badge: 'Prime Location',
    badgeType: 'gold'
  }
];

(function initPropertyModal() {
  const backdrop = document.getElementById('propertyModal');
  if (!backdrop) return;

  const modal = backdrop.querySelector('.modal');
  const closeBtn = backdrop.querySelector('.modal__close');

  function openModal(id) {
    const prop = propertyData.find(p => p.id === id);
    if (!prop) return;

    const whatsappMsg = encodeURIComponent(
      `Hi, I'm interested in "${prop.title}" in ${prop.location}. Price: ${prop.price}. Can you provide more details?`
    );
    const waLink = `https://wa.me/919047373373?text=${whatsappMsg}`;

    modal.querySelector('.modal__image img').src = prop.image;
    modal.querySelector('.modal__image img').alt = prop.title;
    modal.querySelector('.modal__price').textContent = prop.price;
    modal.querySelector('.modal__title').textContent = prop.title;
    modal.querySelector('.modal__location span').textContent = prop.location;
    modal.querySelector('[data-modal-area]').textContent = prop.area;
    modal.querySelector('[data-modal-type]').textContent = prop.type;
    modal.querySelector('[data-modal-bhk]').textContent = prop.bhk;
    modal.querySelector('[data-modal-floor]').textContent = prop.floor;
    modal.querySelector('[data-modal-facing]').textContent = prop.facing;
    modal.querySelector('[data-modal-status]').textContent = prop.status;
    modal.querySelector('.modal__desc').textContent = prop.desc;
    modal.querySelector('.modal__wa-link').href = waLink;

    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-open-modal'), 10);
      openModal(id);
    });
  });
})();

/* ---- WhatsApp link builder (for inline cards) ---- */
function buildWALink(propertyName, location, price) {
  const msg = encodeURIComponent(
    `Hi, I'm interested in "${propertyName}" in ${location}. Price: ${price}. Can you provide more details?`
  );
  return `https://wa.me/919047373373?text=${msg}`;
}

/* ---- Contact form ---- */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const inputs = form.querySelectorAll('.form-input, .form-textarea, .form-select');

  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
  });

  function validateField(field) {
    const errorEl = field.parentElement.querySelector('.form-error');
    let isValid = true;

    if (field.hasAttribute('required') && !field.value.trim()) {
      isValid = false;
      if (errorEl) { errorEl.textContent = 'This field is required.'; errorEl.classList.add('visible'); }
    } else if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
      isValid = false;
      if (errorEl) { errorEl.textContent = 'Enter a valid email address.'; errorEl.classList.add('visible'); }
    } else if (field.type === 'tel' && field.value && !/^\+?[\d\s\-()]{8,15}$/.test(field.value)) {
      isValid = false;
      if (errorEl) { errorEl.textContent = 'Enter a valid phone number.'; errorEl.classList.add('visible'); }
    } else {
      if (errorEl) errorEl.classList.remove('visible');
    }

    field.classList.toggle('error', !isValid);
    return isValid;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    let allValid = true;
    inputs.forEach(input => { if (!validateField(input)) allValid = false; });
    if (!allValid) return;

    const name = form.querySelector('[name="name"]').value;
    const phone = form.querySelector('[name="phone"]').value;
    const property = form.querySelector('[name="property"]').value;
    const message = form.querySelector('[name="message"]').value;

    const msg = encodeURIComponent(
      `Hi, I'm ${name}. ${message || `I'm interested in properties at Sell Widely.`} Property interest: ${property}. My contact: ${phone}`
    );
    window.open(`https://wa.me/919047373373?text=${msg}`, '_blank');
  });
})();

/* ---- Lazy load images ---- */
(function initLazyLoad() {
  const images = document.querySelectorAll('img[data-src]');
  if (!images.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });

  images.forEach(img => observer.observe(img));
})();
