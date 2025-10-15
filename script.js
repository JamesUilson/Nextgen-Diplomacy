// NextGen Diplomats Club - Enhanced JavaScript with Dark Mode

class NextGenDiplomats {
    constructor() {
        this.departmentData = {
            international: {
                title: "Xalqaro Aloqalar va Diplomatiya",
                badge: "Asosiy",
                description: "Xalqaro tashkilotlar, elchixonalar va xorijiy universitetlar bilan hamkorlik qilish orqali xalqaro maydonda O'zbekiston yoshlarining manfaatlarini himoya qilish.",
                features: [
                    {
                        icon: "fas fa-handshake",
                        title: "Xalqaro Hamkorlik",
                        description: "Dunyo bo'ylab tashkilotlar va institutlar bilan aloqalar o'rnatish"
                    },
                    {
                        icon: "fas fa-globe",
                        title: "Forum va Konferensiyalar",
                        description: "Xalqaro miqyosdagi tadbirlarda faol ishtirok etish"
                    },
                    {
                        icon: "fas fa-exchange-alt",
                        title: "Almashinuv Dasturlari",
                        description: "Chet el universitetlari va tashkilotlari bilan o'quv almashinuvi"
                    },
                    {
                        icon: "fas fa-users",
                        title: "Diplomatik Treninglar",
                        description: "Xalqaro protokol va muzokara ko'nikmalarini rivojlantirish"
                    }
                ]
            },
            analytics: {
                title: "Siyosiy Analitika",
                badge: "Premium",
                description: "Geosiyosiy jarayonlar, xalqaro munosabatlar va mintaqaviy xavfsizlikni chuqur tahlil qilish bo'yicha mutaxassislar tayyorlash.",
                features: [
                    {
                        icon: "fas fa-chart-bar",
                        title: "Tahlil va Hisobotlar",
                        description: "Dolzarb siyosiy jarayonlarni monitoring qilish va tahlil qilish"
                    },
                    {
                        icon: "fas fa-file-alt",
                        title: "Policy Paper",
                        description: "Siyosiy tavsiyalar va strategik hujjatlar tayyorlash"
                    },
                    {
                        icon: "fas fa-search",
                        title: "Tadqiqot Loyihalari",
                        description: "Ilmiy tadqiqotlar olib borish va natijalarni nashr etish"
                    },
                    {
                        icon: "fas fa-bullhorn",
                        title: "Ekspert Sharhlari",
                        description: "Ommaviy axborot vositalari uchun ekspert sharhlari tayyorlash"
                    }
                ]
            },
            innovation: {
                title: "Ilmiy Kengash va Innovatsiyalar",
                badge: "Yangi",
                description: "Talabalar ilmiy tadqiqotlari, innovatsion g'oyalari va startap loyihalarini qo'llab-quvvatlash va rivojlantirish.",
                features: [
                    {
                        icon: "fas fa-flask",
                        title: "Ilmiy Tadqiqotlar",
                        description: "Fan va texnologiya sohasidagi innovatsion loyihalar"
                    },
                    {
                        icon: "fas fa-lightbulb",
                        title: "Startap Inkubatsiya",
                        description: "Yangi biznes g'oyalarini amalga oshirishga yordam"
                    },
                    {
                        icon: "fas fa-award",
                        title: "Grantlar va Tanlovlar",
                        description: "Ilmiy va innovatsion loyihalar uchun moliyaviy qo'llab-quvvatlash"
                    },
                    {
                        icon: "fas fa-graduation-cap",
                        title: "Ilmiy Nashrlar",
                        description: "Maqolalar va tadqiqotlarni nashr qilish imkoniyati"
                    }
                ]
            },
            projects: {
                title: "Loyiha va Startap Menejmenti",
                badge: "Mashhur",
                description: "Talabalar startap va loyihalarini shakllantirish, boshqarish va muvaffaqiyatli amalga oshirish bo'yicha kompleks yondashuv.",
                features: [
                    {
                        icon: "fas fa-rocket",
                        title: "Startap Rivojlanish",
                        description: "Biznes g'oyalarini amaliy loyihalarga aylantirish"
                    },
                    {
                        icon: "fas fa-tasks",
                        title: "Loyiha Boshqaruvi",
                        description: "Zamonaviy loyiha boshqaruvi metodologiyalari"
                    },
                    {
                        icon: "fas fa-user-tie",
                        title: "Mentorlik Dasturi",
                        description: "Tajribali mutaxassislardan shaxsiy maslahatlar"
                    },
                    {
                        icon: "fas fa-hand-holding-usd",
                        title: "Investitsiyalar",
                        description: "Perspektivli loyihalar uchun moliyalashtirish imkoniyati"
                    }
                ]
            },
            social: {
                title: "Ijtimoiy-Ma'naviy Faoliyat",
                badge: "Active",
                description: "Yetakchilik, kommunikatsiya va jamoaviy ishlash ko'nikmalarini rivojlantirish orqali ijtimoiy jihatdan faol fuqarolarni tarbiyalash.",
                features: [
                    {
                        icon: "fas fa-hands-helping",
                        title: "Volontyorlik",
                        description: "Ijtimoiy ahamiyatga ega loyihalarda ishtirok etish"
                    },
                    {
                        icon: "fas fa-users",
                        title: "Jamoaviy Treninglar",
                        description: "Guruhda ishlash va yetakchilik ko'nikmalarini oshirish"
                    },
                    {
                        icon: "fas fa-calendar-alt",
                        title: "Ijtimoiy Tadbirlar",
                        description: "Hamjamiyat hayotida faol ishtirok etish"
                    },
                    {
                        icon: "fas fa-heart",
                        title: "Xayriya Loyihalari",
                        description: "Ijtimoiy himoyaga muhtoj shaxslarga yordam"
                    }
                ]
            },
            media: {
                title: "Media va Targ'ibot",
                badge: "Creative",
                description: "Klub faoliyati, yoshlar tashabbuslari va muhim ijtimoiy loyihalarni keng jamoatchilikka yetkazish va targ'ib qilish.",
                features: [
                    {
                        icon: "fas fa-camera",
                        title: "Kontent Yaratish",
                        description: "Sifatli multimedia kontentlar ishlab chiqarish"
                    },
                    {
                        icon: "fas fa-hashtag",
                        title: "SMM Strategiya",
                        description: "Ijtimoiy tarmoqlarda samarali mavjudlik"
                    },
                    {
                        icon: "fas fa-video",
                        title: "Media Loyihalar",
                        description: "Video, podcast va boshqa media formatlari"
                    },
                    {
                        icon: "fas fa-bullhorn",
                        title: "Brending va PR",
                        description: "Shaxsiy va klub brendini shakllantirish"
                    }
                ]
            }
        };
        
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.currentSlide = 0;
        this.totalSlides = 0;
        this.slides = [];
        this.indicators = [];
        this.autoSlideInterval = null;
        
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.handleLoading();
        this.setupEventListeners();
        this.setupScrollEffects();
        this.setupAnimations();
        this.setupModals();
        this.setupCounters();
        this.setupDepartmentDetails();
        this.setupEscapeHandler();
        
        // Carousel ni keyin ishga tushirish
        setTimeout(() => {
            this.setupCarousel();
            this.setupGallery();
        }, 100);
    }

    handleLoading() {
        const loadingSpinner = document.getElementById('loading-spinner');
        
        const hideLoading = () => {
            if (loadingSpinner && !loadingSpinner.classList.contains('hidden')) {
                loadingSpinner.classList.add('hidden');
                
                setTimeout(() => {
                    if (loadingSpinner.parentNode) {
                        loadingSpinner.style.display = 'none';
                    }
                }, 500);
            }
        };

        if (document.readyState === 'complete') {
            hideLoading();
        } else {
            window.addEventListener('load', hideLoading);
        }

        setTimeout(hideLoading, 2000);
    }

// Karusel funksiyalari - TO'LIQ YANGILANDI
setupCarousel() {
    this.slides = document.querySelectorAll('.carousel-slide');
    this.indicators = document.querySelectorAll('.indicator');
    this.totalSlides = this.slides.length;
    this.currentSlide = 0;
    this.isAnimating = false;

    console.log('Karusel yuklandi:', this.totalSlides + ' ta slayd');

    if (this.slides.length === 0) {
        console.error('Carousel elementlari topilmadi!');
        return;
    }

    // Karusel boshqaruv tugmalari
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            this.prevSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            this.nextSlide();
        });
    }

    // Indikatorlar
    this.indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            this.goToSlide(index);
        });
    });

    // Touch events
    this.setupTouchEvents();

    // Boshlang'ich holat
    this.showSlide(this.currentSlide);
    this.startAutoSlide();
}

setupTouchEvents() {
    let startX = 0;
    let endX = 0;
    const carousel = document.querySelector('.hero-carousel');

    if (!carousel) return;

    carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });

    carousel.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        this.handleSwipe(startX, endX);
    });
}

handleSwipe(startX, endX) {
    const diff = startX - endX;
    const minSwipe = 50;

    if (Math.abs(diff) > minSwipe) {
        if (diff > 0) {
            this.nextSlide();
        } else {
            this.prevSlide();
        }
    }
}

startAutoSlide() {
    this.stopAutoSlide();
    this.autoSlideInterval = setInterval(() => {
        this.nextSlide();
    }, 5000);
}

stopAutoSlide() {
    if (this.autoSlideInterval) {
        clearInterval(this.autoSlideInterval);
        this.autoSlideInterval = null;
    }
}

nextSlide() {
    if (this.isAnimating) return;
    
    const nextIndex = (this.currentSlide + 1) % this.totalSlides;
    this.goToSlide(nextIndex);
}

prevSlide() {
    if (this.isAnimating) return;
    
    const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
    this.goToSlide(prevIndex);
}

goToSlide(targetIndex) {
    if (this.isAnimating || targetIndex === this.currentSlide) return;

    this.isAnimating = true;
    this.stopAutoSlide();

    // Eski slaydni yopish
    this.hideSlide(this.currentSlide);

    // Yangi slaydni ko'rsatish
    setTimeout(() => {
        this.currentSlide = targetIndex;
        this.showSlide(this.currentSlide);
        this.isAnimating = false;
        this.startAutoSlide();
    }, 600);
}

hideSlide(index) {
    const slide = this.slides[index];
    const indicator = this.indicators[index];

    if (slide) {
        slide.classList.remove('active');
        slide.style.opacity = '0';
    }

    if (indicator) {
        indicator.classList.remove('active');
    }
}

showSlide(index) {
    const slide = this.slides[index];
    const indicator = this.indicators[index];

    if (slide) {
        slide.classList.add('active');
        slide.style.opacity = '1';
    }

    if (indicator) {
        indicator.classList.add('active');
    }
}

    handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                this.nextSlide();
            } else {
                this.prevSlide();
            }
        }
    }

    startAutoSlide() {
        this.stopAutoSlide();
        
        this.autoSlideInterval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }

    stopAutoSlide() {
        if (this.autoSlideInterval) {
            clearInterval(this.autoSlideInterval);
            this.autoSlideInterval = null;
        }
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.updateCarousel();
    }

    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.updateCarousel();
    }

    goToSlide(index) {
        if (index >= 0 && index < this.totalSlides) {
            this.currentSlide = index;
            this.updateCarousel();
        }
    }

    updateCarousel() {
        // Hide all slides
        this.slides.forEach(slide => {
            slide.classList.remove('active');
        });

        // Remove active class from all indicators
        this.indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });

        // Show current slide va indicator
        if (this.slides[this.currentSlide]) {
            this.slides[this.currentSlide].classList.add('active');
        }
        if (this.indicators[this.currentSlide]) {
            this.indicators[this.currentSlide].classList.add('active');
        }
    }

    setupGallery() {
        // Gallery modal funksiyasi butunlay o'chirildi
        // Faqat hover zoom effekti qoldi
        console.log('Gallery hover effektlari faol');
        
        // Rasm yuklanmasa placeholder ko'rsatish
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.addEventListener('error', function() {
                this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDgwMCA2MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiBmaWxsPSIjOEIwMDAwIi8+Cjx0ZXh0IHg9IjQwMCIgeT0iMzAwIiBmaWxsPSJ3aGl0ZSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5OZXh0R2VuIERpcGxvbWF0cyBDbHViPC90ZXh0Pgo8L3N2Zz4K';
                this.alt = 'Rasm yuklanmadi';
            });
        });
    }

    setupEscapeHandler() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });
    }

    closeAllModals() {
        this.closeRegistrationModal();
        this.closeDepartmentModal();
    }

    setupEventListeners() {
        // Theme toggle
        this.setupThemeToggle();
        
        // Mobile menu
        this.setupMobileMenu();
        
        // Registration buttons
        this.setupRegistrationButtons();
        
        // Department buttons
        this.setupDepartmentButtons();
        
        // Smooth scrolling
        this.setupSmoothScrolling();
        
        // Form handling
        this.setupForms();
        
        // Event registration buttons
        this.setupEventRegistration();
        
        // Newsletter
        this.setupNewsletter();
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
    }

// Mobile menu functionality - TO'LIQ TUZATILGAN
setupMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const body = document.body;
    
    // Create overlay element
    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);
    
    if (hamburger && navMenu) {
        const toggleMenu = () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            body.classList.toggle('menu-open');
        };
        
        hamburger.addEventListener('click', toggleMenu);
        
        // Close menu when clicking overlay
        overlay.addEventListener('click', toggleMenu);
        
        // Close menu when clicking nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (hamburger.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }

    // Close menu on window resize (if needed)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 992) {
            if (hamburger && navMenu && overlay) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                body.classList.remove('menu-open');
            }
        }
    });
}
    setupRegistrationButtons() {
        const registrationButtons = [
            document.getElementById('join-btn'),
            document.getElementById('hero-join-btn'),
            document.getElementById('slide2-join-btn'),
            document.getElementById('slide3-join-btn')
        ].filter(btn => btn !== null);

        registrationButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.openRegistrationModal('active');
            });
        });

        // Membership join buttons
        const membershipButtons = document.querySelectorAll('.membership-join-btn');
        membershipButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const level = e.target.dataset.level;
                this.openRegistrationModal(level);
            });
        });
    }

    setupDepartmentButtons() {
        const detailButtons = document.querySelectorAll('.btn-card[data-department]');
        detailButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const department = e.target.closest('.btn-card').dataset.department;
                this.showDepartmentDetails(department);
            });
        });
    }

    setupEventRegistration() {
        const eventButtons = document.querySelectorAll('.event-register-btn');
        eventButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const event = e.target.dataset.event;
                this.registerForEvent(event);
            });
        });
    }

    setupNewsletter() {
        const newsletterBtn = document.querySelector('.newsletter-btn');
        const newsletterInput = document.querySelector('.newsletter input');
        
        if (newsletterBtn && newsletterInput) {
            const handleNewsletter = () => {
                this.handleNewsletterSignup(newsletterInput.value);
            };
            
            newsletterBtn.addEventListener('click', handleNewsletter);
            newsletterInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    handleNewsletter();
                }
            });
        }
    }

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupForms() {
        const contactForm = document.getElementById('main-contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(contactForm);
            });
        }
    }

    setupScrollEffects() {
        const header = document.getElementById('header');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            if (!header) return;

            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            if (window.scrollY > lastScrollY && window.scrollY > 200) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }

            lastScrollY = window.scrollY;
            this.highlightActiveNavLink();
        });
    }

    highlightActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    setupAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const animatedElements = document.querySelectorAll(
            '.department-card, .about-card, .event-card, .goal-item, .membership-card, .contact-card, .gallery-item'
        );
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    setupModals() {
        this.setupRegistrationModal();
        this.setupDepartmentModal();
    }

    setupRegistrationModal() {
        const modal = document.getElementById('registration-modal');
        const modalClose = document.getElementById('registration-modal-close');
        const confirmBtn = document.getElementById('confirm-registration');
        const cancelBtn = document.getElementById('cancel-registration');

        if (!modal) return;

        this.openRegistrationModal = (level = 'active') => {
            const modalTitle = document.getElementById('registration-modal-title');
            const modalText = document.getElementById('registration-modal-text');
            
            const levelData = {
                'observer': {
                    title: 'Kuzatuvchi Sifatida Ro\'yxatdan O\'tish',
                    text: 'Kuzatuvchi sifatida ro\'yxatdan o\'tish uchun "Tez kunda" degan bildirishnoma chiqadi. Bu rejim hozircha ishga tushirilmagan.'
                },
                'active': {
                    title: 'Faol A\'zo Sifatida Ro\'yxatdan O\'tish',
                    text: 'Google Forms orqali faol a\'zo sifatida ro\'yxatdan o\'tish sahifasiga yo\'naltirilmoqdasiz...'
                },
                'partner': {
                    title: 'Hamkor Sifatida Ro\'yxatdan O\'tish',
                    text: 'Hamkor sifatida ro\'yxatdan o\'tish uchun "Tez kunda" degan bildirishnoma chiqadi. Bu rejim hozircha ishga tushirilmagan.'
                }
            };

            const data = levelData[level] || levelData['active'];
            
            modalTitle.textContent = data.title;
            modalText.textContent = data.text;
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (modalClose) modalClose.addEventListener('click', closeModal);
        if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => {
                const modalText = document.getElementById('registration-modal-text').textContent;
                
                if (modalText.includes('Google Forms')) {
                    // Faol a'zo bo'lish - Google Forms ga o'tadi
                    window.open('https://forms.gle/J3BJbexrBm5Wgmht8', '_blank');
                } else {
                    // Boshqa rejimlar - notification chiqadi
                    this.showNotification('Tez kunda bu imkoniyat ishga tushiriladi. Iltimos, keyinroq urinib ko\'ring.', 'info');
                }
                closeModal();
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    closeRegistrationModal() {
        const modal = document.getElementById('registration-modal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    setupDepartmentModal() {
        this.departmentModal = document.getElementById('department-modal');
        this.modalDepartmentTitle = document.getElementById('modal-department-title');
        this.modalDepartmentContent = document.getElementById('modal-department-content');

        if (!this.departmentModal) return;

        const closeBtn = document.getElementById('modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeDepartmentModal());
        }

        this.departmentModal.addEventListener('click', (e) => {
            if (e.target === this.departmentModal) {
                this.closeDepartmentModal();
            }
        });
    }

    closeDepartmentModal() {
        if (this.departmentModal) {
            this.departmentModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    setupDepartmentDetails() {
        const departmentCards = document.querySelectorAll('.department-card');
        departmentCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-15px)';
            });
            
            card.addEventListener('mouseleave', () => {
                if (!card.classList.contains('active')) {
                    card.style.transform = 'translateY(0)';
                }
            });
        });
    }

    setupCounters() {
        const counters = document.querySelectorAll('.stat-number');
        if (counters.length === 0) return;

        const startCounting = (counter) => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 16);
        };

        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            const statsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        counters.forEach(counter => {
                            startCounting(counter);
                        });
                        statsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            statsObserver.observe(statsSection);
        }
    }

    // Theme Management
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
    }

    applyTheme(theme) {
        document.body.className = theme + '-mode';
        
        // Update meta theme color
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', theme === 'dark' ? '#1A1A1A' : '#8B0000');
        }
    }

    showDepartmentDetails(department) {
        const data = this.departmentData[department];
        if (!data || !this.departmentModal || !this.modalDepartmentTitle || !this.modalDepartmentContent) {
            console.error('Department modal elementlari topilmadi');
            return;
        }

        this.modalDepartmentTitle.textContent = data.title;
        
        this.modalDepartmentContent.innerHTML = `
            <div class="department-detail">
                <div class="department-header">
                    <h2>${data.title}</h2>
                    <div class="department-badge">${data.badge}</div>
                </div>
                <p class="department-description">${data.description}</p>
                
                <div class="department-features">
                    ${data.features.map(feature => `
                        <div class="feature-item">
                            <div class="feature-icon">
                                <i class="${feature.icon}"></i>
                            </div>
                            <h4>${feature.title}</h4>
                            <p>${feature.description}</p>
                        </div>
                    `).join('')}
                </div>
                
                <div class="department-actions">
                    <button class="btn btn-primary btn-large" onclick="nextGenDiplomats.openRegistrationModal('active')">
                        <i class="fas fa-user-plus"></i>
                        Bo'limga Qo'shilish
                    </button>
                </div>
            </div>
        `;

        this.departmentModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    registerForEvent(event) {
        const eventNames = {
            'diplomacy-day': 'Xalqaro Diplomatiya Kuni',
            'startup-day': 'Startap Kuni', 
            'conference': 'Xalqaro Konferensiya'
        };
        
        this.showNotification(`"${eventNames[event]}" tez kunda !.`, 'success');
    }

    async handleFormSubmit(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Form validation
        if (!data.name || !data.email || !data.subject || !data.message) {
            this.showNotification('Iltimos, barcha maydonlarni to\'ldiring', 'error');
            return;
        }
        
        if (!this.isValidEmail(data.email)) {
            this.showNotification('Iltimos, to\'g\'ri email manzil kiriting', 'error');
            return;
        }
        
        try {
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...';
            submitBtn.disabled = true;
            
            // Email yuborish
            await this.sendEmail(data);
            
            this.showNotification('Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.', 'success');
            form.reset();
            
        } catch (error) {
            console.error('Xabar yuborishda xatolik:', error);
            this.showNotification('Xabar yuborishda xatolik yuz berdi. Iltimos, keyinroq urinib ko\'ring.', 'error');
        } finally {
            // Restore button state
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Xabarni Yuborish';
                submitBtn.disabled = false;
            }
        }
    }

    // Email validation
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Email yuborish funksiyasi
    async sendEmail(data) {
        // Bu yerda haqiqiy email xizmati (EmailJS, SendGrid, etc.) ulashingiz mumkin
        // Hozircha console.log qilamiz
        console.log('Email yuborilmoqda:', data);
        
        // Simulyatsiya uchun delay
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Email muvaffaqiyatli yuborildi:', data);
                resolve(true);
            }, 2000);
        });
    }

    showNotification(message, type = 'info') {
        // Notification elementini yaratish
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        // Notification iconlari
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        
        const icon = icons[type] || 'info-circle';
        
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${icon}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Notification stillari
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 3000;
            max-width: 400px;
            transform: translateX(400px);
            opacity: 0;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        `;
        
        document.body.appendChild(notification);
        
        // Animatsiya
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 100);
        
        // Yopish
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        });
        
        // Avtomatik yopish
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(400px)';
                notification.style.opacity = '0';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 5000);
    }

    getNotificationColor(type) {
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#ffc107',
            info: '#17a2b8'
        };
        return colors[type] || '#17a2b8';
    }

    handleNewsletterSignup(email) {
        if (!email || !email.includes('@')) {
            this.showNotification('Iltimos, to\'g\'ri email manzil kiriting.', 'error');
            return;
        }
        
        console.log('Newsletter signup:', email);
        this.showNotification('Obuna muvaffaqiyatli amalga oshirildi! Rahmat.', 'success');
        
        const inputs = document.querySelectorAll('.newsletter input');
        inputs.forEach(input => input.value = '');
    }
}





// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.nextGenDiplomats = new NextGenDiplomats();
});

// Error handling for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDgwMCA2MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiBmaWxsPSIjOEIwMDAwIi8+Cjx0ZXh0IHg9IjQwMCIgeT0iMzAwIiBmaWxsPSJ3aGl0ZSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5OZXh0R2VuIERpcGxvbWF0cyBDbHViPC90ZXh0Pgo8L3N2Zz4K';
            this.alt = 'Rasm yuklanmadi';
        });
    });
});


