// Initialize Icons globally
lucide.createIcons();

// Single Page Routing Core
function showPage(pageId) {
    // Hide all major main views
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Mount targeted page layer
    const targetElement = document.getElementById(pageId);
    if(targetElement) {
        targetElement.classList.add('active');
    }
    
    // Snap smooth window layout back to top index
    window.scrollTo({ top: 0, behavior: 'smooth' });
}