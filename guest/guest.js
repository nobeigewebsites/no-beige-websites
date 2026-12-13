"use strict";

const $ = id => document.getElementById(id);

const tabs = ["rsvp", "guestbook", "photos"];

const themes = [
    "botanical",
    "luxe",
    "bohemian",
    "modern",
    "romantic",
    "destination"
];

let photoURLs = [];

function showTab(name) {
    if (!tabs.includes(name)) return;

    tabs.forEach(tab => {
        $(tab).hidden = tab !== name;
    });

    document.querySelectorAll("[data-tab]").forEach(button => {
        button.setAttribute(
            "aria-pressed",
            String(button.dataset.tab === name)
        );
    });
}

document.querySelectorAll("[data-tab]").forEach(button => {
    button.addEventListener("click", () => {
        showTab(button.dataset.tab);
    });
});

function renderAttendees() {
    const container = $("attendees");

    const previous = [...container.querySelectorAll(".attendee")]
        .map(card => ({
            name: card.querySelector("input").value,
            dietary: card.querySelector("textarea").value
        }));

    const count = Math.min(
        6,
        Math.max(1, Number($("party-size").value) || 1)
    );

    container.replaceChildren();

    for (let index = 0; index < count; index++) {
        const card = document.createElement("div");
        card.className = "attendee";

        const title = document.createElement("h3");
        title.textContent = `Attendee ${index + 1}`;

        const nameLabel = document.createElement("label");
        nameLabel.htmlFor = `attendee-name-${index}`;
        nameLabel.textContent = "Attendee name";

        const name = document.createElement("input");
        name.id = `attendee-name-${index}`;
        name.name = `attendee_name_${index}`;
        name.maxLength = 100;
        name.required = true;

        name.value = previous[index]?.name ||
            (index === 0 ? $("guest-name").value : "");

        const dietaryLabel = document.createElement("label");
        dietaryLabel.htmlFor = `dietary-${index}`;
        dietaryLabel.textContent = "Dietary requirements or allergies";

        const dietary = document.createElement("textarea");
        dietary.id = `dietary-${index}`;
        dietary.name = `dietary_${index}`;
        dietary.maxLength = 500;

        dietary.value = previous[index]?.dietary || "";

        card.append(
            title,
            nameLabel,
            name,
            dietaryLabel,
            dietary
        );

        container.appendChild(card);
    }
}

function updateAttendance() {
    const selected = document.querySelector(
        'input[name="attendance"]:checked'
    );

    const attending = selected?.value === "accepted";

    $("attendance-details").hidden = !attending;

    if (attending) {
        renderAttendees();
    }

    $("attendance-details")
        .querySelectorAll("input,select,textarea")
        .forEach(field => {
            field.disabled = !attending;
        });
}

document.querySelectorAll('input[name="attendance"]')
    .forEach(input => {
        input.addEventListener("change", updateAttendance);
    });

$("party-size").addEventListener("change", renderAttendees);

$("rsvp-form").addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(event.target);

    const attending = data.get("attendance") === "accepted";

    const result = event.target.querySelector(".result");

    result.textContent = attending
        ? `Preview validated: accepting for ${data.get("party_size")} attendee(s). Nothing has been submitted.`
        : "Preview validated: invitation declined. Nothing has been submitted.";
});

$("guestbook-form").addEventListener("submit", event => {
    event.preventDefault();

    $("preview-message").textContent =
        $("guest-message").value.trim();

    $("preview-author").textContent =
        $("author").value.trim();

    $("message-preview").hidden = false;

    event.target.querySelector(".result").textContent =
        "Message preview created. Nothing has been submitted.";
});

function clearPhotos() {
    photoURLs.forEach(url => URL.revokeObjectURL(url));
    photoURLs = [];

    $("photo-preview").replaceChildren();
}

$("photo-files").addEventListener("change", event => {
    clearPhotos();

    const files = [...event.target.files];

    const allowed = new Set([
        "image/jpeg",
        "image/png",
        "image/webp"
    ]);

    const result = $("photo-form").querySelector(".result");

    if (files.length > 6) {
        event.target.value = "";
        result.textContent = "Choose no more than six photographs.";
        return;
    }

    let rejected = 0;

    for (const file of files) {
        if (
            !allowed.has(file.type) ||
            file.size > 10 * 1024 * 1024
        ) {
            rejected++;
            continue;
        }

        const url = URL.createObjectURL(file);

        photoURLs.push(url);

        const image = document.createElement("img");

        image.src = url;
        image.alt = "Selected photograph preview";

        image.addEventListener("error", () => {
            image.remove();
            result.textContent =
                "One or more images could not be decoded.";
        });

        $("photo-preview").appendChild(image);
    }

    result.textContent =
        `${photoURLs.length} local image preview(s). ` +
        `${rejected} rejected. Nothing uploaded.`;
});

$("clear-photos").addEventListener("click", () => {
    clearPhotos();

    $("photo-files").value = "";

    $("photo-form").querySelector(".result").textContent =
        "Photographs cleared.";
});

$("photo-form").addEventListener("submit", event => {
    event.preventDefault();
});

$("theme").addEventListener("change", event => {
    if (themes.includes(event.target.value)) {
        document.body.dataset.theme = event.target.value;
    }
});

window.addEventListener("pagehide", clearPhotos);

updateAttendance();
showTab("rsvp");
