
const thumbnails = document.querySelectorAll(".gallery-image");
const displayer = document.getElementById("displayer");
const displayImage = document.getElementById("display-image");

thumbnails.forEach(function (image) {
    image.addEventListener("click", function () {
        displayImage.src = image.src;
        displayImage.alt = image.alt;

        displayer.classList.add("active");
    });
});

function closeDisplayer() {
    displayer.classList.remove("active");
    displayImage.src = "";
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
