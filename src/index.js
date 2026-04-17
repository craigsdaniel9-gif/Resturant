import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadContact } from "./contact.js";
import "./styles.css";

// Load home tab by default when page first opens
loadHome();

// Tab switching logic
document.getElementById("btn-home").addEventListener("click", loadHome);
document.getElementById("btn-menu").addEventListener("click", loadMenu);
document.getElementById("btn-contact").addEventListener("click", loadContact);