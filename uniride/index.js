import { loadComponent } from "./js/core/component-loader.js";
import { initMap } from "./js/services/map-service.js";

async function startApp() {
  await loadComponent("header", "components/header.html");
  await loadComponent("navbar", "components/navbar.html");
  await loadComponent("hero", "sections/hero.html");
  await loadComponent("map", "sections/map.html");
  await loadComponent("nearby", "sections/nearby.html");
  await loadComponent("footer", "components/footer.html");
  initMap();
}

startApp();
