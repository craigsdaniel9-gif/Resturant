export function loadHome() {
  const content = document.getElementById("content");
  content.innerHTML = "";

  const div = document.createElement("div");
  div.classList.add("tab-content");

  div.innerHTML = `
    <h2>Welcome to The Odin Restaurant</h2>
    <p>We serve the finest food in all of Odinland.</p>
    <p>Open Monday to Sunday, 11am to 10pm.</p>
    <p>📍 123 Odin Street, Valhalla</p>
  `;

  content.appendChild(div);
}