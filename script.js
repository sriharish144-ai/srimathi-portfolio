/* ==========================================================================
   S.SRIMATHI Portfolio - Main Interactive Logic (JavaScript)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initTypewriter();
    initNavbarScroll();
    initMobileMenu();
    initSkillFilters();
    initScrollAnimations();
    initStatCounters();
    setCurrentYear();
});

/* --- Theme Toggle (Dark/Light Mode) --- */
function initThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElem = document.documentElement;

    // Check saved theme or default to dark
    const savedTheme = localStorage.getItem('srimathi_theme') || 'dark';
    htmlElem.setAttribute('data-theme', savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElem.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            htmlElem.setAttribute('data-theme', newTheme);
            localStorage.setItem('srimathi_theme', newTheme);
            showToast(`Switched to ${newTheme.toUpperCase()} theme mode`);
        });
    }
}

/* --- Hero Section Typewriter Effect --- */
function initTypewriter() {
    const taglineElem = document.querySelector('.typing-text');
    if (!taglineElem) return;

    const phrases = [
        "Aspiring Software Developer",
        "Computer Science Engineering Student",
        "Web Developer & Tech Enthusiast",
        "Problem Solver | CGPA 8.0"
    ];

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIdx];

        if (isDeleting) {
            taglineElem.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
            typeSpeed = 40;
        } else {
            taglineElem.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
            typeSpeed = 90;
        }

        if (!isDeleting && charIdx === currentPhrase.length) {
            typeSpeed = 2200; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            typeSpeed = 400; // Pause before new phrase
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

/* --- Navbar Scroll Effects & Active Link Highlighter --- */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Highlight active link
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* --- Mobile Menu Drawer --- */
function initMobileMenu() {
    const mobileBtn = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close menu on link click
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileBtn.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }
}

/* --- Skills Category Filter --- */
function initSkillFilters() {
    const filterBtns = document.querySelectorAll('.skills-filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* --- Scroll Reveal Animations --- */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.glass-card, .timeline-item, .cert-card').forEach(elem => {
        elem.style.opacity = '0';
        elem.style.transform = 'translateY(25px)';
        elem.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        revealObserver.observe(elem);
    });
}

// Add CSS reveal class logic dynamically
document.addEventListener('scroll', () => {
    document.querySelectorAll('.revealed').forEach(elem => {
        elem.style.opacity = '1';
        elem.style.transform = 'translateY(0)';
    });
});

/* --- Animated Stat Counters --- */
function initStatCounters() {
    const statElements = document.querySelectorAll('.stat-number');
    let counted = false;

    window.addEventListener('scroll', () => {
        const aboutSec = document.getElementById('about');
        if (!aboutSec || counted) return;

        const secPos = aboutSec.getBoundingClientRect();
        if (secPos.top < window.innerHeight && secPos.bottom >= 0) {
            counted = true;
            statElements.forEach(counter => {
                const target = parseFloat(counter.getAttribute('data-target'));
                const isDecimal = target % 1 !== 0;
                let count = 0;
                const speed = 40;

                const updateCount = () => {
                    const step = target / speed;
                    count += step;

                    if (count < target) {
                        counter.innerText = isDecimal ? count.toFixed(1) : Math.ceil(count) + '+';
                        setTimeout(updateCount, 30);
                    } else {
                        counter.innerText = isDecimal ? target.toFixed(1) : target + (counter.getAttribute('data-target') === '10' ? '+' : '');
                    }
                };
                updateCount();
            });
        }
    });
}

/* --- Project Modal Dialog --- */
const projectData = {
    dashboard: {
        title: "Student Performance Dashboard",
        category: "Academic Analytics Application",
        image: "assets/images/dashboard_preview.jpg",
        tags: ["HTML5", "CSS3", "JavaScript", "SQL/MySQL"],
        overview: "The Student Performance Dashboard is a comprehensive web solution created to address the need for centralized academic progress tracking. It enables students and faculty to record, analyze, and visualize grades, GPA trends, and subject scores.",
        keyFeatures: [
            "Real-time GPA calculator algorithm compliant with university grading scales.",
            "Dynamic graphical reports displaying semester-wise grade progression.",
            "Subject breakdown breakdown with attendance and internal marks tracking.",
            "Exportable academic summary reports in clean visual formats."
        ],
        techDetails: "Built using semantic HTML5, glassmorphism CSS components, modular ES6 JavaScript for calculation logic, and MySQL schema design for database storage."
    },
    ecommerce: {
        title: "E-Commerce Admin Dashboard",
        category: "Web Management System",
        image: "assets/images/ecommerce_preview.jpg",
        tags: ["HTML5", "Glassmorphism CSS", "JavaScript", "Git"],
        overview: "The E-Commerce Admin Dashboard is a feature-rich front-end application designed for store administrators to monitor inventory levels, process customer orders, view revenue metrics, and manage catalog data efficiently.",
        keyFeatures: [
            "Interactive analytics widgets showing daily sales, active users, and revenue trends.",
            "Comprehensive product inventory table with live search and category filtering.",
            "Order status pipeline monitor (Pending, Processing, Shipped, Delivered).",
            "Sleek dark-mode aesthetic with glassmorphism UI cards for maximum visual clarity."
        ],
        techDetails: "Leverages modern CSS Grid and Flexbox layouts, custom variables, JavaScript data tables, and structured version control with Git."
    }
};

function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    const modalContent = document.getElementById('modal-project-content');
    modalContent.innerHTML = `
        <div class="project-modal-header">
            <span class="project-badge">${data.category}</span>
            <h2 style="font-size: 1.8rem; margin: 10px 0;">${data.title}</h2>
            <div class="project-tech-tags" style="margin-bottom: 20px;">
                ${data.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
        </div>
        <img src="${data.image}" alt="${data.title}" style="width:100%; border-radius: 12px; margin-bottom: 20px; border: 1px solid var(--border-glass);">
        <h4 style="font-size: 1.1rem; color: var(--accent-red); margin-bottom: 8px;">Project Overview</h4>
        <p style="color: var(--text-secondary); margin-bottom: 20px; line-height: 1.6;">${data.overview}</p>
        <h4 style="font-size: 1.1rem; color: var(--accent-red); margin-bottom: 8px;">Key Features</h4>
        <ul style="color: var(--text-primary); margin-left: 20px; margin-bottom: 20px; line-height: 1.8;">
            ${data.keyFeatures.map(f => `<li>${f}</li>`).join('')}
        </ul>
        <h4 style="font-size: 1.1rem; color: var(--accent-red); margin-bottom: 8px;">Technical Implementation</h4>
        <p style="color: var(--text-secondary); margin-bottom: 24px; line-height: 1.6;">${data.techDetails}</p>
        <div style="display: flex; gap: 12px;">
            <button class="btn btn-primary btn-sm" onclick="showToast('Demo link clicked - Sample Project Preview')">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo Preview
            </button>
            <button class="btn btn-outline btn-sm" onclick="closeProjectModal()">Close</button>
        </div>
    `;

    document.getElementById('project-modal').classList.add('active');
}

function closeProjectModal() {
    document.getElementById('project-modal').classList.remove('active');
}

/* --- Resume Modal Logic & Downloading --- */
function openResumeModal() {
    document.getElementById('resume-modal').classList.add('active');
}

function closeResumeModal() {
    document.getElementById('resume-modal').classList.remove('active');
}

function triggerResumeDownload() {
    const resumeText = `====================================================================
S.SRIMATHI - SOFTWARE DEVELOPER RESUME
Apollo Engineering College | B.E. Computer Science Engineering (CGPA: 8.0)
Email: srimathi.s@apollocolleges.ac.in | Location: Chennai, India
====================================================================

CAREER OBJECTIVE:
Motivated Computer Science Engineering student (CGPA 8.0) seeking an entry-level Software Developer / Web Developer role or internship. Eager to leverage technical skills in C, C++, Java, Python, HTML/CSS/JS, and MySQL to design, build, and optimize impactful web applications.

EDUCATION:
- B.E. Computer Science Engineering | Apollo Engineering College | CGPA: 8.0
- Higher Secondary Certificate (HSC) | State Board | Score: 80%
- Secondary School Leaving Certificate (SSLC) | State Board | Score: 90%

TECHNICAL SKILLS:
- Programming Languages: C, C++, Java, Python
- Web Technologies: HTML5, CSS3, JavaScript (ES6+), Responsive Web Design
- Databases & Tools: SQL / MySQL, Git & GitHub, VS Code, MS Office

PROJECTS:
1. Student Performance Dashboard (HTML, CSS, JS, MySQL)
   - Academic analytics app tracking GPAs, subject grades, and graphical reports.
2. E-Commerce Admin Dashboard (HTML5, CSS Glassmorphism, JS, SQL)
   - Retail management system tracking inventory, sales metrics, and orders.

CERTIFICATIONS:
- Tech Vedhu Web Development Certification
- IBM Web Development Certification
====================================================================`;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'S_SRIMATHI_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Downloaded S.SRIMATHI ATS Resume File!');
}

/* --- Contact Form Handler --- */
function handleFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('user-name').value;
    const email = document.getElementById('user-email').value;

    showToast(`Thank you, ${name}! Your message has been sent successfully.`);
    document.getElementById('contact-form').reset();
}

/* --- Toast Notification Utility --- */
function showToast(message) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

/* --- Back to Top --- */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function setCurrentYear() {
    const yearElem = document.getElementById('current-year');
    if (yearElem) {
        yearElem.textContent = new Date().getFullYear();
    }
}
