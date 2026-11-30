const thumbnails = document.querySelectorAll(".gallery-image");
const displayer = document.getElementById("displayer");
const displayImage = document.getElementById("display-image");
const filterButtons = document.querySelectorAll(".filter-btn");

const images = Array.from(thumbnails);

let currentIndex = 0;
let filteredImages = images;

thumbnails.forEach(function (image) {
    image.addEventListener("click", function () {
        filteredImages = images.filter(function (img) {
            return !img.classList.contains("hidden");
        });

        currentIndex = filteredImages.indexOf(image);

        displayImage.src = image.src;
        displayImage.alt = image.alt;

        displayer.classList.add("active");
    });
});

// Filter images
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        const filter = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        thumbnails.forEach(function (image) {
            if (filter === "all" ||
                image.dataset.category === filter) {
                image.classList.remove("hidden");
            } else {
                image.classList.add("hidden");
            }
        });
    });
});

function changeImage(direction) {

    filteredImages = images.filter(function (img) {
        return !img.classList.contains("hidden");
    });

    if (filteredImages.length === 0) return;

    if (direction === "next") {
        currentIndex = (currentIndex + 1) % filteredImages.length;
    } else {
        currentIndex = (currentIndex - 1 + filteredImages.length)
            % filteredImages.length;
    }

    displayImage.classList.remove("slide-next", "slide-previous");

    // Restart animation
    void displayImage.offsetWidth;

    displayImage.src = filteredImages[currentIndex].src;
    displayImage.alt = filteredImages[currentIndex].alt;

    displayImage.classList.add(
        direction === "next" ? "slide-next" : "slide-previous"
    );
}

function nextImage() {
    changeImage("next");
}

function previousImage() {
    changeImage("previous");
}

// Close displayer
function closeDisplayer() {
    displayer.classList.remove("active");
    displayImage.src = "";
    displayImage.classList.remove("slide-next", "slide-previous");
}

// Close when clicking outside the image
displayer.addEventListener("click", function (event) {
    if (event.target === displayer) {
        closeDisplayer();
    }
});

document.addEventListener("keydown", function (event) {
    if (!displayer.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeDisplayer();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }
});