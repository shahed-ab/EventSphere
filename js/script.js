const $ = (selector) => document.querySelector(selector);

const formatDate = (iso) =>
    new Date(iso + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

// One card per event, used by the homepage and the listing
const card = (e) => `
  <article class="card">
    <p class="date">${formatDate(e.date)}</p>
    <h3><a href="#event-${e.id}">${e.title}</a></h3>
    <p>${e.category} in ${e.city}</p>
  </article>`;

$("#featured").innerHTML = events.filter((e) => e.featured).map(card).join("");

// Build dropdown options from the data
for (const key of ["category", "city"]) {
    for (const value of new Set(events.map((e) => e[key]))) {
        $("#" + key).add(new Option(value, value));
    }
}

function showList() {
    const text = $("#search").value.trim().toLowerCase();
    const category = $("#category").value;
    const city = $("#city").value;
    const from = $("#from").value;

    const matches = events.filter((e) =>
        (e.title + " " + e.description).toLowerCase().includes(text) &&
        (!category || e.category === category) &&
        (!city || e.city === city) &&
        (!from || e.date >= from)
    );

    $("#count").textContent = `${matches.length} of ${events.length} events shown`;
    $("#list").innerHTML = matches.length
        ? matches.map(card).join("")
        : `<p class="empty">No events match. Try another word or clear the filters.</p>`;
}

["search", "category", "city", "from"].forEach((id) => $("#" + id).addEventListener("input", showList));
$("#clear").addEventListener("click", () => {
    ["search", "category", "city", "from"].forEach((id) => ($("#" + id).value = ""));
    showList();
});

const form = $("#form");

function resetForm() {
    form.reset();
    form.querySelectorAll("small").forEach((s) => (s.textContent = ""));
    form.querySelectorAll("input").forEach((i) => i.removeAttribute("aria-invalid"));
    $("#status").textContent = "";
}

// Hash routing: #home, #events, #event-3
function route() {
    const hash = location.hash.slice(1) || "home";
    const event = events.find((e) => "event-" + e.id === hash);
    const view = event ? "detail" : hash === "events" ? "events" : "home";

    document.querySelectorAll(".view").forEach((s) => (s.hidden = s.id !== view));

    if (event) {
        resetForm();
        form.dataset.title = event.title;
        $("#info").innerHTML = `
      <h1>${event.title}</h1>
      <p>${event.description}</p>
      <dl>
        <dt>Date</dt><dd>${formatDate(event.date)}</dd>
        <dt>Time</dt><dd>${event.time}</dd>
        <dt>Venue</dt><dd>${event.venue}, ${event.city}</dd>
        <dt>Category</dt><dd>${event.category}</dd>
      </dl>`;
    }
    window.scrollTo(0, 0);
}

// Each rule returns an error message, or "" when the value is valid
const rules = {
    name: (v) => (v.length >= 2 ? "" : "Enter your name (at least 2 characters)."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter an email like name@example.com."),
    phone: (v) => (/^\+?[\d\s-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, "")) ? "" : "Enter a phone number with 7 to 15 digits."),
};

form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    let valid = true;

    for (const [field, check] of Object.entries(rules)) {
        const input = form.elements[field];
        const error = check(input.value.trim());
        input.parentElement.querySelector("small").textContent = error;
        input.setAttribute("aria-invalid", Boolean(error));
        if (error) valid = false;
    }

    const status = $("#status");
    status.className = valid ? "success" : "failure";
    if (valid) {
        form.reset();
        status.textContent = `Request checked for ${form.dataset.title}. This demo does not send or save it.`;
    } else {
        status.textContent = "Please fix the errors above.";
    }
});

window.addEventListener("hashchange", route);
showList();
route();