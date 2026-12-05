const API_URL = "/api/events";
const REG_URL = "/api/registrations";

const eventList = document.getElementById("eventList");
const registrationForm = document.getElementById("registrationForm");
const eventSelect = document.getElementById("eventSelect");
const regMessage = document.getElementById("regMessage");

async function loadEvents() {
  try {
    const response = await fetch(API_URL);
    const events = await response.json();

    eventList.innerHTML = "";
    eventSelect.innerHTML = '<option value="">-- Select Event --</option>';

    if (events.length === 0) {
      eventList.textContent = "No events available.";
      return;
    }

    events.forEach(function(event) {
      const card = document.createElement("div");
      card.className = "event-card";
      card.innerHTML = `
        <h3>${event.eventName}</h3>
        <p>Category: ${event.category} | Date: ${event.date} | Venue: ${event.venue}</p>
        <p>Capacity: ${event.capacity} | Organizer: ${event.organizer}</p>
      `;
      eventList.appendChild(card);

      const option = document.createElement("option");
      option.value = event._id; 
      option.textContent = `${event.eventName} (${event.date})`;
      eventSelect.appendChild(option);
    });
  } catch (error) {
    eventList.textContent = "Cannot connect to backend server.";
  }
}

registrationForm.addEventListener("submit", async function(e) {
  e.preventDefault();

  const registrationData = {
    participantName: document.getElementById("participantName").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    eventId: eventSelect.value
  };

  try {
    const response = await fetch(REG_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(registrationData)
    });

    if (!response.ok) throw new Error("Failed to register");

    regMessage.textContent = "Registration successful!";
    registrationForm.reset();
  } catch (error) {
    regMessage.textContent = "Error: " + error.message;
  }
});

loadEvents();
