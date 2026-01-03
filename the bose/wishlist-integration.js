// Wishlist Functionality for Product Cards
// Add this script to your index.html before the closing </body> tag

(function() {
    'use strict';

    // Wishlist Manager
    class WishlistIntegration {
        constructor() {
            this.wishlist = this.loadWishlist();
            this.init();
        }

        init() {
            this.addWishlistButtons();
            this.updateWishlistCount();
            this.updateButtonStates();
        }

        loadWishlist() {
            const saved = localStorage.getItem('watchWishlist');
            return saved ? JSON.parse(saved) : [];
        }

        saveWishlist() {
            localStorage.setItem('watchWishlist', JSON.stringify(this.wishlist));
            this.updateWishlistCount();
            this.updateButtonStates();
        }

        updateWishlistCount() {
            const countElement = document.getElementById('wishlistCount');
            if (countElement) {
                countElement.textContent = this.wishlist.length;
            }
        }

        isInWishlist(watchId) {
            return this.wishlist.some(item => item.id === watchId);
        }

        addWishlistButtons() {
            // Add wishlist icon to nav if not exists
            const navActions = document.querySelector('.nav-actions');
            if (navActions && !document.querySelector('.wishlist-icon')) {
                const wishlistIcon = document.createElement('a');
                wishlistIcon.href = 'wishlist.html';
                wishlistIcon.className = 'wishlist-icon';
                wishlistIcon.innerHTML = `
                    ❤️
                    <span class="wishlist-count" id="wishlistCount">0</span>
                `;
                navActions.insertBefore(wishlistIcon, navActions.firstChild);
            }

            // Add wishlist buttons to each product card
            const productCards = document.querySelectorAll('.product-card');
            
            productCards.forEach(card => {
                // Extract watch data from card
                const watchData = this.extractWatchData(card);
                
                // Check if button already exists
                if (card.querySelector('.wishlist-btn')) return;

                // Create wishlist button
                const wishlistBtn = document.createElement('button');
                wishlistBtn.className = 'wishlist-btn';
                wishlistBtn.innerHTML = this.isInWishlist(watchData.id) ? '❤️' : '🤍';
                wishlistBtn.title = 'Add to Wishlist';
                
                wishlistBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.toggleWishlist(watchData, wishlistBtn);
                });

                // Add button to image container
                const imageContainer = card.querySelector('.product-image-container');
                if (imageContainer) {
                    imageContainer.style.position = 'relative';
                    imageContainer.appendChild(wishlistBtn);
                }
            });
        }

        extractWatchData(card) {
            return {
                id: card.querySelector('.product-name')?.textContent.trim().replace(/\s+/g, '-').toLowerCase() || 
                    'watch-' + Date.now(),
                name: card.querySelector('.product-name')?.textContent.trim() || 'Unknown Watch',
                model: card.querySelector('.product-model')?.textContent.trim() || 'N/A',
                price: card.querySelector('.product-price')?.textContent.trim() || 'Contact for Price',
                image: card.querySelector('.product-image')?.src || 
                       card.querySelector('.product-image-placeholder')?.textContent || 'placeholder.jpg',
                link: card.querySelector('.view-product-btn')?.href || '#'
            };
        }

        toggleWishlist(watch, button) {
            const isInWishlist = this.isInWishlist(watch.id);
            
            if (isInWishlist) {
                // Remove from wishlist
                this.wishlist = this.wishlist.filter(item => item.id !== watch.id);
                button.innerHTML = '🤍';
                this.showNotification('Removed from wishlist');
            } else {
                // Add to wishlist
                this.wishlist.push(watch);
                button.innerHTML = '❤️';
                button.classList.add('added');
                this.showNotification('Added to wishlist! ❤️');
            }
            
            this.saveWishlist();
        }

        updateButtonStates() {
            document.querySelectorAll('.wishlist-btn').forEach(btn => {
                const card = btn.closest('.product-card');
                if (card) {
                    const watchData = this.extractWatchData(card);
                    btn.innerHTML = this.isInWishlist(watchData.id) ? '❤️' : '🤍';
                }
            });
        }

        showNotification(message) {
            // Create notification if doesn't exist
            let notification = document.getElementById('wishlistNotification');
            if (!notification) {
                notification = document.createElement('div');
                notification.id = 'wishlistNotification';
                notification.className = 'wishlist-notification';
                document.body.appendChild(notification);
            }

            notification.textContent = message;
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }
    }

    // Add required CSS for wishlist buttons
    const style = document.createElement('style');
    style.textContent = `
        .wishlist-icon {
            position: relative;
            cursor: pointer;
            font-size: 1.5rem;
            color: var(--gold);
            text-decoration: none;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .wishlist-icon:hover {
            color: var(--bright-gold);
            transform: scale(1.1);
        }

        .wishlist-count {
            position: absolute;
            top: -8px;
            right: -8px;
            background: linear-gradient(135deg, #F4D03F, #CDA434);
            color: #000814;
            font-size: 0.7rem;
            font-weight: 800;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(244, 208, 63, 0.5);
        }

        .wishlist-btn {
            position: absolute;
            top: 20px;
            left: 20px;
            background: rgba(0, 8, 20, 0.85);
            border: 2px solid rgba(205, 164, 52, 0.5);
            color: white;
            width: 45px;
            height: 45px;
            border-radius: 50%;
            font-size: 1.4rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            z-index: 10;
            backdrop-filter: blur(10px);
        }

        .wishlist-btn:hover {
            background: rgba(205, 164, 52, 0.2);
            border-color: var(--bright-gold);
            transform: scale(1.1);
        }

        .wishlist-btn.added {
            animation: heartBeat 0.6s ease;
        }

        @keyframes heartBeat {
            0%, 100% { transform: scale(1); }
            25% { transform: scale(1.3); }
            50% { transform: scale(1.1); }
            75% { transform: scale(1.2); }
        }

        .wishlist-notification {
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #CDA434, #F4D03F);
            color: #000814;
            padding: 1rem 2rem;
            border-radius: 50px;
            font-weight: 700;
            box-shadow: 0 10px 30px rgba(205, 164, 52, 0.5);
            z-index: 9999;
            transform: translateX(400px);
            opacity: 0;
            transition: all 0.5s ease;
            font-size: 0.95rem;
        }

        .wishlist-notification.show {
            transform: translateX(0);
            opacity: 1;
        }

        @media (max-width: 768px) {
            .wishlist-notification {
                bottom: 20px;
                right: 20px;
                left: 20px;
                text-align: center;
                padding: 0.9rem 1.5rem;
                font-size: 0.9rem;
            }

            .wishlist-btn {
                width: 40px;
                height: 40px;
                font-size: 1.2rem;
                top: 15px;
                left: 15px;
            }

            .wishlist-icon {
                font-size: 1.3rem;
            }
        }
    `;
    document.head.appendChild(style);

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            new WishlistIntegration();
        });
    } else {
        new WishlistIntegration();
    }

})();