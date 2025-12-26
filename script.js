/**
 * Industrial Pump Manufacturer Website - JavaScript
 * Handles mobile navigation, form submissions, filtering, and search functionality
 */

// ============================================
// Mobile Navigation Menu Toggle
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInside = navMenu.contains(event.target) || menuToggle.contains(event.target);
            if (!isClickInside && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }

    // ============================================
    // Product Filter Functionality (Products Page)
    // ============================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productItems = document.querySelectorAll('.product-item');

    if (filterButtons.length > 0 && productItems.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');

                const filterValue = this.getAttribute('data-filter');

                productItems.forEach(item => {
                    if (filterValue === 'all') {
                        item.style.display = 'block';
                    } else {
                        const industries = item.getAttribute('data-industry');
                        if (industries && industries.includes(filterValue)) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    }
                });
            });
        });
    }

    // ============================================
    // Blog Search and Filter Functionality
    // ============================================
    const blogTags = document.querySelectorAll('.blog-tags .tag');
    const blogCards = document.querySelectorAll('.blog-card');
    const blogSearchInput = document.getElementById('blogSearch');
    const noResultsMessage = document.getElementById('noResults');

    let currentCategory = 'all';
    let currentSearchTerm = '';

    // Category filter
    if (blogTags.length > 0) {
        blogTags.forEach(tag => {
            tag.addEventListener('click', function() {
                // Remove active class from all tags
                blogTags.forEach(t => t.classList.remove('active'));
                // Add active class to clicked tag
                this.classList.add('active');

                currentCategory = this.getAttribute('data-category');
                filterBlogs();
            });
        });
    }

    // Search functionality
    if (blogSearchInput) {
        blogSearchInput.addEventListener('input', function() {
            currentSearchTerm = this.value.toLowerCase().trim();
            filterBlogs();
        });

        // Allow Enter key to trigger search
        blogSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                filterBlogs();
            }
        });
    }

    // Filter blogs based on category and search term
    function filterBlogs() {
        let visibleCount = 0;

        blogCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const cardTitle = card.getAttribute('data-title').toLowerCase();
            const cardText = card.textContent.toLowerCase();

            const matchesCategory = currentCategory === 'all' || cardCategory === currentCategory;
            const matchesSearch = currentSearchTerm === '' || 
                                 cardTitle.includes(currentSearchTerm) || 
                                 cardText.includes(currentSearchTerm);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Show/hide no results message
        if (noResultsMessage) {
            if (visibleCount === 0) {
                noResultsMessage.style.display = 'block';
                if (document.querySelector('.blog-preview')) {
                    document.querySelector('.blog-preview').style.display = 'none';
                }
            } else {
                noResultsMessage.style.display = 'none';
                if (document.querySelector('.blog-preview')) {
                    document.querySelector('.blog-preview').style.display = 'grid';
                }
            }
        }
    }

    // ============================================
    // Smooth Scrolling for Anchor Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            // Only prevent default if it's not just "#"
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// ============================================
// Contact Form Handling
// ============================================
function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formMessage = document.getElementById('formMessage');
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        company: document.getElementById('company').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    // Basic validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }

    // Simulate form submission (in production, this would send to a server)
    showFormMessage('Thank you for your message! We will get back to you soon.', 'success');
    
    // Reset form
    form.reset();

    // In a real application, you would send the data to your server:
    /*
    fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        showFormMessage('Thank you for your message! We will get back to you soon.', 'success');
        form.reset();
    })
    .catch(error => {
        showFormMessage('Sorry, there was an error sending your message. Please try again.', 'error');
    });
    */
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.style.display = 'block';
        
        // Set color based on type
        if (type === 'success') {
            formMessage.style.backgroundColor = '#d4edda';
            formMessage.style.color = '#155724';
            formMessage.style.border = '1px solid #c3e6cb';
        } else {
            formMessage.style.backgroundColor = '#f8d7da';
            formMessage.style.color = '#721c24';
            formMessage.style.border = '1px solid #f5c6cb';
        }

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}

// ============================================
// Blog Search Function (called from HTML onclick)
// ============================================
function searchBlogs() {
    const searchInput = document.getElementById('blogSearch');
    if (searchInput) {
        const searchTerm = searchInput.value.toLowerCase().trim();
        currentSearchTerm = searchTerm;
        
        // Trigger the filter function
        const blogCards = document.querySelectorAll('.blog-card');
        const noResultsMessage = document.getElementById('noResults');
        let visibleCount = 0;

        blogCards.forEach(card => {
            const cardTitle = card.getAttribute('data-title').toLowerCase();
            const cardText = card.textContent.toLowerCase();
            const cardCategory = card.getAttribute('data-category');
            
            const activeTag = document.querySelector('.blog-tags .tag.active');
            const activeCategory = activeTag ? activeTag.getAttribute('data-category') : 'all';

            const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;
            const matchesSearch = searchTerm === '' || 
                                 cardTitle.includes(searchTerm) || 
                                 cardText.includes(searchTerm);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (noResultsMessage) {
            if (visibleCount === 0) {
                noResultsMessage.style.display = 'block';
                if (document.querySelector('.blog-preview')) {
                    document.querySelector('.blog-preview').style.display = 'none';
                }
            } else {
                noResultsMessage.style.display = 'none';
                if (document.querySelector('.blog-preview')) {
                    document.querySelector('.blog-preview').style.display = 'grid';
                }
            }
        }
    }
}

// ============================================
// Initialize on page load
// ============================================
window.addEventListener('load', function() {
    // Add any initialization code here
    console.log('Jay Industries website loaded successfully');
});

/* ===============================
   Sticky Header Scroll Effect
================================ */
const header = document.getElementById("mainHeader");

window.addEventListener("scroll", () => {
  if (window.scrollY > 120) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

/* ===== Hero Zoom on Scroll ===== */
const heroSection = document.querySelector(".hero-section");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    heroSection.classList.add("scrolled");
  } else {
    heroSection.classList.remove("scrolled");
  }
});

// ===== Premium Cursor Movement =====
const cursor = document.querySelector(".custom-cursor");

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function smoothCursor() {
  cursorX += (mouseX - cursorX) * 0.12;
  cursorY += (mouseY - cursorY) * 0.12;

  cursor.style.left = cursorX + "px";
  cursor.style.top = cursorY + "px";

  requestAnimationFrame(smoothCursor);
}

smoothCursor();


