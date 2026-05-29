// ===== NAVBAR SCROLL =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.15 });
revealElements.forEach(el => revealObserver.observe(el));

// ===== MENU TABS =====
const menuData = {
  coffee: [
    { emoji: '☕', name: 'Classic Espresso', desc: 'Rich and bold double-shot espresso', price: '₹99' },
    { emoji: '🥛', name: 'Caramel Latte', desc: 'Smooth latte with caramel drizzle', price: '₹179' },
    { emoji: '🧊', name: 'Iced Mocha', desc: 'Chocolate meets coffee over ice', price: '₹199' },
    { emoji: '🍵', name: 'Matcha Latte', desc: 'Premium Japanese matcha with milk', price: '₹189' },
    { emoji: '☕', name: 'Cappuccino', desc: 'Perfectly frothed classic cappuccino', price: '₹149' },
    { emoji: '🍫', name: 'Hot Chocolate', desc: 'Rich Belgian chocolate delight', price: '₹159' },
  ],
  food: [
    { emoji: '🥪', name: 'Club Sandwich', desc: 'Triple-layer grilled chicken sandwich', price: '₹249' },
    { emoji: '🍕', name: 'Margherita Pizza', desc: 'Classic pizza with fresh mozzarella', price: '₹299' },
    { emoji: '🥗', name: 'Caesar Salad', desc: 'Crispy romaine with parmesan', price: '₹199' },
    { emoji: '🌮', name: 'Paneer Wrap', desc: 'Spiced paneer in a soft tortilla', price: '₹219' },
    { emoji: '🍝', name: 'Pesto Pasta', desc: 'Al dente pasta in basil pesto', price: '₹279' },
    { emoji: '🍔', name: 'Veggie Burger', desc: 'Crispy patty with special sauce', price: '₹229' },
  ],
  desserts: [
    { emoji: '🍰', name: 'Tiramisu', desc: 'Italian coffee-flavored dessert', price: '₹249' },
    { emoji: '🧁', name: 'Red Velvet Cupcake', desc: 'Cream cheese frosted cupcake', price: '₹149' },
    { emoji: '🍪', name: 'Cookie Platter', desc: 'Assorted fresh-baked cookies', price: '₹179' },
    { emoji: '🍩', name: 'Chocolate Donut', desc: 'Glazed with Belgian chocolate', price: '₹129' },
    { emoji: '🥧', name: 'Apple Pie', desc: 'Warm cinnamon apple pie slice', price: '₹199' },
    { emoji: '🍨', name: 'Affogato', desc: 'Gelato drowned in hot espresso', price: '₹219' },
  ],
  beverages: [
    { emoji: '🍋', name: 'Fresh Lemonade', desc: 'Mint-infused fresh lemonade', price: '₹99' },
    { emoji: '🥤', name: 'Mango Smoothie', desc: 'Alphonso mango thick smoothie', price: '₹179' },
    { emoji: '🫐', name: 'Berry Blast', desc: 'Mixed berry smoothie bowl', price: '₹199' },
    { emoji: '🍵', name: 'Masala Chai', desc: 'Traditional spiced Indian tea', price: '₹79' },
    { emoji: '🧃', name: 'Fresh Orange Juice', desc: 'Cold-pressed fresh OJ', price: '₹129' },
    { emoji: '🥥', name: 'Coconut Water', desc: 'Fresh tender coconut water', price: '₹89' },
  ]
};

const menuGrid = document.getElementById('menuGrid');
const menuTabs = document.querySelectorAll('.menu-tab');

function renderMenu(category) {
  const items = menuData[category];
  menuGrid.innerHTML = items.map((item, i) => `
    <div class="menu-card" style="animation: fadeInUp 0.5s ease ${i * 0.08}s both">
      <div class="emoji">${item.emoji}</div>
      <div class="menu-card-info">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <span class="price">${item.price}</span>
      </div>
    </div>
  `).join('');
}

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    menuTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.category);
  });
});

renderMenu('coffee');

// ===== TESTIMONIAL SLIDER =====
const track = document.querySelector('.testimonial-track');
const dots = document.querySelectorAll('.slider-dot');
let currentSlide = 0;
const totalSlides = dots.length;

function goToSlide(index) {
  currentSlide = index;
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === index));
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => goToSlide(i));
});

setInterval(() => {
  goToSlide((currentSlide + 1) % totalSlides);
}, 5000);

// ===== SMOOTH COUNTER ANIMATION =====
function animateCounter(el, target) {
  let count = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      count = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(count) + (el.dataset.suffix || '');
  }, 25);
}

const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target, parseInt(entry.target.dataset.count));
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ===== FORM HANDLING =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit');
  btn.textContent = '✓ Message Sent!';
  btn.style.background = '#7A9E7E';
  setTimeout(() => {
    btn.textContent = 'Send Message';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
});

// ===== PARALLAX EFFECT ON HERO IMAGE =====
const heroImg = document.querySelector('.hero-image img');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < 800) {
      heroImg.style.transform = `translateY(${scrolled * 0.08}px)`;
    }
  });
}
