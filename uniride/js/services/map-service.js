let map;
let userMarker;
let radiusCircle;
let rideMarkers = [];
let currentRadius = 2;
let userLocation = null;

// Demo ride, pore API theke asbe
const demoRides = [
  { host: "Ruhid", from: "Banani", to: "Southeast University", time: "8:30 AM", seat: 2, fare: 60, lat: 23.7937, lng: 90.4066 },
  { host: "Tanha", from: "Mirpur 10", to: "Southeast University", time: "9:00 AM", seat: 3, fare: 80, lat: 23.8069, lng: 90.3687 },
  { host: "Abdullah", from: "Uttara", to: "Southeast University", time: "8:00 AM", seat: 1, fare: 100, lat: 23.8759, lng: 90.3795 }
];

function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function showNearbyRides() {
  rideMarkers.forEach(m => map.removeLayer(m));
  rideMarkers = [];
  const list = document.getElementById("nearby-list");
  list.innerHTML = "";
  let count = 0;

  demoRides.forEach(ride => {
    const km = distanceKm(userLocation.lat, userLocation.lng, ride.lat, ride.lng);
    if (km <= currentRadius) {
      count++;
      const marker = L.marker([ride.lat, ride.lng]).addTo(map)
        .bindPopup(`<b>${ride.host}</b><br>${ride.from} to ${ride.to}<br>${ride.time} | Seat ${ride.seat} | ${ride.fare} tk`);
      rideMarkers.push(marker);
      list.innerHTML += `
        <div class="ride-card">
          <h3>${ride.from} to ${ride.to}</h3>
          <p>Host: ${ride.host} | ${km.toFixed(1)} km dure</p>
          <div class="ride-meta"><span>${ride.time}</span><span>Seat ${ride.seat}</span><span>${ride.fare} tk</span></div>
          <button class="btn">Request to Join</button>
        </div>`;
    }
  });

  if (count === 0) {
    list.innerHTML = `<p class="empty-text">${currentRadius} km er vitore kono ride nai. Radius baraw.</p>`;
  }
  document.getElementById("map-status").textContent =
    `${currentRadius} km er vitore ${count} ta ride paoa gese.`;
}

export function initMap() {
  map = L.map("ride-map").setView([23.8103, 90.4125], 12);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "OpenStreetMap"
  }).addTo(map);

  document.querySelectorAll(".radius-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".radius-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentRadius = Number(btn.dataset.radius);
      if (userLocation) {
        radiusCircle.setRadius(currentRadius * 1000);
        showNearbyRides();
      }
    });
  });

  document.getElementById("locate-btn").addEventListener("click", () => {
    navigator.geolocation.getCurrentPosition(position => {
      userLocation = { lat: position.coords.latitude, lng: position.coords.longitude };
      map.setView([userLocation.lat, userLocation.lng], 13);
      if (userMarker) map.removeLayer(userMarker);
      if (radiusCircle) map.removeLayer(radiusCircle);
      userMarker = L.marker([userLocation.lat, userLocation.lng]).addTo(map).bindPopup("Tumi ekhane").openPopup();
      radiusCircle = L.circle([userLocation.lat, userLocation.lng], {
        radius: currentRadius * 1000,
        color: "#0f766e"
      }).addTo(map);
      showNearbyRides();
    }, () => {
      document.getElementById("map-status").textContent = "Location permission daw, naile kacher ride dekhano jabe na.";
    });
  });
}