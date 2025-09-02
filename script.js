// Contact form handling
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent page reload

  alert("Thank you for your message! I’ll get back to you soon.");
  this.reset(); // Clear form
});
