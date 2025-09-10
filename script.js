// Contact form submission

document.getElementById("contactForm").addEventListener("submit", function(event) {

  event.preventDefault();

  // Get values

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const message = document.getElementById("message").value.trim();

  const status = document.getElementById("form-status");

  // Simple validation

  if (name && email && message) {

    status.textContent = "✅ Thank you, " + name + "! Your message has been sent.";

    status.style.color = "green";

    // Clear form

    document.getElementById("contactForm").reset();

  } else {

    status.textContent = "⚠️ Please fill out all fields.";

    status.style.color = "red";

  }

});