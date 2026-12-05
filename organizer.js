const API_URL = "/api/events";
const REG_URL = "/api/registrations";

const eventForm = document.getElementById("eventForm");
const message = document.getElementById("message");
const registrationTableBody = document.getElementById("registrationTableBody");

async function loadRegistrations() {
  try {
    const response = await fetch(REG_URL);
    const registrations = await response.json();

    registrationTableBody.innerHTML = "";

    if (registrations.length === 0) {
      registrationTableBody.innerHTML = '<tr><td colspan="3">No registrations found.</td></tr>';
      return;
    }

    registrations.forEach(function(reg) {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${reg.participantName}</td>
        <td>${reg.email}</td>
        <td><code>${reg.eventId}</code></td>
      `;
      registrationTableBody.appendChild(row);
    });
  } catch (error) {
    registrationTableBody.innerHTML = '<tr><td colspan="3">Failed to load reports.</td></tr>';
  }
}

eventForm.addEventListener("submit", async function(e) {
  e.preventDefault();

  const newEvent = {
    eventName: document.getElementById("eventName").value,
    category: document.getElementById("category").value,
    date: document.getElementById("date").value,
    venue: document.getElementById("venue").value,
    capacity: Number(document.getElementById("capacity").value),
    organizer: document.getElementById("organizer").value,
    status: "Upcoming"
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEvent)
    });

    if (!response.ok) throw new Error("Failed to add event");

    message.textContent = "Event created successfully!";
    eventForm.reset();
  } catch (error) {
    message.textContent = "Error: " + error.message;
  }
});

loadRegistrations();