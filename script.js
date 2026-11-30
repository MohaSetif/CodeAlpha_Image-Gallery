const thumbnails = document.querySelectorAll(".gallery-image");
const displayer = document.getElementById("displayer");
const displayImage = document.getElementById("display-image");

const images = [
    "images/image1.png",
    "images/image2.png",
    "images/image3.jpg",
    "images/image4.png",
];

let currentIndex = 0;

thumbnails.forEach(function (image, index) {
    image.addEventListener("click", function () {
        currentIndex = index;

        displayImage.src = images[currentIndex];
        displayImage.alt = image.alt;

        displayer.classList.add("active");
    });
});

function closeDisplayer() {
    displayer.classList.remove("active");
    displayImage.src = "";
}

function changeImage(direction) {
    if (direction === "next") {
        currentIndex = (currentIndex + 1) % images.length;
    } else {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
    }

    displayImage.classList.remove("slide-next", "slide-previous");

    // Restart animation
    void displayImage.offsetWidth;

    displayImage.src = images[currentIndex];
    displayImage.alt = `Image ${currentIndex + 1}`;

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

displayer.addEventListener("click", function (event) {
    if (event.target === displayer) {
        closeDisplayer();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeDisplayer();
    }
});