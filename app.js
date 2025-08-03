// Select the search input element by its ID
const inpt = document.querySelector("#inpt");

// Select the search icon element by its ID
const srch = document.querySelector("#search");

// Add a click event listener to the search icon
// When clicked, the input field will be focused
srch.addEventListener('click', () => {
  inpt.focus();
});
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  cursor.style.top = `${mouseY}px`;
  cursor.style.left = `${mouseX}px`;
});