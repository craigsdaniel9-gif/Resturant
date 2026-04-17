export function loadMenu() {
  const content = document.getElementById("content");
  content.innerHTML = "";

  const div = document.createElement("div");
  div.classList.add("tab-content");

  const items = [
    { name: "Thor's Burger", price: "₹450", desc: "Double patty, thunder sauce" },
    { name: "Odin's Salad", price: "₹280", desc: "Fresh greens, wisdom dressing" },
    { name: "Loki's Surprise", price: "₹520", desc: "You never know what you'll get" },
    { name: "Mjolnir Steak", price: "₹900", desc: "Only the worthy may finish it" },
  ];

  div.innerHTML = `<h2>Our Menu</h2>`;

  items.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("menu-card");
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <strong>${item.price}</strong>
    `;
    div.appendChild(card);
  });

  content.appendChild(div);
}