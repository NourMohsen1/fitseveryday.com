const header = document.querySelector("header");

window.addEventListener ("scroll", function() {
	header.classList.toggle ("sticky", window.scrollY > 0);
});

let menu = document.querySelector('#menu-icon');
let navlist = document.querySelector('.navlist');

menu.onclick = () => {
	menu.classList.toggle('bx-x');
	navlist.classList.toggle('open');
};

window.onscroll = () => {
	menu.classList.remove('bx-x');
	navlist.classList.remove('open');
};

const sr = ScrollReveal ({
	distance: '30px',
	duration: 1000,
	reset: true
})

//product slider//

function scrollSlider(direction) {
  const container = document.getElementById("itemSlider");
  const scrollAmount = container.offsetWidth * 0.1; // scroll half width
  container.scrollBy({
    left: scrollAmount * direction,
    behavior: 'smooth'
  });
}

//product slider//


sr.reveal('.home-text',{delay:280, origin:'bottom'})

sr.reveal('.product,.cta,.new,.brand,.contact',{delay:200, origin:'bottom'})

/* Enhanced lightbox with navigation and size selection */
document.addEventListener('DOMContentLoaded', function() {
  // Get all elements
  const imageContainers = document.querySelectorAll('.image-container');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');
  const closeBtn = document.querySelector('.lightbox-close');
  
  // Variables to track current product and side (front/back)
  let currentImages = [];
  let currentIndex = 0;
  
  // Set up image containers
  imageContainers.forEach(function(container) {
    const frontImg = container.querySelector('.front-img');
    const backImg = container.querySelector('.back-img');
    
    // When clicking on a container, open lightbox with front image
    container.addEventListener('click', function() {
      // Store both front and back image sources
      currentImages = [frontImg.src, backImg.src];
      currentIndex = 0; // Start with front image
      
      // Show the lightbox with front image
      lightboxImg.src = currentImages[currentIndex];
      lightbox.style.display = 'block';
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    });
  });
  
  // Next button - show back image
  nextBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % currentImages.length;
    lightboxImg.src = currentImages[currentIndex];
  });
  
  // Previous button - show front image
  prevBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    lightboxImg.src = currentImages[currentIndex];
  });
  
  // Close lightbox when clicking the close button
  closeBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    lightbox.style.display = 'none';
    document.body.style.overflow = ''; // Restore scrolling
  });
  
  // Close lightbox when clicking outside the image
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
      document.body.style.overflow = ''; // Restore scrolling
    }
  });
  
  // Close lightbox with Escape key
  document.addEventListener('keydown', function(e) {
    if (lightbox.style.display === 'block') {
      if (e.key === 'Escape') {
        lightbox.style.display = 'none';
        document.body.style.overflow = ''; // Restore scrolling
      } else if (e.key === 'ArrowRight') {
        // Same as next button
        currentIndex = (currentIndex + 1) % currentImages.length;
        lightboxImg.src = currentImages[currentIndex];
      } else if (e.key === 'ArrowLeft') {
        // Same as prev button
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        lightboxImg.src = currentImages[currentIndex];
      }
    }
  });

    // Close lightbox when clicking the add to cart button
    const addToCartBtn = document.querySelector('.add-cart');
    if (addToCartBtn) {
      addToCartBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        // You can add cart functionality here if needed
        console.log('Item added to cart');
        // Close the lightbox
        lightbox.style.display = 'none';
        document.body.style.overflow = ''; // Restore scrolling
      });
    }
  
  // Size selection functionality
  function setupSizeButtons() {
    const sizeButtons = document.querySelectorAll('.size-btn');
    
    sizeButtons.forEach(button => {
      button.addEventListener('click', function(e) {
        e.stopPropagation(); // Prevent lightbox from closing
        
        // Remove active class from all buttons
        sizeButtons.forEach(btn => {
          btn.classList.remove('active');
        });
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // You can store the selected size in a variable if needed
        const selectedSize = this.textContent;
        console.log('Selected size:', selectedSize);
      });
    });
  }
  
  // Initialize size buttons when lightbox opens
  function initLightbox() {
    const imageContainers = document.querySelectorAll('.image-container');
    imageContainers.forEach(container => {
      container.addEventListener('click', function() {
        // After lightbox is displayed
        setTimeout(() => {
          setupSizeButtons();
        }, 100);
      });
    });
  }
  
  // Initialize everything
  initLightbox();
});
