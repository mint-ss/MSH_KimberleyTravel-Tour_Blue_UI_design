// Hero Section rotation
const heroSection = document.getElementById('heroSection');
const heading = document.getElementById('heading');
const ppppp = document.getElementById('paragraph');

// Replace these with your actual image URLs
const backgrounds = [
    'url("Img/bagan.jpg")',
    'url("Img/mountain.jpg")',
    'url("Img/ocean.jpg")'
];

const headings = [
    'BAGAN',
    'TAUNGGYI',
    'NGAPALI'
];

const paras = [
    'Mandalay Division , Myanmar',
    'Shan State , Myanmar',
    'Rakhine State , Myanmar'
];

let currentIndex = 0;

// Set initial background
heroSection.style.backgroundImage = backgrounds[currentIndex];
heading.innerHTML = headings[currentIndex];
ppppp.innerHTML = paras[currentIndex];

// Automatic background rotation
setInterval(() => {
    currentIndex = (currentIndex + 1) % backgrounds.length;
    heroSection.style.backgroundImage = backgrounds[currentIndex];
    heading.innerHTML = headings[currentIndex];
    ppppp.innerHTML = paras[currentIndex];
}, 10000); // every 10 seconds

// Manual controls
function nextImage() {
    currentIndex = (currentIndex + 1) % backgrounds.length;
    heroSection.style.backgroundImage = backgrounds[currentIndex];
    heading.innerHTML = headings[currentIndex];
    ppppp.innerHTML = paras[currentIndex];
}

function prevImage() {
    currentIndex = (currentIndex - 1 + backgrounds.length) % backgrounds.length;
    heroSection.style.backgroundImage = backgrounds[currentIndex];
    heading.innerHTML = headings[currentIndex];
    ppppp.innerHTML = paras[currentIndex];
}


// top-destionations
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.cardo');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.width = '270px';
            card.style.height = '350px';
            card.style.transform = 'translateY(-25px)';

        });

        card.addEventListener('mouseleave', () => {
            card.style.width = '110px';
            card.style.height = '300px';
            card.style.transform = 'translateY(0)';

        });
    });
});



// 5. Booking Form - Explore Packages vs. Customize Your Trip (Image 2 & 3)
const explorePackageBtn = document.querySelector('.search-options button:nth-child(1)');
const customizeTripBtn = document.querySelector('.search-options button:nth-child(2)');
const exploreForm = document.querySelector('.booking-form-container .form-inputs');
const customizeForm = document.querySelector('.booking-form-container .customize-form-inputs');
const bookingTabs = document.querySelector('.booking-form-container .tabs');
const promoCodeInput = document.querySelector('.booking-form-container .promo-code');
const searchButton = document.querySelector('.booking-form-container .search-btn');

if (explorePackageBtn && customizeTripBtn && exploreForm && customizeForm) {
    explorePackageBtn.addEventListener('click', () => {
        explorePackageBtn.classList.add('active');
        customizeTripBtn.classList.remove('active');
        exploreForm.style.display = 'grid'; // Show as grid
        customizeForm.style.display = 'none'; // Hide
        bookingTabs.style.display = 'flex'; // Show tabs
        if (promoCodeInput) promoCodeInput.style.display = 'block';
        if (searchButton) searchButton.style.display = 'block';

    });

    customizeTripBtn.addEventListener('click', () => {
        customizeTripBtn.classList.add('active');
        explorePackageBtn.classList.remove('active');
        exploreForm.style.display = 'none'; // Hide
        customizeForm.style.display = 'grid'; // Show as grid
        bookingTabs.style.display = 'none'; // Hide tabs
        if (promoCodeInput) promoCodeInput.style.display = 'none';
        if (searchButton) searchButton.style.display = 'none';

    });
}

// Initialize the correct form on page load
explorePackageBtn.click(); // Default to "Explore Our Packages"


