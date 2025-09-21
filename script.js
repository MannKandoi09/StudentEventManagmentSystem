// Get events from localStorage
function getEvents() {
  return JSON.parse(localStorage.getItem("events")) || [];
}

// Save events to localStorage
function saveEvents(events) {
  localStorage.setItem("events", JSON.stringify(events));
}

// Add Event
function addEvent() {
  let name = document.getElementById("eventName").value;
  let date = document.getElementById("eventDate").value;
  let location = document.getElementById("eventLocation").value;

  let events = getEvents();
  events.push({ id: Date.now(), name, date, location });
  saveEvents(events);

  document.getElementById("msg").innerText = "✅ Event Added Successfully!";
  document.querySelector("form").reset();
}

// View Events
function displayEvents() {
  let events = getEvents();
  let list = document.getElementById("eventList");
  if (list) {
    list.innerHTML = "";
    events.forEach(e => {
      let li = document.createElement("li");
      li.textContent = `${e.name} - ${e.date} @ ${e.location}`;
      list.appendChild(li);
    });
  }
}

// Load Events for Update Page
function loadEventsForUpdate() {
  let select = document.getElementById("eventSelect");
  let events = getEvents();
  if (select) {
    select.innerHTML = "";
    events.forEach(e => {
      let option = document.createElement("option");
      option.value = e.id;
      option.text = e.name;
      select.add(option);
    });
  }
}

// Update Event
function updateEvent() {
  let id = document.getElementById("eventSelect").value;
  let newName = document.getElementById("newName").value;
  let newDate = document.getElementById("newDate").value;
  let newLocation = document.getElementById("newLocation").value;

  let events = getEvents();
  events = events.map(e => {
    if (e.id == id) {
      return {
        ...e,
        name: newName || e.name,
        date: newDate || e.date,
        location: newLocation || e.location
      };
    }
    return e;
  });

  saveEvents(events);
  document.getElementById("updateMsg").innerText = "✅ Event Updated Successfully!";
  loadEventsForUpdate();
}

// Load Events for Delete Page
function loadEventsForDelete() {
  let select = document.getElementById("deleteSelect");
  let events = getEvents();
  if (select) {
    select.innerHTML = "";
    events.forEach(e => {
      let option = document.createElement("option");
      option.value = e.id;
      option.text = e.name;
      select.add(option);
    });
  }
}

// Delete Event
function deleteEvent() {
  let id = document.getElementById("deleteSelect").value;
  let events = getEvents().filter(e => e.id != id);
  saveEvents(events);
  document.getElementById("deleteMsg").innerText = "🗑️ Event Deleted Successfully!";
  loadEventsForDelete();
}
