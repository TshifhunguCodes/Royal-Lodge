// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    mobileMenuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.padding = '10px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.padding = '15px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Don't prevent default for gallery page link
            if (href === 'gallery.html') return;
            
            e.preventDefault();
            
            const targetId = href;
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Room card animation on scroll
    const roomCards = document.querySelectorAll('.room-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    roomCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
    // Room data for modal
    const roomData = {
        standard: {
            title: 'Standard Room',
            price: 'R850',
            description: 'Our Standard Room offers comfortable and affordable accommodation with all essential amenities for a pleasant stay. Perfect for solo travelers or couples.',
            features: [
                { icon: 'fas fa-user', text: '1-2 Guests' },
                { icon: 'fas fa-bed', text: 'Queen Size Bed' },
                { icon: 'fas fa-expand', text: '25 m² Room Size' },
                { icon: 'fas fa-tv', text: 'Flat-screen TV' },
                { icon: 'fas fa-snowflake', text: 'Air Conditioning' },
                { icon: 'fas fa-wifi', text: 'Free WiFi' }
            ],
            amenities: [
                { icon: 'fas fa-coffee', text: 'Tea/Coffee Maker' },
                { icon: 'fas fa-shower', text: 'Ensuite Bathroom' },
                { icon: 'fas fa-tshirt', text: 'Daily Housekeeping' },
                { icon: 'fas fa-lock', text: 'Safe Deposit Box' }
            ],
            images: [
                'images/r1jpg.jpg',
                'images/bath1.jpg',
                'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
            ]
        },
        deluxe: {
            title: 'Deluxe Suite',
            price: 'R1,250',
            description: 'Experience luxury in our Deluxe Suite, featuring a spacious layout, premium amenities, and a private balcony with beautiful views of the surroundings.',
            features: [
                { icon: 'fas fa-user', text: '2-4 Guests' },
                { icon: 'fas fa-bed', text: 'King Size Bed' },
                { icon: 'fas fa-expand', text: '40 m² Room Size' },
                { icon: 'fas fa-umbrella-beach', text: 'Private Balcony' },
                { icon: 'fas fa-couch', text: 'Sitting Area' },
                { icon: 'fas fa-wine-glass-alt', text: 'Mini Bar' }
            ],
            amenities: [
                { icon: 'fas fa-bath', text: 'Premium Bath Amenities' },
                { icon: 'fas fa-robe', text: 'Bathrobes & Slippers' },
                { icon: 'fas fa-desktop', text: 'Work Desk' },
                { icon: 'fas fa-concierge-bell', text: '24/7 Room Service' }
            ],
            images: [
                'images/r2.jpg',
                'images/bath2.jpg',
                'imaages/fridge.jpg'
            ]
        },
        family: {
            title: 'Family Suite',
            price: 'R1,800',
            description: 'Our Family Suite is perfect for families or groups, featuring separate sleeping and living areas, multiple beds, and extra space for comfort.',
            features: [
                { icon: 'fas fa-user', text: '4-6 Guests' },
                { icon: 'fas fa-bed', text: 'Multiple Beds' },
                { icon: 'fas fa-expand', text: '60 m² Suite Size' },
                { icon: 'fas fa-couch', text: 'Living Area' },
                { icon: 'fas fa-utensils', text: 'Dining Table' },
                { icon: 'fas fa-tv', text: 'Two TVs' }
            ],
            amenities: [
                { icon: 'fas fa-kitchen-set', text: 'Kitchenette' },
                { icon: 'fas fa-sink', text: 'Double Vanity' },
                { icon: 'fas fa-suitcase-rolling', text: 'Extra Storage' },
                { icon: 'fas fa-child', text: 'Family-Friendly' }
            ],
            images: [
                'images/r2.jpg',
                'images/bath1.jpg',
                'images/bath2.jpg',
                'images/fridge.jpg',
                'images/r7.jpg'
            ]
        }
    };
    
    // Room modal functionality
    const roomModal = document.getElementById('roomModal');
    const viewDetailsButtons = document.querySelectorAll('.view-details');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    const bookThisRoomButtons = document.querySelectorAll('.book-this-room');
    
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const roomCard = this.closest('.room-card');
            const roomType = roomCard.getAttribute('data-room');
            openRoomModal(roomType);
        });
    });
    
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            roomModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });
    
    bookThisRoomButtons.forEach(button => {
        button.addEventListener('click', function() {
            roomModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            
            // Scroll to booking form
            document.getElementById('booking').scrollIntoView({
                behavior: 'smooth'
            });
            
            // Set room type in booking form
            const roomType = document.querySelector('.modal-body').getAttribute('data-room-type');
            document.getElementById('roomType').value = roomType;
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === roomModal) {
            roomModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    function openRoomModal(roomType) {
        const room = roomData[roomType];
        if (!room) return;
        
        // Set room data in modal
        document.getElementById('modalRoomTitle').textContent = room.title;
        document.getElementById('modalRoomPrice').textContent = room.price;
        document.getElementById('modalRoomDescription').textContent = room.description;
        
        // Set room features
        const featuresContainer = document.getElementById('modalRoomFeatures');
        featuresContainer.innerHTML = '';
        room.features.forEach(feature => {
            const featureItem = document.createElement('div');
            featureItem.className = 'feature-item';
            featureItem.innerHTML = `<i class="${feature.icon}"></i> <span>${feature.text}</span>`;
            featuresContainer.appendChild(featureItem);
        });
        
        // Set room amenities
        const amenitiesContainer = document.getElementById('modalRoomAmenities');
        amenitiesContainer.innerHTML = '';
        room.amenities.forEach(amenity => {
            const amenityItem = document.createElement('div');
            amenityItem.className = 'amenity-item-modal';
            amenityItem.innerHTML = `<i class="${amenity.icon}"></i> <span>${amenity.text}</span>`;
            amenitiesContainer.appendChild(amenityItem);
        });
        
        // Set room images
        const mainImage = document.getElementById('modalMainImage');
        mainImage.src = room.images[0];
        
        const thumbs = document.querySelectorAll('.gallery-thumbs .thumb');
        thumbs.forEach((thumb, index) => {
            const img = thumb.querySelector('img');
            img.src = room.images[index];
            
            // Add click event to thumbnails
            thumb.addEventListener('click', function() {
                // Remove active class from all thumbs
                thumbs.forEach(t => t.classList.remove('active'));
                // Add active class to clicked thumb
                this.classList.add('active');
                // Change main image
                mainImage.src = this.querySelector('img').src;
            });
        });
        
        // Set room type for booking form
        document.querySelector('.modal-body').setAttribute('data-room-type', roomType);
        
        // Show modal
        roomModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    // Booking form submission
    const bookingForm = document.getElementById('bookingForm');
    const successModal = document.getElementById('successModal');
    const closeSuccessButtons = document.querySelectorAll('.close-success');
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic form validation
        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        const roomType = document.getElementById('roomType').value;
        const guests = document.getElementById('guests').value;
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        
        if (!checkin || !checkout || !roomType || !guests || !name || !email || !phone) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // In a real application, you would send this data to a server
        console.log('Booking submitted:', {
            checkin, checkout, roomType, guests, name, email, phone
        });
        
        // Show success modal
        successModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Reset form
        bookingForm.reset();
    });
    
    closeSuccessButtons.forEach(button => {
        button.addEventListener('click', function() {
            successModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic form validation
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const subject = document.getElementById('contactSubject').value;
        const message = document.getElementById('contactMessage').value;
        
        if (!name || !email || !subject || !message) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // In a real application, you would send this data to a server
        console.log('Contact form submitted:', {
            name, email, subject, message
        });
        
        // Show success modal with custom message
        document.getElementById('successMessage').textContent = 'Thank you for your message! We will get back to you as soon as possible.';
        successModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Reset form
        contactForm.reset();
    });
    
    // Update active nav link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}` || 
                (currentSection === 'home' && link.getAttribute('href') === '#') ||
                (currentSection === 'home' && link.getAttribute('href') === 'index.html')) {
                link.classList.add('active');
            }
        });
    }
    
    // Initialize
    updateActiveNavLink();
    
    console.log('Royal Lodge website loaded successfully');
});