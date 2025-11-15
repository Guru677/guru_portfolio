// ===== Mobile Menu Toggle =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ===== Counter Animation for Stats =====
function animateCounter(element, target, duration = 2500) {
    let start = 0;
    const increment = target / (duration / 16);
    const startTime = Date.now();
    
    const timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        if (elapsed >= duration) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            start += increment;
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Initialize and animate stats counter
document.addEventListener('DOMContentLoaded', () => {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    
    if (statNumbers.length > 0) {
        // Set initial value to 0 and ensure visibility
        statNumbers.forEach(stat => {
            stat.textContent = '0';
            stat.style.opacity = '1';
            stat.style.visibility = 'visible';
        });
        
        // Use IntersectionObserver to trigger animation when stat is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-count'));
                    const currentValue = parseInt(entry.target.textContent);
                    
                    // Only animate if value is 0 (hasn't animated yet)
                    if (target && currentValue === 0) {
                        // Start animation after a short delay to ensure element is fully visible
                        setTimeout(() => {
                            animateCounter(entry.target, target);
                        }, 500);
                        // Stop observing this element after animation starts
                        observer.unobserve(entry.target);
                    }
                }
            });
        }, { 
            threshold: 0.3,
            rootMargin: '0px'
        });

        // Observe all stat numbers
        statNumbers.forEach(stat => {
            observer.observe(stat);
        });
        
        // Fallback: If stat is already visible on page load, animate it
        setTimeout(() => {
            statNumbers.forEach(stat => {
                const rect = stat.getBoundingClientRect();
                const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
                const currentValue = parseInt(stat.textContent);
                
                if (isInViewport && currentValue === 0) {
                    const target = parseInt(stat.getAttribute('data-count'));
                    if (target) {
                        setTimeout(() => {
                            animateCounter(stat, target);
                        }, 500);
                    }
                }
            });
        }, 800);
    }
});


// ===== Certificate Modal =====
const certificateCards = document.querySelectorAll('.certificate-card');
const certificateModal = document.getElementById('certificateModal');
const modalClose = document.querySelector('.modal-close');
const modalCertificateImage = document.getElementById('modalCertificateImage');
const modalCertificateTitle = document.getElementById('modalCertificateTitle');
const modalCertificateIssuer = document.getElementById('modalCertificateIssuer');
const modalCertificateDate = document.getElementById('modalCertificateDate');

if (certificateCards.length > 0 && certificateModal) {
    certificateCards.forEach(card => {
        card.addEventListener('click', () => {
            // Get the certificate image from the card
            const certImage = card.querySelector('.certificate-image img');
            const certContent = card.querySelector('.certificate-content');
            
            if (certImage && certContent) {
                // Get the actual image source
                const imageSrc = certImage.src;
                
                // Get certificate details from the card
                const title = certContent.querySelector('h3')?.textContent || 'Certificate';
                const issuer = certContent.querySelector('.certificate-issuer')?.textContent || '';
                const date = certContent.querySelector('.certificate-date')?.textContent || '';
                
                // Set modal content with actual certificate image
                modalCertificateImage.src = imageSrc;
                modalCertificateImage.alt = title;
                modalCertificateTitle.textContent = title;
                modalCertificateIssuer.textContent = issuer;
                modalCertificateDate.textContent = date;
                
                // Show modal
                certificateModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            certificateModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close modal when clicking outside
    if (certificateModal) {
        certificateModal.addEventListener('click', (e) => {
            if (e.target === certificateModal) {
                certificateModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certificateModal && certificateModal.classList.contains('active')) {
            certificateModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ===== EmailJS Initialization =====
// Initialize EmailJS when the page loads
document.addEventListener('DOMContentLoaded', function() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init("ZdHc_qHIH4AwkeiOS");
    }
});

// ===== Contact Form Submission with EmailJS =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Check if EmailJS is initialized
        if (typeof emailjs === 'undefined') {
            alert('EmailJS is not loaded. Please check your internet connection and try again.');
            return;
        }
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Get submit button
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        // EmailJS service configuration - All set! ✅
        // Public Key: ZdHc_qHIH4AwkeiOS
        // Service ID: service_2283ihd
        // Template ID: template_31nd4w2
        // Recipient Email: guruhugar6777@gmail.com
        const serviceID = 'service_7cuohjp';
        const templateID = 'template_31nd4w2';
        
        // Prepare template parameters
        // These parameter names should match your EmailJS template variables
        const templateParams = {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message,
            to_email: 'guruhugar6777@gmail.com' // Your email address (also set this in EmailJS template)
        };
        
        try {
            // Send email using EmailJS
            await emailjs.send(serviceID, templateID, templateParams);
            
            // Show success message
            submitBtn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            
            // Show success notification
            showNotification('Thank you! Your message has been sent successfully. I\'ll get back to you soon.', 'success');
            
            // Reset form after a delay
            setTimeout(() => {
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
            
        } catch (error) {
            console.error('EmailJS Error:', error);
            
            // Check for specific error types
            let errorMessage = 'Oops! Something went wrong. Please try again later or contact me directly via email.';
            
            if (error.text && error.text.includes('insufficient authentication scopes')) {
                errorMessage = 'Email service configuration issue. Please contact the site administrator.';
                console.error('Gmail API Scope Error: The EmailJS Gmail service needs to be re-authenticated with proper permissions.');
            } else if (error.text && error.text.includes('invalid')) {
                errorMessage = 'Invalid email configuration. Please contact the site administrator.';
            } else if (error.status === 0 || error.status === 400) {
                errorMessage = 'Unable to send email. Please check your EmailJS service configuration.';
            }
            
            // Show error message
            submitBtn.innerHTML = '<span>Error! Try Again</span><i class="fas fa-exclamation-triangle"></i>';
            submitBtn.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
            
            // Show error notification
            showNotification(errorMessage, 'error');
            
            // Reset button after a delay
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 4000);
        }
    });
}

// ===== Notification Function =====
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles if not already added
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--dark-secondary);
                color: var(--light-text);
                padding: 1rem 1.5rem;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                z-index: 10000;
                animation: slideInRight 0.3s ease;
                border: 2px solid;
                max-width: 400px;
            }
            .notification-success {
                border-color: #10b981;
            }
            .notification-error {
                border-color: #ef4444;
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.75rem;
            }
            .notification-content i {
                font-size: 1.5rem;
            }
            .notification-success .notification-content i {
                color: #10b981;
            }
            .notification-error .notification-content i {
                color: #ef4444;
            }
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ===== Smooth Scrolling =====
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

// ===== Scroll Animations =====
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

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.skill-card, .project-card, .certificate-card, .contact-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===== Active Navigation Link =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// ===== Add loading animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Set initial opacity for fade-in effect
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

