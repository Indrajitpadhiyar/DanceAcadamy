const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let pass = document.getElementById("password").value.trim();
  let confirm = document.getElementById("confirm").value.trim();
  let error = document.getElementById("error");

  if (name === "" || email === "" || pass === "" || confirm === "") {
    error.textContent = "⚠ All fields are required!";
    return false;
  }
  if (pass !== confirm) {
    error.textContent = "⚠ Passwords do not match!";
    return false;
  }
  if (pass.length < 6) {
    error.textContent = "⚠ Password must be at least 6 characters!";
    return false;
  }

  alert("Registration Successful!");
  return true;
}


document.addEventListener("DOMContentLoaded", function () {
  const currentLocation = location.href;
  const menuItems = document.querySelectorAll(".nav-link");
  const menuLength = menuItems.length;

  for (let i = 0; i < menuLength; i++) {
    if (menuItems[i].href === currentLocation) {
      menuItems[i].className = "nav-link active";
    }
  }
});


document.addEventListener("DOMContentLoaded", function () {
  const images = document.querySelectorAll("img");

  images.forEach((img) => {
    img.addEventListener("error", function () {
      
      this.src =
        "https://via.placeholder.com/400x300/8a2be2/ffffff?text=Rhythm+Dance+Academy";
      this.alt = "Image not available";
    });
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  });
});
