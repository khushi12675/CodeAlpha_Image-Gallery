const images = document.querySelectorAll('.gallery-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const caption = document.getElementById('caption');

let currentIndex = 0;

//Open Lightbox
images.forEach((img, index) => {

    img.addEventListener('click', () => {

        lightbox.style.display = 'block';
        lightboxImg.src = img.src;
        caption.innerText = img.alt;

        currentIndex = index;
    })

});

//Close Lightbox
document.getElementById('close').onclick = () => {
    lightbox.style.display = 'none';
};

//Next Button
document.getElementById('next').onclick = () => {

    currentIndex = (currentIndex + 1) %
    images.length;

    lightboxImg.src = images[currentIndex].src;
    caption.innerText = images[currentIndex].alt;
};

//Prev Button
document.getElementById('prev').onclick = () => {

    currentIndex = (currentIndex - 1 +
        images.length) % images.length;

        lightboxImg.src = images[currentIndex].src;
        caption.innerText = images[currentIndex].alt;
};

//Filter Function
function filterImages(category) {

    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {

        if (category === 'all') {
            card.style.display= 'block';
        }
        else if (card.classList.contains(category)) {
            card.style.display = 'block';
        }
        else {
            card.style.display = 'none';
        }

    });
}