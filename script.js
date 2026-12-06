
// SHIVA ASSOCIATES - JAVASCRIPT

// Get the enquiry form
const contactForm = document.getElementById("contactForm");

// WhatsApp number with India country code
// Replace this with your correct business WhatsApp number
const whatsappNumber = "918309182544";

// Form submission
contactForm.addEventListener("submit", function(event) {

    // Stop normal form submission
    event.preventDefault();

    // Get customer details
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    // Check required details
    if (!name || !phone || !service || !message) {
        alert("Please fill in all the details.");
        return;
    }

    // Create WhatsApp message
    const whatsappMessage =
        "Hello Shiva Associates!" +
        "\n\nCustomer Name: " + name +
        "\nPhone Number: " + phone +
        "\nService Required: " + service +
        "\nMessage: " + message;

    // Encode message for WhatsApp
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // Create WhatsApp link
    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodedMessage;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

});
