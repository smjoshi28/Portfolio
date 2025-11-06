// Advanced JavaScript for Interactive Resume Website

class ResumeApp {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.visitorCount = parseInt(localStorage.getItem('visitorCount')) || 1247;
        this.init();
    }

    init() {
        this.setupTheme();
        this.setupLoadingScreen();
        this.setupNavigation();
        this.setupScrollEffects();
        this.setupAnimations();
        this.setupEventListeners();
        this.updateVisitorCount();
    }

    // Theme Management
    setupTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        this.updateThemeButton();
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
        this.updateThemeButton();
    }

    updateThemeButton() {
        const themeBtn = document.getElementById('theme-toggle');
        const icon = themeBtn.querySelector('i');
        icon.className = this.currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }

    // Loading Screen
    setupLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 1500);
    }

    // Navigation
    setupNavigation() {
        this.setupMobileMenu();
        this.setupSmoothScroll();
    }

    setupMobileMenu() {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');

        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });

            // Close mobile menu when clicking on links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                });
            });
        }
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Scroll Effects
    setupScrollEffects() {
        this.setupNavbarScroll();
        this.setupBackToTop();
        this.setupScrollAnimations();
    }

    setupNavbarScroll() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.style.background = this.currentTheme === 'dark' 
                    ? 'rgba(17, 24, 39, 0.95)' 
                    : 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.background = this.currentTheme === 'dark'
                    ? 'rgba(17, 24, 39, 0.95)'
                    : 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            }

            // Hide/show navbar on scroll
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            lastScrollY = window.scrollY;
        });
    }

    setupBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        if (!backToTopBtn) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe all sections for animation
        document.querySelectorAll('.section, .project-card, .skill-category').forEach(el => {
            observer.observe(el);
        });
    }

    // Animations
    setupAnimations() {
        this.animateCounters();
        this.setupFloatingClouds();
    }

    animateCounters() {
        const projectCount = document.getElementById('project-count');
        const certCount = document.getElementById('cert-count');
        const visitorCount = document.getElementById('visitor-count');

        if (projectCount) this.animateValue(projectCount, 0, 3, 2000);
        if (certCount) this.animateValue(certCount, 0, 2, 2000);
        if (visitorCount) this.animateValue(visitorCount, 0, this.visitorCount, 2500);
    }

    animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    setupFloatingClouds() {
        const clouds = document.querySelectorAll('.cloud');
        clouds.forEach((cloud, index) => {
            cloud.style.animationDelay = `${index * 1.5}s`;
        });
    }

    // Visitor Counter
    updateVisitorCount() {
        this.visitorCount += 1;
        localStorage.setItem('visitorCount', this.visitorCount.toString());
        
        // In a real application, you would send this to your backend
        console.log(`Visitor count: ${this.visitorCount}`);
        
        // Update the display
        const visitorCountElement = document.getElementById('visitor-count');
        if (visitorCountElement) {
            visitorCountElement.textContent = this.visitorCount.toLocaleString();
        }
    }

    // Project Details
    showProjectDetails(projectId) {
        // This would typically show a modal with more project details
        const projectTitles = {
            'project1': 'Serverless User Management System',
            'project2': 'Automated Static Website Hosting', 
            'project3': 'AI Document Processing Web App'
        };
        
        const title = projectTitles[projectId] || projectId;
        alert(`More details coming soon for ${title}! 🚀\n\nThis would open a detailed project modal with code samples, architecture diagrams, and live demo links.`);
    }

    // Event Listeners
    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // Download resume
        const downloadResume = document.getElementById('download-resume');
        if (downloadResume) {
            downloadResume.addEventListener('click', (e) => {
                e.preventDefault();
                this.downloadResume();
            });
        }

        // Project detail buttons
        document.querySelectorAll('.view-project-details').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const projectId = e.target.closest('.view-project-details').getAttribute('data-project');
                this.showProjectDetails(projectId);
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'k') {
                e.preventDefault();
                this.toggleTheme();
            }
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            const navMenu = document.getElementById('nav-menu');
            const navToggle = document.getElementById('nav-toggle');
            
            if (navMenu && navMenu.classList.contains('active') && 
                !e.target.closest('.nav-menu') && 
                !e.target.closest('.nav-toggle')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }

    downloadResume() {
        // In a real implementation, this would download the PDF resume
        alert('Download feature would be implemented here! 📄\n\nIn a real application, this would trigger a PDF download of your resume.');
        // Example: window.open('path/to/resume.pdf', '_blank');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ResumeApp();
});

// Add error handling for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', () => {
            console.warn('Image failed to load:', img.src);
        });
    });
});

// Performance monitoring (optional)
if ('performance' in window) {
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    });
}