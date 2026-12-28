import { loadComponent } from "./js/core/component-loader.js";
import { initMap } from "./js/services/map-service.js";
import { initCalculator } from "./js/calculator.js";

async function startApp() {
  await loadComponent("header", "components/header.html");
  await loadComponent("navbar", "components/navbar.html");
  await loadComponent("hero", "sections/hero.html");
  await loadComponent("how", "sections/how-it-works.html");
  await loadComponent("map", "sections/map.html");
  await loadComponent("nearby", "sections/nearby.html");
  await loadComponent("calculator", "sections/calculator.html");
  await loadComponent("footer", "components/footer.html");
  initMap();
  initCalculator();
}

startApp();
