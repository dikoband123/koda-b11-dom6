const input = document.querySelector("input");
const button = document.getElementById("eye");
const openEye = document.querySelector("img");

button.addEventListener("click", function () {
  if (openEye.getAttribute("src") === "icons/eye.svg") {
    openEye.setAttribute("src", "icons/eye-off.svg");
    input.setAttribute("type", "text");
  } else {
    openEye.setAttribute("src", "icons/eye.svg");
    input.setAttribute("type", "password");
  }
});
