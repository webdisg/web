document.addEventListener('DOMContentLoaded', () => {
    
    // ==================== 1. Mobile Navigation Toggle ====================
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if(burger) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            burger.classList.toggle('toggle');
        });
    }

    // ==================== 2. Scroll Animation (Intersection Observer) ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // ==================== 3. Contact Form Validation ====================
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            
            if(name.length < 3) {
                formMessage.textContent = "⚠️ يرجى إدخال اسم صحيح.";
                formMessage.style.color = "#e74c3c";
                formMessage.style.padding = "15px";
                formMessage.style.borderRadius = "10px";
                formMessage.style.background = "#fdeaea";
                return;
            }

            if(!email.includes('@')) {
                formMessage.textContent = "⚠️ يرجى إدخال بريد إلكتروني صحيح.";
                formMessage.style.color = "#e74c3c";
                formMessage.style.padding = "15px";
                formMessage.style.borderRadius = "10px";
                formMessage.style.background = "#fdeaea";
                return;
            }

            formMessage.textContent = "✅ شكراً لك! تم استلام طلبك بنجاح.";
            formMessage.style.color = "#27ae60";
            formMessage.style.padding = "15px";
            formMessage.style.borderRadius = "10px";
            formMessage.style.background = "#e8f8f0";
            contactForm.reset();
        });
    }

    // 4. Active Navigation Link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.nav-links a').forEach(link => {
    // إزالة active من جميع الروابط أولاً
    link.classList.remove('active');
    
    // إضافة active للرابط الصحيح فقط
    if(link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});
    // ==================== 5. إمكانية الوصول: الوضع الداكن وحجم النص ====================
    const htmlElement = document.documentElement;
    const darkModeToggle = document.getElementById('darkModeToggle');
    const getPreferredTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) return savedTheme;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    const applyTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        if (darkModeToggle) {
            const icon = darkModeToggle.querySelector('.icon');
            if (icon) {
                icon.textContent = theme === 'dark' ? '☀️' : '🌙';
            }
        }
    };

    if (darkModeToggle) {
        applyTheme(getPreferredTheme());
        
        darkModeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });

    const textDecrease = document.getElementById('textDecrease');
    const textIncrease = document.getElementById('textIncrease');
    const textReset = document.getElementById('textReset');
    
    const textSizes = ['small', 'default', 'large', 'xlarge'];
    let currentSizeIndex = 1; 

    const savedSize = localStorage.getItem('textSize');
    if (savedSize) {
        const index = textSizes.indexOf(savedSize);
        if (index !== -1) {
            currentSizeIndex = index;
            if (savedSize !== 'default') {
                htmlElement.setAttribute('data-text-size', savedSize);
            }
        }
    }



}); 