document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menu-toggle');
    const closeMenu = document.getElementById('close-menu');
    const sidebarMenu = document.getElementById('sidebar-menu');
    const heroSlider = document.getElementById('hero-slider');
    
    // --- Sidebar Menu Functionality ---
    
    // Open Sidebar
    menuToggle.addEventListener('click', () => {
        sidebarMenu.classList.add('open');
    });

    // Close Sidebar
    closeMenu.addEventListener('click', () => {
        sidebarMenu.classList.remove('open');
    });

    // Close Sidebar when clicking outside (optional: not fully implemented here for simplicity)
    
    // --- Hero Slider Functionality ---
    
    const slides = [
        { title: "Discover Your Journey", text: "Book your ride anytime, anywhere.", imageClass: "slide-1" },
        { title: "Bike Rides for Quick Trips", text: "Beat the traffic with Raahi Bike.", imageClass: "slide-2" },
        { title: "Parcel Delivery Made Easy", text: "Send and receive packages instantly.", imageClass: "slide-3" },
        { title: "Affordable Auto Rides", text: "Local travel at the best prices.", imageClass: "slide-4" },
        { title: "Group & Event Bookings", text: "Book for Marriages, Parties, and more.", imageClass: "slide-5" }
    ];

    let currentSlide = 0;

    // Dynamically create the slide HTML
    slides.forEach(slide => {
        const slideDiv = document.createElement('div');
        slideDiv.className = `slide ${slide.imageClass}`;
        slideDiv.innerHTML = `
            <div class="slide-content">
                <h1>${slide.title}</h1>
                <p>${slide.text}</p>
            </div>
        `;
        heroSlider.appendChild(slideDiv);
    });

    function showNextSlide() {
        // Move to the next slide
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Calculate the translation distance (e.g., 0%, -20%, -40%, etc.)
        const translateValue = -currentSlide * 20; // 20% width per slide
        
        // Apply the transformation
        heroSlider.style.transform = translateX(`${translateValue}%`);
    }

    // Change slide every 5 seconds (5000 milliseconds)
    setInterval(showNextSlide, 5000); 

});