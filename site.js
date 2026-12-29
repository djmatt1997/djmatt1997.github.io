
document.getElementById("year").textContent = new Date().getFullYear();

// Replace this with your real business inbox before publishing.
// Example: const BUSINESS_EMAIL = "hello@yourdomain.com";
const BUSINESS_EMAIL = "REPLACE-WITH-YOUR-BUSINESS-EMAIL";
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent("Project inquiry — " + data.get("service"));
    const body = encodeURIComponent(
      "Name: " + data.get("name") + "\n" +
      "Business: " + data.get("company") + "\n" +
      "Reply email: " + data.get("email") + "\n" +
      "Service: " + data.get("service") + "\n\n" +
      "Project details:\n" + data.get("details")
    );
    const message = document.getElementById("formMessage");
    if (!BUSINESS_EMAIL.includes("@")) {
      message.textContent = "Setup required: replace BUSINESS_EMAIL in assets/site.js with your business email, then test the form.";
      return;
    }
    window.location.href = "mailto:" + BUSINESS_EMAIL + "?subject=" + subject + "&body=" + body;
    message.textContent = "Your email application should open with the inquiry prepared. Send it from your email application to complete the request.";
  });
}
const ack = document.getElementById("ack");
if (ack) {
  ack.addEventListener("change", () => {
    document.getElementById("ackMessage").textContent = ack.checked
      ? "Acknowledgment checked for demonstration only. No signature or contract has been created."
      : "No agreement has been signed.";
  });
}
