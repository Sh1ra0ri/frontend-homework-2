const title1 = document.querySelector(".task-1__title");
const button1 = document.querySelector(".task-1__button");

button1.addEventListener("click", function () {
  if (title1.style.display === "none") {
    title1.style.display = "block";
  } else {
    title1.style.display = "none";
  }
});


const text2 = document.querySelector(".task-2__text");
const button2 = document.querySelector(".task-2__button");

button2.addEventListener("click", function () {
  text2.style.color = "blue";
});

const title3 = document.querySelector(".task-3__title");
const button3 = document.querySelector(".task-3__button");

button3.addEventListener("click", function () {
  title3.textContent = "Привет, мир!";
});

const descriptions4 = document.querySelectorAll(".task-4 .description");

descriptions4.forEach(function (description) {
  description.textContent = "Измененный текст";
});

const descriptions5 = document.querySelectorAll(".task-5 .description");

descriptions5.forEach(function (description) {
  description.textContent = "Новый текст";
});

const button6 = document.querySelector(".task-6__button");

button6.addEventListener("click", function () {
  const newParagraph = document.createElement("p");
  newParagraph.textContent = "Новый абзац";
  document.body.appendChild(newParagraph);
});

const button7 = document.querySelector(".task-7__button");

button7.addEventListener("click", function () {
  const firstDescription = document.querySelector(".task-7 .description");

  if (firstDescription) {
    firstDescription.remove();
  }
});
