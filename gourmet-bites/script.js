document.addEventListener('DOMContentLoaded', () => {
    // 1. Populate Config Data using textContent securely
    if (typeof config !== 'undefined') {
        // Restaurant Name
        const logoEl = document.getElementById('restaurant-logo');
        if (logoEl) {
            logoEl.textContent = '';
            const mainText = document.createTextNode(config.restaurantName.split(' ')[0] + ' ');
            logoEl.appendChild(mainText);
            const spanEl = document.createElement('span');
            spanEl.textContent = config.restaurantName.split(' ').slice(1).join(' ') || 'BITES';
            logoEl.appendChild(spanEl);
        }

        const aboutNameEl = document.getElementById('about-name');
        if (aboutNameEl) {
            aboutNameEl.textContent = config.restaurantName;
        }

        const footerNameEl = document.getElementById('footer-name');
        if (footerNameEl) {
            footerNameEl.textContent = config.restaurantName + ' Restaurant';
        }

        // WhatsApp links update across all buttons
        const waLinks = document.querySelectorAll('.wa-link');
        waLinks.forEach(link => {
            link.href = `https://wa.me/${config.whatsappNumber}`;
        });

        // Contact Info
        const contactAddress = document.getElementById('contact-address');
        if (contactAddress) {
            contactAddress.textContent = '';
            const addressParts = config.address.split(',');
            addressParts.forEach((part, index) => {
                contactAddress.appendChild(document.createTextNode(part.trim()));
                if (index < addressParts.length - 1) {
                    contactAddress.appendChild(document.createElement('br'));
                }
            });
        }

        const contactPhone = document.getElementById('contact-phone');
        if (contactPhone) {
            contactPhone.textContent = config.phoneNumber;
        }

        const contactHours = document.getElementById('contact-hours');
        if (contactHours && config.openingHours) {
            contactHours.innerHTML = ''; // safe clearing for container
            config.openingHours.forEach(hour => {
                const p = document.createElement('p');
                p.textContent = hour;
                contactHours.appendChild(p);
            });
        }

        // Menu items population
        const menuGrid = document.getElementById('menu-grid');
        if (menuGrid && config.menuItems) {
            menuGrid.innerHTML = '';
            config.menuItems.forEach(item => {
                const card = document.createElement('div');
                card.className = 'menu-card';

                const imgWrapper = document.createElement('div');
                imgWrapper.className = 'menu-card-img';
                const img = document.createElement('img');
                // Use a default culinary placeholder if image not specified
                img.src = item.image || 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800';
                img.alt = item.name;
                imgWrapper.appendChild(img);

                const content = document.createElement('div');
                content.className = 'menu-card-content';

                const h3 = document.createElement('h3');
                h3.textContent = item.name;

                const p = document.createElement('p');
                p.textContent = item.description;

                const span = document.createElement('span');
                span.className = 'price';
                span.textContent = item.price;

                content.appendChild(h3);
                content.appendChild(p);
                content.appendChild(span);

                card.appendChild(imgWrapper);
                card.appendChild(content);

                menuGrid.appendChild(card);
            });
        }

        // Google Maps Embed
        const mapContainer = document.getElementById('map-container');
        if (mapContainer) {
            mapContainer.innerHTML = '';
            const iframe = document.createElement('iframe');
            iframe.title = 'Restaurant Location Map';
            iframe.width = '100%';
            iframe.height = '100%';
            iframe.style.border = '0';
            iframe.style.minHeight = '400px';
            iframe.style.borderRadius = '8px';
            iframe.loading = 'lazy';
            iframe.referrerPolicy = 'no-referrer-when-downgrade';
            const encodedAddress = encodeURIComponent(config.mapAddress || config.address);
            iframe.src = `https://www.google.com/maps/embed/v1/place?key=AIzaSyA_DemoKeyPlaceholderForTemplateCustomization&q=${encodedAddress}`;
            // Fallback to standard Google Maps search embed if API key is not replaced
            // Alternatively use standard embed: https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed
            iframe.src = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
            mapContainer.appendChild(iframe);
        }

        // Footer Year
        const footerYear = document.getElementById('footer-year');
        if (footerYear) {
            footerYear.textContent = new Date().getFullYear();
        }
    }

    const navbar = document.getElementById('navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close Mobile Menu on Link Click
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks) {
                navLinks.classList.remove('active');
            }
            if (menuToggle) {
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });

    // Smooth Scroll Reveal Effect
    const revealElements = document.querySelectorAll('.menu-card, .review-item, .about-text, .about-img');

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight / 5 * 4;

        revealElements.forEach(el => {
            const top = el.getBoundingClientRect().top;

            if (top < triggerBottom) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial styles for scroll reveal
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load
});
