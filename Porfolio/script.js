// script.js

// Optional extra JavaScript if needed in future
// You can handle form validation, modal popups, or additional interactivity here.

// Example form submission handling (EmailJS or your own backend)
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = this.name.value;
  const email = this.email.value;
  const message = this.message.value;

  console.log("Message sent!", { name, email, message });

  alert("Thank you for contacting me! I'll get back to you soon.");
  this.reset();
});