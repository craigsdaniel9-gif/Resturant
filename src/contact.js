export function loadContact() {
  const content = document.getElementById("content");
  content.innerHTML = "";

  const div = document.createElement("div");
  div.classList.add("tab-content");

  div.innerHTML = `
    <h2>Contact Us</h2>
    <p>📞 Phone: +91 98765 43210</p>
    <p>📧 Email: hello@odinrestaurant.com</p>
    <p>📍 123 Odin Street, Valhalla</p>
    <p>We'd love to hear from you!</p>
  `;

  content.appendChild(div);
}