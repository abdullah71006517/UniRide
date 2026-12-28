let map;
let userMarker;
let radiusCircle;
let rideMarkers = [];
let currentRadius = 2;
let userLocation = null;

// Demo ride, pore API theke asbe
const demoRides = [
  { host: "Ruhid", from: "Mohakhali Bus Stand", to: "Southeast University", time: "8:30 AM", seat: 2, fare: 30, lat: 23.7806, lng: 90.4070 },
  { host: "Tanha", from: "Banani", to: "Southeast University", time: "9:00 AM", seat: 3, fare: 50, lat: 23.7937, lng: 90.4066 },
  { host: "Abdullah", from: "Gulshan 1", to: "Southeast University", time: "8:00 AM", seat: 1, fare: 60, lat: 23.7808, lng: 90.4163 },
  { host: "Sakib", from: "Farmgate", to: "Southeast University", time: "8:45 AM", seat: 2, fare: 40, lat: 23.7561, lng: 90.3872 },
  { host: "Nusrat", from: "Kawran Bazar", to: "Southeast University", time: "9:15 AM", seat: 4, fare: 40, lat: 23.7516, lng: 90.3944 },
  { host: "Arif", from: "Tejgaon", to: "Southeast University", time: "8:15 AM", seat: 2, fare: 30, lat: 23.7639, lng: 90.3929 },
  { host: "Mim", from: "Niketon", to: "Southeast University", time: "9:30 AM", seat: 3, fare: 50, lat: 23.7733, lng: 90.4143 },
  { host: "Hasan", from: "Uttara", to: "Southeast University", time: "7:45 AM", seat: 2, fare: 100, lat: 23.8759, lng: 90.3795 }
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
        <article class="ride-card">
          <div class="ride-host">
            <span class="host-avatar" aria-hidden="true">${ride.host.charAt(0)}</span>
            <div><strong>${ride.host}</strong><small>Verified student host</small></div>
            <span class="distance-chip">${km.toFixed(1)} km</span>
          </div>
          <div class="ride-route">
            <p><span class="route-dot"></span>${ride.from}</p>
            <p><span class="route-dot to"></span>${ride.to}</p>
          </div>
          <div class="ride-meta"><span>◷ ${ride.time}</span><span>Seat ${ride.seat}</span><span>৳${ride.fare}</span></div>
          <button class="btn request-btn" type="button">Request to Join</button>
        </article>`;
    }
  });

  if (count === 0) {
    list.innerHTML = `<p class="empty-text">${currentRadius} km er vitore kono ride nai. Radius baraw.</p>`;
  }
  document.getElementById("map-status").textContent =
    `${currentRadius} km er vitore ${count} ta ride paoa gese.`;
  list.querySelectorAll(".request-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.textContent = "✓ Request Sent";
      btn.disabled = true;
    });
  });
}

function showRidePreview() {
  const list = document.getElementById("nearby-list");
  list.innerHTML = demoRides.map(ride => `
    <article class="ride-card">
      <div class="ride-host">
        <span class="host-avatar" aria-hidden="true">${ride.host.charAt(0)}</span>
        <div><strong>${ride.host}</strong><small>Verified student host</small></div>
        <span class="distance-chip">Demo</span>
      </div>
      <div class="ride-route">
        <p><span class="route-dot"></span>${ride.from}</p>
        <p><span class="route-dot to"></span>${ride.to}</p>
      </div>
      <div class="ride-meta"><span>◷ ${ride.time}</span><span>Seat ${ride.seat}</span><span>৳${ride.fare}</span></div>
      <button class="btn request-btn" type="button">Request to Join</button>
    </article>`).join("");
  list.querySelectorAll(".request-btn").forEach(btn => {
    btn.addEventListener("click", () => { btn.textContent = "✓ Request Sent"; btn.disabled = true; });
  });
}

export function initMap() {
  showRidePreview();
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