/* ===== JavaScript for Portfolio ===== */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    /* ===== Custom Cursor ===== */
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');
    
    // Only enable cursor on desktop
    if (cursor && window.innerWidth > 768) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        // Smooth cursor follow
        function animateCursor() {
            const dx = mouseX - cursorX;
            const dy = mouseY - cursorY;
            
            cursorX += dx * 0.15;
            cursorY += dy * 0.15;
            
            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';
            cursorDot.style.left = cursorX + 'px';
            cursorDot.style.top = cursorY + 'px';
            
            requestAnimationFrame(animateCursor);
        }
        
        animateCursor();
        
        // Hover effect on interactive elements
        const hoverElements = document.querySelectorAll('a, button, input, textarea, select, .nav-link, .btn, .social-link, .carousel-btn, .dot, .accordion-header');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
            });
        });
        
        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
            cursorDot.style.opacity = '0';
        });
        
        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
            cursorDot.style.opacity = '1';
        });
    }
    
    
    /* ===== Loading Screen ===== */
    const loadingScreen = document.getElementById('loading-screen');
    
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1500);
    
    
    /* ===== Navigation Toggle ===== */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate toggle bars
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    
    /* ===== Close menu when clicking outside ===== */
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    
    /* ===== Smooth Scrolling for Navigation Links ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu
                navMenu.classList.remove('active');
            }
        });
    });
    
    
    /* ===== Active Navigation Link on Scroll ===== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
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
    
    
/* ===== Theme Toggle (Dark/Light Mode) ===== */
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check saved theme - default to dark futuristic theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }
    
    
    /* ===== Language Switcher ===== */
    const langSwitch = document.getElementById('lang-switch');
    
const translations = {
        en: {
            home: 'Home',
            about: 'About',
            projects: 'Projects',
            skills: 'Skills',
            contact: 'Contact',
            greeting: "Hello, I'm",
            role: 'A passionate student exploring technology and creativity',
            viewWork: 'View My Work',
            contactMe: 'Contact Me',
            aboutDesc: "I'm a student passionate about technology and creative problem-solving. I love learning new things and building projects that make a difference.",
            education: 'Education',
            educationText: 'Currently studying to expand my knowledge in programming and design.',
            interests: 'Interests',
            interestsText: 'Web development, UI/UX design, and learning new technologies.',
            goals: 'Goals',
            goalsText: 'To become a skilled developer and contribute to meaningful projects.',
            project1Desc: 'A web application built with modern technologies.',
            project2Desc: 'A responsive mobile application design.',
            project3Desc: 'A data management system for organizing information.',
            yourName: 'Your Name',
            yourEmail: 'Your Email',
            yourMessage: 'Your Message',
            sendMessage: 'Send Message',
            rights: 'All rights reserved.',
            // Skill categories
            technicalSkills: 'Technical Skills',
            schoolSkills: 'School Skills',
            // Technical skills
            html5: 'HTML5',
            css3: 'CSS3',
            javascript: 'JavaScript',
            python: 'Python',
            sql: 'SQL',
            design: 'Design',
            // School skills
            mathematics: 'Mathematics',
            science: 'Science',
            english: 'English',
            teamwork: 'Teamwork',
            problemSolving: 'Problem Solving',
            timeManagement: 'Time Management',
            // Projects
            projectOne: 'Project One',
            projectTwo: 'Project Two',
            projectThree: 'Project Three',
            // Form labels
            getInTouch: 'Get In Touch'
        },
        id: {
            home: 'Beranda',
            about: 'Tentang',
            projects: 'Proyek',
            skills: 'Keterampilan',
            contact: 'Kontak',
            greeting: 'Halo, Saya',
            role: 'Siswa yang bersemangat mengeksplorasi teknologi dan kreativitas',
            viewWork: 'Lihat Karya',
            contactMe: 'Hubungi Saya',
            aboutDesc: 'Saya adalah siswa yang passionate tentang teknologi dan memecahkan masalah secara kreatif. Saya suka belajar hal baru dan membangun proyek yang membuat perbedaan.',
            education: 'Pendidikan',
            educationText: 'Saat ini belajar untuk memperluas pengetahuan dalam pemrograman dan desain.',
            interests: 'Minat',
            interestsText: 'Pengembangan web, desain UI/UX, dan belajar teknologi baru.',
            goals: 'Tujuan',
            goalsText: 'Menjadi pengembang yang terampil dan berkontribusi pada proyek yang bermakna.',
            project1Desc: 'Aplikasi web yang dibangun dengan teknologi modern.',
            project2Desc: 'Desain aplikasi mobile yang responsif.',
            project3Desc: 'Sistem manajemen data untuk mengelola informasi.',
            yourName: 'Nama Anda',
            yourEmail: 'Email Anda',
            yourMessage: 'Pesan Anda',
            sendMessage: 'Kirim Pesan',
            rights: 'Semua hak dilindungi.',
            // Skill categories
            technicalSkills: 'Keterampilan Teknis',
            schoolSkills: 'Keterampilan Sekolah',
            // Technical skills
            html5: 'HTML5',
            css3: 'CSS3',
            javascript: 'JavaScript',
            python: 'Python',
            sql: 'SQL',
            design: 'Desain',
            // School skills
            mathematics: 'Matematika',
            science: 'IPA',
            english: 'Bahasa Inggris',
            teamwork: 'Kerja Tim',
            problemSolving: 'Pemecahan Masalah',
            timeManagement: 'Manajemen Waktu',
            // Projects
            projectOne: 'Proyek Satu',
            projectTwo: 'Proyek Dua',
            projectThree: 'Proyek Tiga',
            // Form labels
            getInTouch: 'Hubungi Saya'
        }
    };
    
    langSwitch.addEventListener('change', (e) => {
        const lang = e.target.value;
        localStorage.setItem('language', lang);
        updateContent(lang);
    });
    
    // Check saved language
    const savedLang = localStorage.getItem('language') || 'en';
    langSwitch.value = savedLang;
    updateContent(savedLang);
    
    function updateContent(lang) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
    }
    
    
    /* ===== Accordion ===== */
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all accordion items
            document.querySelectorAll('.accordion-item').forEach(accItem => {
                accItem.classList.remove('active');
            });
            
            // Open clicked item if it was closed
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
    
    
    /* ===== Carousel ===== */
    const carouselTrack = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    
    let currentSlide = 0;
    
    function updateCarousel() {
        // Update slides
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
        
        // Move track
        if (carouselTrack) {
            carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
            updateCarousel();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;
            updateCarousel();
        });
    }
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateCarousel();
        });
    });
    
    // Auto-advance carousel
    setInterval(() => {
        currentSlide = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;
        updateCarousel();
    }, 5000);
    
    
    /* ===== Contact Form ===== */
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (name && email && message) {
                alert(`Thank you, ${name}! Your message has been sent.`);
                contactForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
    
    
    /* ===== Scroll Reveal Animation ===== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for reveal animation
    document.querySelectorAll('.skill-card, .project-card, .accordion-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
    
    
    /* ===== Navbar Background on Scroll ===== */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = getComputedStyle(document.documentElement).getPropertyValue('--bg-color');
            navbar.style.boxShadow = getComputedStyle(document.documentElement).getPropertyValue('--shadow');
        } else {
            navbar.style.background = 'transparent';
            navbar.style.boxShadow = 'none';
        }
    });
    
    
    /* ===== Stagger Animation for Skills ===== */
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
});

/* ===== Smooth Reveal on Load ===== */
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

/* ===== Prevent scroll on load (optional) ===== */
document.body.style.overflow = 'hidden';

setTimeout(() => {
    document.body.style.overflow = 'auto';
}, 1500);
