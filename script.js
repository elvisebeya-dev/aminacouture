        // Initialize variables
        const loader = document.getElementById('loader');
        const progressBar = document.getElementById('progress-bar');
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const navMenu = document.getElementById('nav-menu');
        const contactForm = document.getElementById('contact-form');
        const whatsappBtn = document.getElementById('whatsapp-btn');

        // Loading animation
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('fade-out');
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 500);
            }, 1000);
        });

        // Scroll progress bar
        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollPercent = (scrollTop / scrollHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });

        // Mobile menu toggle
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
        });

        // Close mobile menu when clicking on links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuBtn.textContent = '☰';
            });
        });

        // Form validation
        function validateForm() {
            let isValid = true;
            
            // Get form elements
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            // Get error elements
            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const messageError = document.getElementById('message-error');
            
            // Reset errors
            nameError.style.display = 'none';
            emailError.style.display = 'none';
            messageError.style.display = 'none';
            
            // Validate name
            if (name.value.trim() === '') {
                nameError.style.display = 'block';
                name.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                name.style.borderColor = '#e0e0e0';
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                emailError.style.display = 'block';
                email.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                email.style.borderColor = '#e0e0e0';
            }
            
            // Validate message
            if (message.value.trim() === '') {
                messageError.style.display = 'block';
                message.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                message.style.borderColor = '#e0e0e0';
            }
            
            return isValid;
        }

        // Handle form submission
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateForm()) {
                // Get form data
                const formData = new FormData(contactForm);
                const name = formData.get('name');
                const email = formData.get('email');
                const phone = formData.get('phone') || 'Not provided';
                const service = formData.get('service') || 'General inquiry';
                const message = formData.get('message');
                
                // Create WhatsApp message
                const whatsappMessage = `Hello! My name is ${name}. I'm interested in ${service}. ${message} 

Contact Details:
📧 Email: ${email}
📞 Phone: ${phone}

- Sent from Amina's Couture Website`;
                
                // Open WhatsApp
                const whatsappUrl = `https://wa.me/2348012345678?text=${encodeURIComponent(whatsappMessage)}`;
                window.open(whatsappUrl, '_blank');
                
                // Show success message
                alert('Thank you for your message! You\'ll be redirected to WhatsApp to complete your inquiry.');
                
                // Reset form
                contactForm.reset();
            }
        });

        // WhatsApp button click handler
        whatsappBtn.addEventListener('click', () => {
            if (validateForm()) {
                // Get form data
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value || 'Not provided';
                const service = document.getElementById('service').value || 'General inquiry';
                const message = document.getElementById('message').value;
                
                // Create WhatsApp message
                const whatsappMessage = `Hello! My name is ${name}. I'm interested in ${service}. ${message} 

Contact Details:
📧 Email: ${email}
📞 Phone: ${phone}

- Sent from Amina's Couture Website`;
                
                // Open WhatsApp
                const whatsappUrl = `https://wa.me/2348012345678?text=${encodeURIComponent(whatsappMessage)}`;
                window.open(whatsappUrl, '_blank');
            }
        });

        // Smooth scrolling for navigation links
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

        // Lazy loading for images
        function lazyLoadImages() {
            const images = document.querySelectorAll('img.lazy');
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }

        // Initialize AOS (Animate On Scroll)
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });

        // Initialize lazy loading
        if ('IntersectionObserver' in window) {
            lazyLoadImages();
        }

        // Add loading class to images
        document.querySelectorAll('img.lazy').forEach(img => {
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });
        });

        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            }
        });

        // Add select styling
        const selectElement = document.getElementById('service');
        selectElement.style.cssText = `
            width: 100%;
            padding: 12px 15px;
            border: 2px solid #e0e0e0;
            border-radius: 8px;
            font-size: 16px;
            font-family: 'Montserrat', sans-serif;
            background-color: white;
            cursor: pointer;
            transition: all 0.3s ease;
        `;

        selectElement.addEventListener('focus', () => {
            selectElement.style.borderColor = 'var(--primary-gold)';
            selectElement.style.boxShadow = '0 0 0 3px rgba(212, 175, 55, 0.1)';
        });

        selectElement.addEventListener('blur', () => {
            selectElement.style.borderColor = '#e0e0e0';
            selectElement.style.boxShadow = 'none';
        });

        // Add some interactive animations
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-15px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Add floating animation to hero section
        setInterval(() => {
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = 'translateY(-5px)';
                setTimeout(() => {
                    heroContent.style.transform = 'translateY(0)';
                }, 2000);
            }
        }, 4000);

        // Add testimonial card hover effects
        document.querySelectorAll('.testimonial-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) rotateY(5deg)';
                card.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) rotateY(0deg)';
                card.style.boxShadow = '0 15px 35px var(--shadow)';
            });
        });

        console.log('🎨 Amina\'s Couture Website Loaded Successfully!');
        console.log('✨ All features initialized: Mobile menu, form validation, WhatsApp integration, animations, and responsive design.');
    
