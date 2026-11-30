
const thumbnails = document.querySelectorAll(".gallery-image")
const displayer = document.getElementById("displayer")
const displayImage = document.getElementById("display-image")

const images = [
    "images/image1.png",
    "images/image2.png",
    "images/image3.jpg",
    "images/image4.png",
]

thumbnails.forEach(function (image) {
    image.addEventListener("click", function () {
        displayImage.src = image.src
        displayImage.alt = image.alt

        displayer.classList.add("active")
    })
})

function closeDisplayer() {
    displayer.classList.remove("active")
    displayImage.src = ""
}

function nextImage(){
    const currentIndex = images.indexOf(displayImage.src)
    const nextIndex = (currentIndex + 1) % images.length
    displayImage.src = images[nextIndex]
}

function previousImage(){
    const currentIndex = images.indexOf(displayImage.src)
    const previousIndex = (currentIndex - 1 + images.length) % images.length
    displayImage.src = images[previousIndex]
}

displayer.addEventListener("click", function (event) {
    if (event.target === displayer) {
        closeDisplayer()
    }
})

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeDisplayer()
    }
})
