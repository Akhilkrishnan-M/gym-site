// ========================================
// IRONCORE FITNESS - JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initPreloader();
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initCounterAnimation();
    initPricingToggle();
    initTestimonialsSlider();
    initBookingForm();
    initBackToTop();
    initParticles();
    initScrollAnimations();
    setMinDate();
});

// Preloader
function initPreloader() {
    const preloader = document.getElementById('preloader');

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 500);
    });
}

// Navbar scroll effect
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active link based on scroll position
        let current = '';
        const sections = document.querySelectorAll('section[id]');

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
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
}

// Mobile menu
function initMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Smooth scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Counter animation
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                animateCounters();
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// Pricing toggle
function initPricingToggle() {
    const toggle = document.getElementById('pricingToggle');
    const amounts = document.querySelectorAll('.amount');
    const periodTexts = document.querySelectorAll('.period-text');
    const labels = document.querySelectorAll('.toggle-label');

    toggle.addEventListener('change', () => {
        const isYearly = toggle.checked;

        amounts.forEach(amount => {
            const monthly = amount.getAttribute('data-monthly');
            const yearly = amount.getAttribute('data-yearly');
            amount.textContent = isYearly ? yearly : monthly;
        });

        periodTexts.forEach(text => {
            text.textContent = isYearly ? 'year' : 'month';
        });

        labels.forEach(label => {
            const period = label.getAttribute('data-period');
            label.classList.toggle('active',
                (isYearly && period === 'yearly') || (!isYearly && period === 'monthly')
            );
        });
    });

    // Set initial state
    labels[0].classList.add('active');
}

// Testimonials slider
function initTestimonialsSlider() {
    const track = document.querySelector('.testimonials-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('sliderDots');

    if (!track || cards.length === 0) return;

    let currentIndex = 0;
    let cardsToShow = window.innerWidth > 991 ? 2 : 1;
    const maxIndex = Math.ceil(cards.length / cardsToShow) - 1;

    // Create dots
    for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.querySelectorAll('.dot');

    function updateSlider() {
        const cardWidth = cards[0].offsetWidth + 30; // including gap
        track.style.transform = `translateX(-${currentIndex * cardWidth * cardsToShow}px)`;

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        updateSlider();
    }

    prevBtn.addEventListener('click', () => {
        currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
        updateSlider();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
        updateSlider();
    });

    // Auto-slide
    let autoSlide = setInterval(() => {
        currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
        updateSlider();
    }, 5000);

    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoSlide));
    track.addEventListener('mouseleave', () => {
        autoSlide = setInterval(() => {
            currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
            updateSlider();
        }, 5000);
    });

    // Handle resize
    window.addEventListener('resize', () => {
        cardsToShow = window.innerWidth > 991 ? 2 : 1;
        updateSlider();
    });
}

// Booking form
function initBookingForm() {
    const form = document.getElementById('bookingForm');
    const submitBtn = document.getElementById('submitBtn');
    const modal = document.getElementById('successModal');
    const closeModal = document.getElementById('closeModal');
    const modalDetails = document.getElementById('modalDetails');
    const whatsappLink = document.getElementById('whatsappLink');

    // WhatsApp number with country code (91 for India)
    const WHATSAPP_NUMBER = '918056562710';

    // Gym email - REPLACE WITH YOUR ACTUAL EMAIL
    const GYM_EMAIL = 'akhilkrishnan882@gmail.com';

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Check honeypot (spam protection)
        if (document.getElementById('website').value) {
            return; // Bot detected
        }

        // Validate form
        if (!validateForm()) {
            return;
        }

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            email: document.getElementById('email').value.trim(),
            service: document.getElementById('service').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            message: document.getElementById('message').value.trim()
        };

        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Format date for display
        const displayDate = new Date(formData.date).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Create WhatsApp message
        const whatsappMessage = `*New Gym Booking 💪*
        
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email}
*Service:* ${formData.service}
*Date:* ${displayDate}
*Time:* ${formData.time}
${formData.message ? `*Message:* ${formData.message}` : ''}`;

        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

        // Update modal with booking details
        modalDetails.innerHTML = `
            <p><strong>Name:</strong> <span>${formData.name}</span></p>
            <p><strong>Phone:</strong> <span>${formData.phone}</span></p>
            <p><strong>Email:</strong> <span>${formData.email}</span></p>
            <p><strong>Service:</strong> <span>${formData.service}</span></p>
            <p><strong>Date & Time:</strong> <span>${displayDate}, ${formData.time}</span></p>
        `;

        // Update WhatsApp link
        whatsappLink.href = whatsappURL;

        // Reset form and button
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        form.reset();

        // Show success modal
        modal.classList.add('active');

        // Auto-open WhatsApp in new tab
        window.open(whatsappURL, '_blank');

        // Send email notification (requires backend/serverless function)
        sendEmailNotification(formData, GYM_EMAIL);
    });

    // Close modal
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Form validation
    function validateForm() {
        let isValid = true;

        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

        // Name validation
        const name = document.getElementById('name');
        if (!name.value.trim() || name.value.trim().length < 2) {
            document.getElementById('nameError').textContent = 'Please enter a valid name (min 2 characters)';
            isValid = false;
        }

        // Phone validation
        const phone = document.getElementById('phone');
        const phoneRegex = /[\d\s\+\-\(\)]{10,}/;
        if (!phoneRegex.test(phone.value)) {
            document.getElementById('phoneError').textContent = 'Please enter a valid phone number';
            isValid = false;
        }

        // Email validation
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email address';
            isValid = false;
        }

        // Service validation
        const service = document.getElementById('service');
        if (!service.value) {
            document.getElementById('serviceError').textContent = 'Please select a training type';
            isValid = false;
        }

        // Date validation
        const date = document.getElementById('date');
        if (!date.value) {
            document.getElementById('dateError').textContent = 'Please select a date';
            isValid = false;
        }

        // Time validation
        const time = document.getElementById('time');
        if (!time.value) {
            document.getElementById('timeError').textContent = 'Please select a time slot';
            isValid = false;
        }

        // Consent validation
        const consent = document.getElementById('consent');
        if (!consent.checked) {
            document.getElementById('consentError').textContent = 'You must agree to the terms';
            isValid = false;
        }

        return isValid;
    }

    // Real-time validation
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', validateForm);
        input.addEventListener('input', () => {
            const errorId = input.id + 'Error';
            const errorEl = document.getElementById(errorId);
            if (errorEl) errorEl.textContent = '';
        });
    });
}

// Email notification (placeholder - requires backend)
function sendEmailNotification(formData, gymEmail) {
    // This function would typically make an API call to a backend service
    // For production, implement using:
    // 1. EmailJS (client-side)
    // 2. Formspree (form submission service)
    // 3. Custom serverless function (AWS Lambda, Netlify Functions, etc.)

    console.log('Email notification would be sent to:', gymEmail);
    console.log('Booking data:', formData);

    // Example using EmailJS (uncomment and configure):
    /*
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        to_email: gymEmail,
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        service: formData.service,
        date: formData.date,
        time: formData.time,
        message: formData.message
    });
    */

    // Example using Formspree (uncomment and configure):
    /*
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    });
    */
}

// Set minimum date to today
function setMinDate() {
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

// Back to top button
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Particles effect for hero
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(230, 57, 70, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        container.appendChild(particle);
    }

    // Add floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 0.5; }
            25% { transform: translateY(-30px) translateX(10px); opacity: 1; }
            50% { transform: translateY(-20px) translateX(-10px); opacity: 0.7; }
            75% { transform: translateY(-40px) translateX(5px); opacity: 0.9; }
        }
    `;
    document.head.appendChild(style);
}

// Scroll animations
function initScrollAnimations() {
    const elements = document.querySelectorAll('.service-card, .trainer-card, .pricing-card, .schedule-card, .feature-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// WhatsApp direct booking function (can be called from anywhere)
function sendWhatsAppBooking(name, phone, email, service, dateTime) {
    const WHATSAPP_NUMBER = '918056562710';

    const message = `*New Gym Booking 💪*

*Name:* ${name}
*Phone:* ${phone}
*Email:* ${email}
*Service:* ${service}
*Date & Time:* ${dateTime}`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Export for potential use in other scripts
window.sendWhatsAppBooking = sendWhatsAppBooking;
