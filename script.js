let count = 0;

const countDisplay = document.getElementById("count");
const button = document.getElementById("increaseBtn");

button.addEventListener("click", function () {
  count++;
  countDisplay.textContent = count;
});
