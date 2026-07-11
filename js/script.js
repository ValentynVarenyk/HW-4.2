// Завдання 1
const slider = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

const changeSize = _.debounce(() => {
    image.style.width = slider.value * 3 + "px";
}, 100);

slider.addEventListener("input", changeSize);


// Завдання 2
const box = document.getElementById("box");

const moveBox = _.debounce((event) => {
    box.style.left = event.clientX + "px";
    box.style.top = event.clientY + "px";
}, 100);

document.addEventListener("mousemove", moveBox);