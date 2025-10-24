/**
 * Käffchen Café & Bäckerei - Gallery Lightbox
 * Interactive photo gallery with lightbox functionality
 */

(function() {
    'use strict';

    let currentImageIndex = 0;
    let galleryImages = [];

    // ===================================
    // Initialize Gallery
    // ===================================
    const initGallery = () => {
        const galleryItems = document.querySelectorAll('.gallery-item');
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxClose = document.querySelector('.lightbox-close');
        const lightboxPrev = document.querySelector('.lightbox-prev');
        const lightboxNext = document.querySelector('.lightbox-next');
        const lightboxCaption = document.getElementById('lightbox-caption');

        // Store all gallery images
        galleryImages = Array.from(galleryItems).map(item => {
            return {
                src: item.querySelector('img').src,
                alt: item.querySelector('img').alt,
                category: item.dataset.category
            };
        });

        // Open lightbox on gallery item click
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                openLightbox(index);
            });

            // Add keyboard accessibility
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', `View ${item.querySelector('img').alt}`);

            item.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(index);
                }
            });
        });

        // Close lightbox
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        // Close lightbox when clicking outside image
        if (lightbox) {
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
        }

        // Navigation buttons
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                showPreviousImage();
            });
        }

        if (lightboxNext) {
            lightboxNext.addEventListener('click', (e) => {
                e.stopPropagation();
                showNextImage();
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', handleKeyboardNav);
    };

    // ===================================
    // Open Lightbox
    // ===================================
    const openLightbox = (index) => {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');

        currentImageIndex = index;

        if (lightbox && lightboxImg) {
            const image = galleryImages[index];

            lightboxImg.src = image.src;
            lightboxImg.alt = image.alt;

            if (lightboxCaption) {
                lightboxCaption.textContent = image.alt;
            }

            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling

            // Focus management for accessibility
            lightbox.focus();
        }
    };

    // ===================================
    // Close Lightbox
    // ===================================
    const closeLightbox = () => {
        const lightbox = document.getElementById('lightbox');

        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        }
    };

    // ===================================
    // Show Previous Image
    // ===================================
    const showPreviousImage = () => {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightboxImage();
    };

    // ===================================
    // Show Next Image
    // ===================================
    const showNextImage = () => {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        updateLightboxImage();
    };

    // ===================================
    // Update Lightbox Image
    // ===================================
    const updateLightboxImage = () => {
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');
        const image = galleryImages[currentImageIndex];

        if (lightboxImg) {
            // Fade out
            lightboxImg.style.opacity = '0';

            setTimeout(() => {
                lightboxImg.src = image.src;
                lightboxImg.alt = image.alt;

                if (lightboxCaption) {
                    lightboxCaption.textContent = image.alt;
                }

                // Fade in
                lightboxImg.style.opacity = '1';
            }, 200);
        }
    };

    // ===================================
    // Keyboard Navigation
    // ===================================
    const handleKeyboardNav = (e) => {
        const lightbox = document.getElementById('lightbox');

        if (!lightbox || !lightbox.classList.contains('active')) {
            return;
        }

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPreviousImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    };

    // ===================================
    // Touch/Swipe Support for Mobile
    // ===================================
    const initTouchSupport = () => {
        const lightbox = document.getElementById('lightbox');
        let touchStartX = 0;
        let touchEndX = 0;

        if (lightbox) {
            lightbox.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            lightbox.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            }, { passive: true });
        }

        const handleSwipe = () => {
            const swipeThreshold = 50;
            const swipeDistance = touchEndX - touchStartX;

            if (Math.abs(swipeDistance) > swipeThreshold) {
                if (swipeDistance > 0) {
                    // Swipe right - previous image
                    showPreviousImage();
                } else {
                    // Swipe left - next image
                    showNextImage();
                }
            }
        };
    };

    // ===================================
    // Gallery Filtering (Optional Enhancement)
    // ===================================
    const initGalleryFiltering = () => {
        // This can be expanded to add category filtering
        // For example: "Show only coffee photos", "Show only interior photos", etc.

        const categories = [...new Set(galleryImages.map(img => img.category))];
        console.log('Gallery categories:', categories);

        // Future enhancement: Add filter buttons
        // const filterContainer = document.querySelector('.gallery-filters');
        // categories.forEach(category => {
        //     const button = document.createElement('button');
        //     button.textContent = category;
        //     button.addEventListener('click', () => filterGallery(category));
        //     filterContainer.appendChild(button);
        // });
    };

    // ===================================
    // Image Preloading
    // ===================================
    const preloadImages = () => {
        // Preload the next and previous images for smoother transitions
        const preloadImage = (index) => {
            if (galleryImages[index]) {
                const img = new Image();
                img.src = galleryImages[index].src;
            }
        };

        // When lightbox opens, preload adjacent images
        document.addEventListener('click', () => {
            const lightbox = document.getElementById('lightbox');
            if (lightbox && lightbox.classList.contains('active')) {
                const nextIndex = (currentImageIndex + 1) % galleryImages.length;
                const prevIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;

                preloadImage(nextIndex);
                preloadImage(prevIndex);
            }
        });
    };

    // ===================================
    // Initialize All Gallery Features
    // ===================================
    const init = () => {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initializeGallery);
        } else {
            initializeGallery();
        }
    };

    const initializeGallery = () => {
        initGallery();
        initTouchSupport();
        initGalleryFiltering();
        preloadImages();

        console.log('Gallery initialized with', galleryImages.length, 'images 📸');
    };

    // Start the gallery
    init();

})();
