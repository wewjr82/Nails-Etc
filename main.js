document.addEventListener('DOMContentLoaded', () => {
    // Mobile Responsive Menu Toggle Handle Logic
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // Check current styling status state
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = '#ffffff';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
            }
        });
    }

    // Dynamic horizontal smooth scroll interaction refinement helper for the service grid view
    const servicesGrid = document.querySelector('.services-grid');
    let isDown = false;
    let startX;
    let scrollLeft;

    if (servicesGrid) {
        servicesGrid.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - servicesGrid.offsetLeft;
            scrollLeft = servicesGrid.scrollLeft;
        });
        servicesGrid.addEventListener('mouseleave', () => {
            isDown = false;
        });
        servicesGrid.addEventListener('mouseup', () => {
            isDown = false;
        });
        servicesGrid.addEventListener('mousemove', (e) => {
            if(!isDown) return;
            e.preventDefault();
            const x = e.pageX - servicesGrid.offsetLeft;
            const walk = (x - startX) * 2; // Scroll scale factor velocity speed
            servicesGrid.scrollLeft = scrollLeft - walk;
        });
    }
});


// Gallery Expand / Collapse Logic
const toggleBtn = document.getElementById('toggle-gallery-btn');
const hiddenItems = document.querySelectorAll('.gallery-item.hidden');

if (toggleBtn && hiddenItems.length > 0) {
    toggleBtn.addEventListener('click', () => {
        const isExpanding = toggleBtn.textContent === 'View More';
        
        hiddenItems.forEach(item => {
            if (isExpanding) {
                item.classList.add('fade-in');
            } else {
                item.classList.remove('fade-in');
            }
        });

        // Toggle button text display state
        toggleBtn.textContent = isExpanding ? 'View Less' : 'View More';
        
        // Optional smooth scroll focus adjustment back to the top of the gallery when collapsing
        if (!isExpanding) {
            document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
        }
    });
}