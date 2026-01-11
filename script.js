const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

document.getElementById("year").textContent = new Date().getFullYear();

let events = [
    {
        name: "Tech Conference",
        date: "2026-02-10",
        description: "Annual technology conference."
    },
    {
        name: "Music Festival",
        date: "2025-12-01",
        description: "Live music and entertainment."
    }
];

// Display Events
function displayEvents(filteredEvents = events) {
    eventList.innerHTML = "";

    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    filteredEvents.forEach((event, index) => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        const today = new Date().toISOString().split("T")[0];
        if (event.date < today) {
            card.classList.add("past");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button class="delete-btn" onclick="deleteEvent(${index})">Delete</button>
        `;

        eventList.appendChild(card);
    });
}

// Add Event
eventForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value.trim();

    if (!name || !date || !description) {
        warning.textContent = "All fields are required!";
        return;
    }

    warning.textContent = "";

    events.push({ name, date, description });
    eventForm.reset();
    displayEvents();
});

// Delete Event
function deleteEvent(index) {
    events.splice(index, 1);
    displayEvents();
}

// Search
searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase();

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(searchValue) ||
        event.date.includes(searchValue)
    );

    displayEvents(filtered);
});

// Initial Load
displayEvents();
