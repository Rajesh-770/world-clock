function updateClocks() {
  const now = new Date();

  const options = { hour: '2-digit', minute: '2-digit', second: '2-digit' };

  document.getElementById("india").textContent =
    now.toLocaleTimeString("en-IN", { ...options, timeZone: "Asia/Kolkata" });
  document.getElementById("usa").textContent =
    now.toLocaleTimeString("en-US", { ...options, timeZone: "America/New_York" });
  document.getElementById("uk").textContent =
    now.toLocaleTimeString("en-GB", { ...options, timeZone: "Europe/London" });
  document.getElementById("japan").textContent =
    now.toLocaleTimeString("ja-JP", { ...options, timeZone: "Asia/Tokyo" });
  document.getElementById("australia").textContent =
    now.toLocaleTimeString("en-AU", { ...options, timeZone: "Australia/Sydney" });
}

setInterval(updateClocks, 1000);
updateClocks();
