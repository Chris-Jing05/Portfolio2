document.addEventListener("DOMContentLoaded", function () {
    let slides = document.querySelectorAll(".galleryContainer img");
    let currentIndex = 0;
    const intervalTime = 2000; // 2 seconds

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.display = i === index ? "block" : "none";
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    // Initialize first slide
    showSlide(currentIndex);

    // Auto switch slides
    setInterval(nextSlide, intervalTime);
});


