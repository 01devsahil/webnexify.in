const PAGES = [
    'home', 'about', 'services', 'pricing', 'testimonials',
    'blog', 'faq', 'careers', 'contact', 'quote'
];

// --- APPS SCRIPT URL ---
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzC1xAWCYWUMMwqjbGtcnSKg3sI950Kec2-Aw0O471jjU7BvPH34PRLUCde8XUIm7vx/exec";

// --- Data Definitions ---
const servicesData = [
    { id: 'web-dev', icon: 'CodeSquare', title: 'Web Design & Development', description: 'Custom coded business websites, portfolio websites, e-commerce stores, dashboards, etc. No WordPress, pure performance.', color: 'text-cyan-500' },
    { id: 'app-dev', icon: 'Smartphone', title: 'App Development', description: 'Building fast, cross-platform mobile and web applications (PWA/Hybrid) for native-like performance and reach.', color: 'text-blue-600' },
    { id: 'digital-marketing', icon: 'TrendingUp', title: 'Digital Marketing', description: 'Strategic growth services including technical SEO, Social Media Management, and optimized Online Ads (PPC).', color: 'text-green-500' },
    { id: 'hosting-maintenance', icon: 'Cloud', title: 'Hosting & Deployment + Maintenance', description: 'Seamless cloud deployment, rock-solid security, and lifetime basic support to keep your site fast and secure.', color: 'text-indigo-500' }
];

const testimonialsData = [
    { name: 'Priya S.', role: 'Startup Founder, Tech', feedback: 'WebNexify delivered a functional prototype in 4 days. The pure code approach meant zero bloat and incredible speed.', rating: 5 },
    { name: 'David M.', role: 'Local Business Owner, CA', feedback: 'Moving from WordPress was the best decision. Our site is now 5x faster and truly responsive.', rating: 5 },
    { name: 'Dr. Alok V.', role: 'Coaching Institute Head', feedback: 'The custom student dashboard they built revolutionized our enrollment process.', rating: 5 }
];

const faqData = [
    { q: 'How long does it take to build a custom website?', a: 'Basic 5-page sites can be delivered in 3-5 days.' },
    { q: 'Why don’t you use WordPress?', a: 'We focus on pure custom code to ensure maximum speed, security, and scalability.' }
];

// --- Core Functions ---

/**
 * Switches the main content view to the requested page ID.
 */
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show requested page
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
    }

    // Update navigation links active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('bg-cyan-600', 'text-slate-900', 'font-bold');
        link.classList.add('text-slate-300');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('bg-cyan-600', 'text-slate-900', 'font-bold');
            link.classList.remove('text-slate-300');
        }
    });

    // --- CLEAN URL LOGIC ---
    // Yahan URL mein hash (#) add karne ke bajaye hum current path hi rakhenge
    // Isse URL clean dikhega
    window.history.pushState({ page: pageId }, '', window.location.pathname);

    // Scroll to top
    window.scrollTo(0, 0);

    // Close mobile menu
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        toggleMobileMenu();
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const button = document.getElementById('mobile-menu-button');
    menu.classList.toggle('hidden');
    const icon = menu.classList.contains('hidden') ? 'menu' : 'x';
    button.innerHTML = `<i data-lucide="${icon}" class="w-6 h-6"></i>`;
    lucide.createIcons();
}

function renderServices(containerId, limit = servicesData.length) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const cardsHtml = servicesData.slice(0, limit).map(service => `
        <div class="service-card p-6 rounded-xl bg-slate-800/70 border border-slate-700 hover:bg-slate-700/80">
            <i data-lucide="${service.icon}" class="w-10 h-10 ${service.color} mb-4"></i>
            <h3 class="text-xl font-bold text-white mb-2">${service.title}</h3>
            <p class="text-slate-400 text-sm">${service.description}</p>
        </div>
    `).join('');
    container.innerHTML = `<h2 class="text-4xl font-extrabold text-center text-white mb-10">Our Core Digital Services</h2><div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">${cardsHtml}</div>`;
}

function renderTestimonials(containerId, limit = testimonialsData.length) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = testimonialsData.slice(0, limit).map(t => `
        <div class="p-6 bg-slate-800 rounded-xl shadow-lg border-t-4 border-blue-700">
            <p class="text-slate-300 italic mb-4">"${t.feedback}"</p>
            <div class="border-t border-slate-700 pt-4">
                <p class="font-bold text-white">${t.name}</p>
                <p class="text-sm text-cyan-400">${t.role}</p>
            </div>
        </div>
    `).join('');
}

function renderFAQ(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = faqData.map((item, index) => `
        <div class="border border-slate-700 rounded-lg overflow-hidden bg-slate-800">
            <button class="w-full text-left p-4 flex justify-between items-center font-bold text-white hover:bg-slate-700 transition" onclick="toggleAccordion('faq-${index}')">
                ${item.q} <i id="faq-icon-${index}" data-lucide="chevron-down" class="w-5 h-5 transition-transform duration-300"></i>
            </button>
            <div id="faq-${index}" class="px-4 pb-4 text-slate-400 hidden"><p class="pt-2">${item.a}</p></div>
        </div>
    `).join('');
}

function toggleAccordion(id) {
    const content = document.getElementById(id);
    const index = id.split('-')[1];
    const icon = document.getElementById(`faq-icon-${index}`);
    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        icon.classList.add('rotate-180');
    } else {
        content.classList.add('hidden');
        icon.classList.remove('rotate-180');
    }
}

function handleFormSubmission(formId, messageId) {
    const form = document.getElementById(formId);
    const message = document.getElementById(messageId);
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            form.reset();
            message.classList.remove('hidden');
            setTimeout(() => message.classList.add('hidden'), 5000);
        });
    }
}

function initApp() {
    lucide.createIcons();
    renderServices('home-services-overview', 4);
    renderTestimonials('home-testimonials-preview', 3);
    renderTestimonials('testimonials-full-grid');
    renderFAQ('faq-accordion');

    // Initial load pe hamesha 'home' dikhao aur URL clean rakho
    showPage('home');

    // Navigation Buttons setup
    document.getElementById('mobile-menu-button').addEventListener('click', toggleMobileMenu);
    handleFormSubmission('careers-form', 'career-message');
    handleFormSubmission('contact-form', 'contact-message-status');
}

window.onload = initApp;
