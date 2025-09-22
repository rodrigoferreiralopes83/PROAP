// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header background change on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#fff';
            header.style.backdropFilter = 'none';
        }
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.project-card, .stat, .contact-item, .about-text');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Donation functionality
    const donationBtns = document.querySelectorAll('.donation-btn');
    const customAmountBtn = document.getElementById('custom-amount');
    const donationForm = document.getElementById('donation-form');
    const customValueInput = document.getElementById('custom-value');

    // Handle donation amount selection
    donationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove selected class from all buttons
            donationBtns.forEach(b => b.classList.remove('selected'));
            
            if (this.classList.contains('custom')) {
                // Show custom amount form
                donationForm.style.display = 'block';
                customValueInput.focus();
                showNotification('Digite o valor desejado para doação', 'info', 3000);
            } else {
                // Select predefined amount
                this.classList.add('selected');
                donationForm.style.display = 'none';
                const amount = this.getAttribute('data-amount');
                showNotification(`Valor selecionado: R$ ${amount}`, 'success', 2000);
                setTimeout(() => showDonationModal(amount), 1000);
            }
        });
    });

    // Handle custom amount input
    customValueInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            processDonation();
        }
    });

    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = this.querySelector('input[type="text"]').value.trim();
        const email = this.querySelector('input[type="email"]').value.trim();
        const phone = this.querySelector('input[type="tel"]').value.trim();
        const message = this.querySelector('textarea').value.trim();

        // Enhanced validation
        if (!name || !email || !message) {
            showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Por favor, insira um e-mail válido.', 'error');
            return;
        }

        // Phone validation (basic)
        if (phone && phone.length < 10) {
            showNotification('Por favor, insira um telefone válido.', 'error');
            return;
        }

        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });

    // Counter animation for stats
    function animateCounters() {
        const counters = document.querySelectorAll('.stat h3');
        counters.forEach(counter => {
            const target = parseInt(counter.textContent.replace(/\D/g, ''));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current) + '+';
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + '+';
                }
            };
            
            updateCounter();
        });
    }

    // Trigger counter animation when stats section is visible
    const statsSection = document.querySelector('.about-stats');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Progress bar animation
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 500);
        });
    }

    // Trigger progress bar animation when projects section is visible
    const projectsSection = document.querySelector('.projects');
    const projectsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
                projectsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    if (projectsSection) {
        projectsObserver.observe(projectsSection);
    }
});

// Donation processing function
function processDonation() {
    const customValue = document.getElementById('custom-value').value;
    const amount = customValue || document.querySelector('.donation-btn.selected')?.getAttribute('data-amount');
    
    if (!amount || amount <= 0) {
        showNotification('Por favor, selecione um valor válido para doação.', 'error');
        return;
    }
    
    showDonationModal(amount);
}

// Show donation modal/confirmation
function showDonationModal(amount) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'donation-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Confirmar Doação</h3>
                <span class="close-modal">&times;</span>
            </div>
            <div class="modal-body">
                <p>Você está prestes a doar <strong>R$ ${amount}</strong> para a ONG Esperança.</p>
                <p>Escolha a forma de pagamento:</p>
                <div class="payment-options">
                    <button class="payment-btn" data-method="pix">
                        <i class="fas fa-university"></i>
                        PIX
                    </button>
                    <button class="payment-btn" data-method="card">
                        <i class="fas fa-credit-card"></i>
                        Cartão
                    </button>
                    <button class="payment-btn" data-method="boleto">
                        <i class="fas fa-barcode"></i>
                        Boleto
                    </button>
                </div>
            </div>
        </div>
    `;

    // Add modal styles
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        .donation-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
        }
        .modal-content {
            background: white;
            border-radius: 15px;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid #eee;
        }
        .close-modal {
            font-size: 1.5rem;
            cursor: pointer;
            color: #999;
        }
        .payment-options {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
        }
        .payment-btn {
            flex: 1;
            padding: 1rem;
            border: 2px solid #e74c3c;
            background: transparent;
            color: #e74c3c;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;
        }
        .payment-btn:hover {
            background: #e74c3c;
            color: white;
        }
    `;

    document.head.appendChild(modalStyles);
    document.body.appendChild(modal);

    // Close modal functionality
    const closeModal = modal.querySelector('.close-modal');
    closeModal.addEventListener('click', () => {
        document.body.removeChild(modal);
        document.head.removeChild(modalStyles);
    });

    // Payment method selection
    const paymentBtns = modal.querySelectorAll('.payment-btn');
    paymentBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const method = this.getAttribute('data-method');
            showNotification(`Redirecionando para pagamento via ${method.toUpperCase()}...`, 'success');
            document.body.removeChild(modal);
            document.head.removeChild(modalStyles);
        });
    });

    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.head.removeChild(modalStyles);
        }
    });
}

// Enhanced notification system
function showNotification(message, type = 'info', duration = 5000) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;

    // Add notification styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const notificationStyles = document.createElement('style');
        notificationStyles.id = 'notification-styles';
        notificationStyles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 10001;
                animation: slideIn 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-width: 300px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.2rem;
                cursor: pointer;
                padding: 0;
                margin-left: 1rem;
            }
            .notification-success {
                background: linear-gradient(135deg, #27ae60, #2ecc71);
            }
            .notification-error {
                background: linear-gradient(135deg, #e74c3c, #c0392b);
            }
            .notification-info {
                background: linear-gradient(135deg, #3498db, #2980b9);
            }
            @keyframes slideIn {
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
        document.head.appendChild(notificationStyles);
    }

    document.body.appendChild(notification);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });

    // Auto remove notification
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, duration);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loaded styles
    const loadedStyles = document.createElement('style');
    loadedStyles.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        body.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(loadedStyles);
});

// Gallery functionality
document.addEventListener('DOMContentLoaded', function() {
    const galleryModal = document.getElementById('gallery-modal');
    const imageLightbox = document.getElementById('image-lightbox');
    const galleryImages = document.getElementById('gallery-images');
    const galleryLoading = document.getElementById('gallery-loading');
    const galleryEmpty = document.getElementById('gallery-empty');
    const galleryTitle = document.getElementById('gallery-title');
    const closeGallery = document.querySelector('.close-gallery');
    const closeLightbox = document.querySelector('.close-lightbox');
    const lightboxImage = document.getElementById('lightbox-image');

    // Project names mapping (now using gallery config)
    const projectNames = {
        'aulas-violao': getProjectName('aulas-violao'),
        'informatica-basica': getProjectName('informatica-basica'),
        'funcional': getProjectName('funcional'),
        'educacao-todos': getProjectName('educacao-todos'),
        'alimentacao-solidaria': getProjectName('alimentacao-solidaria'),
        'saude-comunitaria': getProjectName('saude-comunitaria')
    };

    // Gallery button click handlers
    document.querySelectorAll('.project-gallery-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const projectCard = this.closest('.project-card');
            const projectId = projectCard.getAttribute('data-project');
            openGallery(projectId);
        });
    });

    // Close gallery modal
    closeGallery.addEventListener('click', closeGalleryModal);
    galleryModal.addEventListener('click', function(e) {
        if (e.target === galleryModal) {
            closeGalleryModal();
        }
    });

    // Close lightbox
    closeLightbox.addEventListener('click', closeImageLightbox);
    imageLightbox.addEventListener('click', function(e) {
        if (e.target === imageLightbox) {
            closeImageLightbox();
        }
    });

    // ESC key to close modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (galleryModal.style.display === 'block') {
                closeGalleryModal();
            }
            if (imageLightbox.style.display === 'block') {
                closeImageLightbox();
            }
        }
    });

    function openGallery(projectId) {
        const projectName = projectNames[projectId] || 'Projeto';
        galleryTitle.textContent = `Galeria - ${projectName}`;
        
        // Show loading state
        galleryLoading.style.display = 'block';
        galleryEmpty.style.display = 'none';
        galleryImages.innerHTML = '';
        
        // Show modal
        galleryModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Load images
        loadProjectImages(projectId);
    }

    function closeGalleryModal() {
        galleryModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function closeImageLightbox() {
        imageLightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function loadProjectImages(projectId) {
        // Simulate loading images from the project folder
        // In a real implementation, you would need a backend to list files
        
        setTimeout(() => {
            galleryLoading.style.display = 'none';
            
            // Check if there are any images in the project folder
            const hasImages = checkForProjectImages(projectId);
            
            if (hasImages) {
                displayProjectImages(projectId);
                // Add fade-in animation to images
                setTimeout(() => {
                    const items = galleryImages.querySelectorAll('.gallery-item');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '0';
                            item.style.transform = 'translateY(20px)';
                            item.style.transition = 'all 0.3s ease';
                            setTimeout(() => {
                                item.style.opacity = '1';
                                item.style.transform = 'translateY(0)';
                            }, 50);
                        }, index * 100);
                    });
                }, 100);
            } else {
                galleryEmpty.style.display = 'block';
            }
        }, 800);
    }

    function checkForProjectImages(projectId) {
        // Check if project has images using the gallery config
        return hasProjectPhotos(projectId);
    }

    function displayProjectImages(projectId) {
        // Get images from gallery config
        const images = getProjectPhotos(projectId);
        
        if (images.length > 0) {
            images.forEach((imagePath, index) => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                galleryItem.innerHTML = `
                    <div class="image-container">
                        <img src="${imagePath}" alt="Foto do projeto ${projectId}" loading="lazy" onerror="this.parentElement.style.display='none'">
                        <div class="image-overlay">
                            <i class="fas fa-search-plus"></i>
                        </div>
                    </div>
                `;
                
                // Add click handler for lightbox
                galleryItem.addEventListener('click', function() {
                    openImageLightbox(imagePath);
                });
                
                galleryImages.appendChild(galleryItem);
            });
        } else {
            // For other projects, show empty state
            galleryEmpty.style.display = 'block';
        }
    }

    function openImageLightbox(imageSrc) {
        lightboxImage.src = imageSrc;
        lightboxImage.alt = 'Imagem ampliada';
        imageLightbox.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
});
