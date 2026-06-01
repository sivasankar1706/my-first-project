// 🌟 Form Validation
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", function (e) {
      const name = form.querySelector('input[type="text"]').value.trim();
      const age = form.querySelector('input[type="number"]').value;
      const email = form.querySelector('input[type="email"]').value.trim();

      if (!name || !age || !email) {
        alert("Please fill out all required fields.");
        e.preventDefault();
      } else {
        alert(`Welcome to EMC Academy, ${name}! 🎉`);
      }
    });
  }
});

// 🌙 Theme Toggle
const toggleTheme = () => {
  document.body.classList.toggle("dark-mode");
};

// Create toggle button
const themeBtn = document.createElement("button");
themeBtn.innerText = "Toggle Theme";
themeBtn.style.position = "fixed";
themeBtn.style.bottom = "20px";
themeBtn.style.right = "20px";
themeBtn.style.padding = "10px 15px";
themeBtn.style.backgroundColor = "#3498db";
themeBtn.style.color = "#fff";
themeBtn.style.border = "none";
themeBtn.style.borderRadius = "5px";
themeBtn.style.cursor = "pointer";
themeBtn.onclick = toggleTheme;
document.body.appendChild(themeBtn);

// 🌈 Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});