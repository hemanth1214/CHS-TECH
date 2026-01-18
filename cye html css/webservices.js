 document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Behavior
    const navbar = document.querySelector('#navbar');
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        navbar.classList.toggle('scrolled', currentScroll > 50);
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('#menu-toggle');
    const mobileMenu = document.querySelector('#mobile-menu');
    const mobileServicesToggle = document.querySelector('#mobile-services-toggle');
    const mobileServicesMenu = document.querySelector('#mobile-services-menu');
    
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileMenu.classList.toggle('active');
        gsap.fromTo(mobileMenu.querySelectorAll('a, button'), 
            { y: 20, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.2 }
        );
    });

    mobileServicesToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        mobileServicesMenu.classList.toggle('active');
        if (mobileServicesMenu.classList.contains('active')) {
            gsap.fromTo(mobileServicesMenu.querySelectorAll('a'), 
                { y: 20, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out', stagger: 0.1 }
            );
        }
    });

    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            mobileMenu.classList.remove('active');
        }
        if (!mobileServicesMenu.contains(e.target) && !mobileServicesToggle.contains(e.target)) {
            mobileServicesMenu.classList.remove('active');
        }
    });

    // Desktop Services Dropdown
    const servicesToggle = document.querySelector('#services-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    servicesToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('active');
        gsap.fromTo(dropdownMenu, 
            { scale: 0.9, opacity: 0 }, 
            { scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out' }
        );
    });

    document.addEventListener('click', (e) => {
        if (!dropdownMenu.contains(e.target) && !servicesToggle.contains(e.target)) {
            dropdownMenu.classList.remove('active');
        }
    });

    // Reset Service Content State
    function resetServiceContent(targetId) {
        const serviceIds = ['service-static', 'service-dynamic', 'service-ecommerce', 'service-app'];
        if (serviceIds.includes(targetId)) {
            const serviceItem = document.querySelector(`#${targetId}`);
            if (serviceItem) {
                const serviceContent = serviceItem.querySelector('.service-content');
                const learnMoreContent = serviceContent.querySelector('.learn-more-content');
                const cardContent = serviceContent.querySelector('.card-content');
                if (learnMoreContent.classList.contains('active')) {
                    learnMoreContent.classList.remove('active');
                    cardContent.classList.remove('hidden');
                    gsap.fromTo(cardContent, 
                        { opacity: 0, y: 10, rotateX: -10 }, 
                        { opacity: 1, y: 0, rotateX: 0, duration: 0.4, ease: 'power2.out' }
                    );
                }
            }
        }
    }

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('.nav-link, .service-link, .footer-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                e.stopPropagation();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    // Reset service content only if navigating to a service section
                    resetServiceContent(targetId);
                    // Calculate scroll position with navbar offset
                    const navbarHeight = navbar.offsetHeight || 80;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
                // Close menus
                mobileMenu.classList.remove('active');
                mobileServicesMenu.classList.remove('active');
                dropdownMenu.classList.remove('active');
            }
        });
    });

    // Navbar Link Animation
    gsap.utils.toArray('.nav-link').forEach((btn, index) => {
        gsap.from(btn, {
            y: 10,
            opacity: 0,
            duration: 0.4,
            ease: 'power3.out',
            delay: index * 0.1
        });
    });

    // Header Animations
    gsap.to('#home', {
        scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        backgroundPosition: 'center 60%',
        scale: 1.05,
        ease: 'none'
    });

    gsap.fromTo('.header-title', {
        y: 50,
        opacity: 0,
        scale: 0.95
    }, {
        scrollTrigger: {
            trigger: '#home',
            start: 'top 85%',
            end: 'bottom 50%',
            toggleActions: 'play none none reverse'
        },
        y: 0,
        opacity: 1,
        scale: 1,
        ease: 'power3.inOut',
        duration: 0.8
    });

    gsap.fromTo('.header-subtitle', {
        y: 30,
        opacity: 0,
        scale: 0.95
    }, {
        scrollTrigger: {
            trigger: '#home',
            start: 'top 85%',
            end: 'bottom 50%',
            toggleActions: 'play none none reverse'
        },
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'power3.inOut',
        delay: 0.2
    });

    const discoverMoreBtn = document.querySelector('.discover-more-btn');
    gsap.fromTo(discoverMoreBtn, {
        opacity: 0,
        y: 20,
        scale: 0.95
    }, {
        scrollTrigger: {
            trigger: '#home',
            start: 'top 85%',
            end: 'top 50%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.4
    });

    discoverMoreBtn.addEventListener('mouseenter', () => {
        gsap.to(discoverMoreBtn, {
            scale: 1.05,
            y: -2,
            boxShadow: '0 4px 24px rgba(250, 204, 21, 0.6)',
            backgroundColor: '#eab308',
            duration: 0.3,
            ease: 'power3.out'
        });
    });

    discoverMoreBtn.addEventListener('mouseleave', () => {
        gsap.to(discoverMoreBtn, {
            scale: 1,
            y: 0,
            boxShadow: '0 4px 15px rgba(250, 204, 21, 0.6)',
            backgroundColor: 'var(--yellow)',
            duration: 0.3,
            ease: 'power3.out'
        });
    });

    discoverMoreBtn.addEventListener('click', (e) => {
        e.preventDefault();
        gsap.to(discoverMoreBtn, {
            scale: 0.95,
            duration: 0.2,
            ease: 'power3.out',
            yoyo: true,
            repeat: 1
        });
        const targetElement = document.querySelector('#why-choose-us');
        if (targetElement) {
            const navbarHeight = navbar.offsetHeight || 80;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });

    // Particle Animation for Header
    function createHeaderParticles() {
        const header = document.querySelector('#home');
        const particleCount = window.innerWidth < 768 ? 10 : 15;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            header.appendChild(particle);
            const size = Math.random() * 4 + 2;
            gsap.set(particle, {
                width: size,
                height: size,
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: Math.random() * 0.3 + 0.2
            });
            gsap.to(particle, {
                x: `+=${Math.random() * 100 - 50}`,
                y: `+=${Math.random() * 100 - 50}`,
                opacity: 0,
                duration: Math.random() * 2 + 1,
                ease: 'none',
                repeat: -1,
                yoyo: true
            });
        }
    }
    createHeaderParticles();

    // Particle Animation for Premium Services
    function createServiceParticles() {
        const section = document.querySelector('#premium-webservices');
        const particleCount = window.innerWidth < 768 ? 5 : 10;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            section.appendChild(particle);
            const size = Math.random() * 3 + 1;
            gsap.set(particle, {
                width: size,
                height: size,
                x: Math.random() * window.innerWidth,
                y: Math.random() * section.offsetHeight,
                opacity: Math.random() * 0.2 + 0.1
            });
            gsap.to(particle, {
                x: `+=${Math.random() * 50 - 25}`,
                y: `+=${Math.random() * 50 - 25}`,
                opacity: 0,
                duration: Math.random() * 3 + 2,
                ease: 'none',
                repeat: -1,
                yoyo: true
            });
        }
    }
    createServiceParticles();

    // Learn More Functionality
    document.querySelectorAll('.learn-more-btn').forEach(button => {
        button.addEventListener('click', () => {
            const service = button.getAttribute('data-service');
            const serviceContent = button.closest('.service-content');
            const learnMoreContent = serviceContent.querySelector(`#learn-more-${service}`);
            const cardContent = serviceContent.querySelector('.card-content');
            cardContent.classList.add('hidden');
            learnMoreContent.classList.add('active');
            gsap.fromTo(learnMoreContent,
                { opacity: 0, y: 10, rotateX: -10 },
                { opacity: 1, y: 0, rotateX: 0, duration: 0.4, ease: 'power2.out' }
            );
        });
    });

    document.querySelectorAll('.close-btn').forEach(button => {
        button.addEventListener('click', () => {
            const service = button.getAttribute('data-service');
            const serviceContent = button.closest('.service-content');
            const learnMoreContent = serviceContent.querySelector(`#learn-more-${service}`);
            const cardContent = serviceContent.querySelector('.card-content');
            gsap.to(learnMoreContent, {
                opacity: 0,
                y: -10,
                duration: 0.3,
                ease: 'power3.out',
                onComplete: () => {
                    learnMoreContent.classList.remove('active');
                    cardContent.classList.remove('hidden');
                    gsap.fromTo(cardContent,
                        { opacity: 0, y: 10, rotateX: -10 },
                        { opacity: 1, y: 0, rotateX: 0, duration: 0.4, ease: 'power2.out' }
                    );
                }
            });
        });
    });

    // Why Choose Us Animations
    gsap.fromTo('.intro-text', {
        opacity: 0,
        y: 50
    }, {
        scrollTrigger: {
            trigger: '#why-choose-us',
            start: 'top 85%',
            end: 'top 50%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out'
    });

    gsap.utils.toArray('.timeline-item').forEach((item, index) => {
        gsap.fromTo(item, {
            opacity: 0,
            x: index % 2 === 0 ? -50 : 50,
            rotateY: index % 2 === 0 ? -15 : 15
        }, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                end: 'top 50%',
                toggleActions: 'play none none reverse',
                onEnter: () => item.classList.add('active'),
                onLeaveBack: () => item.classList.remove('active')
            },
            opacity: 1,
            x: 0,
VIPEReY: 0,
            duration: 0.6,
            ease: 'power3.out',
            delay: index * 0.2
        });

        item.addEventListener('mouseenter', () => {
            gsap.to(item.querySelector('.timeline-dot'), {
                scale: 1.8,
                rotation: 360,
                duration: 0.4,
                ease: 'power3.out'
            });
            gsap.to(item.querySelector('.timeline-content'), {
                scale: 1.02,
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
                duration: 0.4,
                ease: 'power3.out'
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(item.querySelector('.timeline-dot'), {
                scale: 1.5,
                rotation: 0,
                duration: 0.4,
                ease: 'power3.out'
            });
            gsap.to(item.querySelector('.timeline-content'), {
                scale: 1,
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                duration: 0.4,
                ease: 'power3.out'
            });
        });
    });

    // Timeline Glow Animation
    gsap.to('.timeline-line-glow', {
        scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: true
        },
        height: '100%',
        ease: 'none'
    });

    // Premium Services Animations
    gsap.fromTo('#premium-webservices h2', {
        opacity: 0,
        y: 50
    }, {
        scrollTrigger: {
            trigger: '#premium-webservices',
            start: 'top 85%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
            onEnter: () => document.querySelector('#premium-webservices h2').classList.add('visible'),
            onLeaveBack: () => document.querySelector('#premium-webservices h2').classList.remove('visible')
        },
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out'
    });

    gsap.fromTo('.section-subtitle', {
        opacity: 0,
        y: 30
    }, {
        scrollTrigger: {
            trigger: '#premium-webservices',
            start: 'top 85%',
            end: 'top 50%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.2
    });

    gsap.utils.toArray('.service-item').forEach((item, index) => {
        gsap.fromTo(item, {
            opacity: 0,
            y: 100,
            rotateX: -10
        }, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                end: 'top 50%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: index * 0.2
        });

        const img = item.querySelector('.service-image img');
        item.addEventListener('mouseenter', () => {
            gsap.to(img, {
                scale: 1.1,
                rotation: 2,
                duration: 0.5,
                ease: 'power3.out'
            });
            gsap.to(item, {
                y: -10,
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.4)',
                duration: 0.4,
                ease: 'power3.out'
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(img, {
                scale: 1,
                rotation: 0,
                duration: 0.5,
                ease: 'power3.out'
            });
            gsap.to(item, {
                y: 0,
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
                duration: 0.4,
                ease: 'power3.out'
            });
        });
    });

    // Footer Animations
    gsap.utils.toArray('.footer-column').forEach((column, index) => {
        gsap.fromTo(column, {
            opacity: 0,
            y: 50,
            rotateX: -10
        }, {
            scrollTrigger: {
                trigger: '.footer-section',
                start: 'top 85%',
                end: 'top 50%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.6,
            ease: 'power3.out',
            delay: index * 0.1
        });
    });

    gsap.utils.toArray('.footer-social').forEach((social, index) => {
        gsap.fromTo(social, {
            scale: 0,
            opacity: 0
        }, {
            scrollTrigger: {
                trigger: '.footer-bottom',
                start: 'top 85%',
                end: 'top 50%',
                toggleActions: 'play none none reverse'
            },
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: 'power3.out',
            delay: index * 0.1
        });

        social.addEventListener('mouseenter', () => {
            gsap.to(social, {
                scale: 1.1,
                rotation: 360,
                duration: 0.4,
                ease: 'power3.out'
            });
        });

        social.addEventListener('mouseleave', () => {
            gsap.to(social, {
                scale: 1,
                rotation: 0,
                duration: 0.4,
                ease: 'power3.out'
            });
        });
    });

    gsap.fromTo('.footer-bottom h4, .footer-bottom p', {
        opacity: 0,
        y: 20
    }, {
        scrollTrigger: {
            trigger: '.footer-bottom',
            start: 'top 85%',
            end: 'top 50%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.2
    });
});
