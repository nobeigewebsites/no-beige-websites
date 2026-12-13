"use strict";

/* =========================================
   NO BEIGE WEBSITES
   Management Dashboard v1.0

   DEVELOPMENT PREVIEW ONLY

   No API credentials.
   No live customer information.
   No persistent storage.
   No real authentication.
========================================= */

const APP = {
    mode: "admin",
    page: "overview",
    selectedDesign: "botanical",

    content: {
        couple_names: "Emma & James",
        wedding_date: "2027-08-21",
        heading: "We're getting married!",
        welcome_message:
            "Welcome to our wedding website."
    },

    customers: [
        {
            id: "DEMO-001",
            name: "Emma & James",
            email: "wedding@example.com",
            websites: 1,
            status: "active"
        },
        {
            id: "DEMO-002",
            name: "Example Business",
            email: "business@example.com",
            websites: 1,
            status: "active"
        },
        {
            id: "DEMO-003",
            name: "Example Occasion",
            email: "occasion@example.com",
            websites: 1,
            status: "pending"
        }
    ],

    websites: [
        {
            id: "SITE-001",
            name: "Emma & James",
            type: "Wedding",
            package: "Luxe",
            design: "Botanical",
            slug: "no-beige-demo-wedding",
            status: "published",
            expiry: "2028-06-13"
        },
        {
            id: "SITE-002",
            name: "Example Business",
            type: "Business",
            package: "The Business",
            design: "Bespoke",
            slug: "example-business",
            status: "draft",
            expiry: null
        },
        {
            id: "SITE-003",
            name: "Example Birthday",
            type: "Occasion",
            package: "Not allocated",
            design: "Not allocated",
            slug: "example-birthday",
            status: "draft",
            expiry: null
        }
    ],

    guests: [
        {
            name: "Example Guest One",
            email: "guest1@example.com",
            party: 2,
            status: "accepted",
            dietary: "Vegetarian"
        },
        {
            name: "Example Guest Two",
            email: "guest2@example.com",
            party: 1,
            status: "pending",
            dietary: "Not provided"
        },
        {
            name: "Example Guest Three",
            email: "guest3@example.com",
            party: 2,
            status: "accepted",
            dietary: "None"
        },
        {
            name: "Example Guest Four",
            email: "guest4@example.com",
            party: 1,
            status: "declined",
            dietary: "Not applicable"
        }
    ],

    activity: [
        {
            title: "Wedding website published",
            detail: "Example lifecycle event"
        },
        {
            title: "Botanical design allocated",
            detail: "Example design event"
        },
        {
            title: "Luxe agreement activated",
            detail: "Example agreement event"
        },
        {
            title: "Customer record created",
            detail: "Example customer event"
        }
    ]
};

const PACKAGES = [
    {
        name: "Essential",
        price: 39,
        months: 12,
        features: [
            "Personalised website address",
            "Six wedding designs",
            "Wedding countdown",
            "Couple story",
            "Venue and directions",
            "Wedding itinerary",
            "Photo gallery",
            "Website QR code",
            "One revision"
        ]
    },
    {
        name: "Signature",
        price: 69,
        months: 12,
        features: [
            "Everything in Essential",
            "Online RSVP",
            "Guest management",
            "Dietary requirements",
            "Accommodation information",
            "Gift registry",
            "Frequently asked questions",
            "Digital invitation",
            "Two revisions"
        ]
    },
    {
        name: "Luxe",
        price: 99,
        months: 18,
        features: [
            "Everything in Signature",
            "Enhanced design personalisation",
            "Private guest area",
            "Guest photo uploads",
            "Digital save-the-date",
            "Post-wedding gallery",
            "Digital guestbook",
            "Three revisions"
        ]
    }
];

const DESIGNS = [
    {
        key: "botanical",
        name: "Botanical",
        description: "Natural greenery and timeless elegance.",
        primary: "#75866a",
        secondary: "#f5efe6"
    },
    {
        key: "luxe",
        name: "Luxe",
        description: "Sophisticated details and refined luxury.",
        primary: "#78613e",
        secondary: "#f6f0e5"
    },
    {
        key: "bohemian",
        name: "Bohemian",
        description: "Earthy tones and relaxed romance.",
        primary: "#a76d50",
        secondary: "#f7eee3"
    },
    {
        key: "modern",
        name: "Modern",
        description: "Contemporary, clean and effortlessly stylish.",
        primary: "#343434",
        secondary: "#f5f5f5"
    },
    {
        key: "romantic",
        name: "Romantic",
        description: "Soft florals and romantic details.",
        primary: "#a86d7a",
        secondary: "#f9eef1"
    },
    {
        key: "destination",
        name: "Destination",
        description: "For celebrations somewhere extraordinary.",
        primary: "#397d89",
        secondary: "#eff7f6"
    }
];

const PAGE_NAMES = {
    overview: "Overview",
    customers: "Customers",
    websites: "Websites",
    editor: "Content Editor",
    packages: "Packages",
    designs: "Design Library",
    invitations: "Invitations",
    guests: "Guests & RSVPs",
    gallery: "Photo Gallery",
    guestbook: "Guestbook",
    hosting: "Hosting & Renewals",
    activity: "Activity History",
    settings: "Settings"
};

const ADMIN_ONLY = new Set([
    "customers",
    "packages",
    "activity"
]);

const $ = selector => document.querySelector(selector);

const $$ = selector =>
    [...document.querySelectorAll(selector)];

let toastTimer;

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatDate(value) {
    if (!value) return "Not scheduled";

    const date = new Date(value + "T00:00:00Z");

    if (Number.isNaN(date.getTime())) {
        return "Not scheduled";
    }

    return new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    }).format(date);
}

function statusBadge(status) {
    const allowed = [
        "active",
        "published",
        "draft",
        "pending",
        "suspended",
        "expired",
        "accepted",
        "declined",
        "approved",
        "archived"
    ];

    const safe = allowed.includes(status)
        ? status
        : "pending";

    return `
        <span class="status ${safe}">
            ${escapeHtml(status)}
        </span>
    `;
}

function notify(message) {
    const toast = $("#toast");

    clearTimeout(toastTimer);

    toast.textContent = message;
    toast.hidden = false;

    toastTimer = setTimeout(() => {
        toast.hidden = true;
    }, 4500);
}

function showModal(title, content) {
    $("#modal-title").textContent = title;
    $("#modal-content").innerHTML = content;

    if (!$("#modal").open) {
        $("#modal").showModal();
    }
}

function detailRow(label, value) {
    return `
        <div class="detail-row">
            <span>${escapeHtml(label)}</span>
            <strong>${escapeHtml(value)}</strong>
        </div>
    `;
}

function pendingFeature(feature) {
    showModal(
        feature,
        `
        <p class="muted">
            This interface is prepared for backend
            integration. The live functionality is
            not connected in this development preview.
        </p>

        <p>
            No customer records, emails, payments
            or files will be processed.
        </p>

        <button class="btn btn-secondary"
                data-action="close-modal">
            Close
        </button>
        `
    );
}

function pageHeader(title, description, action = "") {
    return `
        <div class="page-header">
            <div>
                <div class="page-kicker">
                    Your workspace
                </div>
                <h1>${escapeHtml(title)}</h1>
                <p>${escapeHtml(description)}</p>
            </div>
            ${action}
        </div>
    `;
}

function statCard(label, value, note, icon, colour) {
    return `
        <article class="card stat-card">
            <div class="stat-icon ${colour}">
                ${icon}
            </div>
            <div class="stat-label">
                ${escapeHtml(label)}
            </div>
            <strong class="stat-value">
                ${escapeHtml(value)}
            </strong>
            <div class="stat-note">
                ${escapeHtml(note)}
            </div>
        </article>
    `;
}

function emptyState(icon, title, description, action) {
    return `
        <div class="empty-state">
            <div class="empty-icon">${icon}</div>
            <h2>${escapeHtml(title)}</h2>
            <p>${escapeHtml(description)}</p>
            ${action || ""}
        </div>
    `;
}

function previewButton(label, feature, primary = true) {
    return `
        <button class="btn ${
            primary ? "btn-primary" : "btn-secondary"
        }"
            data-action="pending"
            data-feature="${escapeHtml(feature)}">
            ${escapeHtml(label)}
        </button>
    `;
}

function navigationButton(label, page) {
    return `
        <button class="quick-action"
                data-go="${page}">
            <span>${escapeHtml(label)}</span>
            <span>→</span>
        </button>
    `;
}

function visibleWebsites() {
    return APP.mode === "customer"
        ? APP.websites.filter(site => site.id === "SITE-001")
        : APP.websites;
}

function activityList() {
    return `
        <div class="activity-list">
            ${APP.activity.map(item => `
                <div class="activity-item">
                    <span class="activity-dot"></span>
                    <div>
                        <strong>
                            ${escapeHtml(item.title)}
                        </strong>
                        <small>
                            ${escapeHtml(item.detail)}
                        </small>
                    </div>
                </div>
            `).join("")}
        </div>
    `;
}

function overviewPage() {
    if (APP.mode === "customer") {
        return customerOverview();
    }

    return `
        <section class="hero-panel">
            <div class="page-kicker">
                Management centre
            </div>

            <h1>
                Welcome back,
                <span class="accent">Shelley.</span>
            </h1>

            <p>
                Your websites, customers, designs and
                commercial operations. All in one place.
                No beige. No unnecessary nonsense.
            </p>

            <div class="button-row">
                ${previewButton(
                    "+ New customer",
                    "Create customer"
                )}

                <button class="btn btn-secondary"
                        data-go="websites">
                    Manage websites
                </button>
            </div>
        </section>

        <div class="grid grid-4">

            ${statCard(
                "Total customers",
                APP.customers.length,
                "Demonstration records",
                "♙",
                "pink"
            )}

            ${statCard(
                "Published websites",
                APP.websites.filter(
                    site => site.status === "published"
                ).length,
                "Active demonstration sites",
                "▣",
                "teal"
            )}

            ${statCard(
                "Draft websites",
                APP.websites.filter(
                    site => site.status === "draft"
                ).length,
                "Awaiting publication",
                "✎",
                "purple"
            )}

            ${statCard(
                "Wedding packages",
                PACKAGES.length,
                "Available service tiers",
                "◇",
                "amber"
            )}

        </div>

        <div class="grid grid-2 dashboard-section">

            <section class="card">
                <h2>Quick actions</h2>

                ${navigationButton(
                    "Manage customers",
                    "customers"
                )}

                ${navigationButton(
                    "Manage websites",
                    "websites"
                )}

                ${navigationButton(
                    "Browse design library",
                    "designs"
                )}

                ${navigationButton(
                    "Review hosting and renewals",
                    "hosting"
                )}
            </section>

            <section class="card">
                <h2>Recent activity</h2>
                ${activityList()}
            </section>

        </div>

        <section class="card dashboard-section">
            <div class="toolbar">
                <h2>Website overview</h2>
                <button class="btn btn-secondary btn-small"
                        data-go="websites">
                    View all
                </button>
            </div>

            ${websiteTable(visibleWebsites())}
        </section>
    `;
}

function customerOverview() {
    const accepted = APP.guests
        .filter(guest => guest.status === "accepted")
        .reduce((total, guest) => total + guest.party, 0);

    return `
        <section class="hero-panel">

            <div class="page-kicker">
                Your wedding workspace
            </div>

            <h1>
                Hello,
                <span class="accent">
                    ${escapeHtml(APP.content.couple_names)}
                </span>
            </h1>

            <p>
                Your celebration, your website,
                your little corner of the internet.
            </p>

            <div class="button-row">

                <a class="btn btn-primary"
                   href="https://no-beige-demo-wedding.nobeigewebsites.co.uk"
                   target="_blank"
                   rel="noopener noreferrer">
                    View test website ↗
                </a>

                <button class="btn btn-secondary"
                        data-go="editor">
                    Edit website
                </button>

            </div>

        </section>

        <div class="grid grid-4">

            ${statCard(
                "Your package",
                "Luxe",
                "18 months of hosting",
                "◇",
                "pink"
            )}

            ${statCard(
                "Website status",
                "Live",
                "Demonstration website",
                "▣",
                "teal"
            )}

            ${statCard(
                "Confirmed guests",
                accepted,
                "Example RSVP data",
                "♧",
                "purple"
            )}

            ${statCard(
                "Your design",
                DESIGNS.find(
                    design => design.key === APP.selectedDesign
                ).name,
                "Selected preview design",
                "✦",
                "amber"
            )}

        </div>

        <div class="grid grid-2 dashboard-section">

            <section class="card">
                <h2>Manage your celebration</h2>

                ${navigationButton(
                    "Personalise your website",
                    "editor"
                )}

                ${navigationButton(
                    "Manage guest responses",
                    "guests"
                )}

                ${navigationButton(
                    "Create digital invitations",
                    "invitations"
                )}

                ${navigationButton(
                    "Manage your photo gallery",
                    "gallery"
                )}
            </section>

            <section class="card">
                <h2>Your wedding</h2>
                ${weddingPreview()}
            </section>

        </div>
    `;
}

function customersPage() {
    return `
        ${pageHeader(
            "Customers",
            "Manage customer accounts and associated websites.",
            previewButton("+ New customer", "Create customer")
        )}

        <section class="card">

            <div class="toolbar">
                <input class="search-input"
                       type="search"
                       data-table-search="customers-table"
                       placeholder="Search customers..."
                       aria-label="Search customers">

                <span class="muted">
                    ${APP.customers.length} demonstration records
                </span>
            </div>

            <div class="table-wrap">
                <table id="customers-table">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Email</th>
                            <th>Websites</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${APP.customers.map(customer => `
                            <tr>
                                <td>
                                    <strong>
                                        ${escapeHtml(customer.name)}
                                    </strong>
                                    <br>
                                    <small>
                                        ${escapeHtml(customer.id)}
                                    </small>
                                </td>

                                <td>
                                    ${escapeHtml(customer.email)}
                                </td>

                                <td>${customer.websites}</td>

                                <td>
                                    ${statusBadge(customer.status)}
                                </td>

                                <td>
                                    <button
                                        class="btn btn-secondary btn-small"
                                        data-action="customer-details"
                                        data-id="${customer.id}">
                                        View
                                    </button>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>

        </section>
    `;
}

function websiteTable(websites) {
    return `
        <div class="table-wrap">

            <table id="websites-table">

                <thead>
                    <tr>
                        <th>Website</th>
                        <th>Type</th>
                        <th>Package</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    ${websites.map(site => `
                        <tr>

                            <td>
                                <strong>
                                    ${escapeHtml(site.name)}
                                </strong>
                                <br>
                                <small>
                                    ${escapeHtml(site.slug)}
                                </small>
                            </td>

                            <td>${escapeHtml(site.type)}</td>

                            <td>${escapeHtml(site.package)}</td>

                            <td>${statusBadge(site.status)}</td>

                            <td>
                                <button
                                    class="btn btn-secondary btn-small"
                                    data-action="website-details"
                                    data-id="${site.id}">
                                    Manage
                                </button>
                            </td>

                        </tr>
                    `).join("")}

                </tbody>

            </table>

        </div>
    `;
}

function websitesPage() {
    return `
        ${pageHeader(
            APP.mode === "admin"
                ? "Websites"
                : "My website",

            "Manage website designs, content and hosting.",

            APP.mode === "admin"
                ? previewButton(
                    "+ Create website",
                    "Create website"
                )
                : ""
        )}

        <section class="card">

            <div class="toolbar">

                <input type="search"
                       class="search-input"
                       data-table-search="websites-table"
                       placeholder="Search websites..."
                       aria-label="Search websites">

                <span class="muted">
                    ${visibleWebsites().length} preview records
                </span>

            </div>

            ${websiteTable(visibleWebsites())}

        </section>
    `;
}

function packagesPage() {
    return `
        ${pageHeader(
            "Packages & Pricing",
            "Manage the No Beige wedding website service tiers.",
            previewButton("+ New package", "Create package")
        )}

        <div class="grid grid-3">

            ${PACKAGES.map(pkg => `
                <article class="card package-card ${
                    pkg.name === "Luxe" ? "featured" : ""
                }">

                    <div class="page-kicker">
                        Wedding websites
                    </div>

                    <h2>${pkg.name}</h2>

                    <div class="package-price">
                        £${pkg.price}
                    </div>

                    <p class="muted">
                        One-off payment ·
                        ${pkg.months} months hosting
                    </p>

                    <ul class="package-features">
                        ${pkg.features.map(feature => `
                            <li>${escapeHtml(feature)}</li>
                        `).join("")}
                    </ul>

                    ${previewButton(
                        "Manage package",
                        pkg.name + " package settings",
                        false
                    )}

                </article>
            `).join("")}

        </div>
    `;
}

function designsPage() {
    return `
        ${pageHeader(
            "Design Library",
            "Choose from our six wedding website collections."
        )}

        <div class="grid grid-3">

            ${DESIGNS.map(design => `
                <article class="card design-card">

                    <div class="design-preview"
                         style="
                            background-color:${design.primary};
                            background-image:
                                linear-gradient(
                                    rgba(0,0,0,.15),
                                    rgba(0,0,0,.25)
                                ),
                                url('../images/weddings/${design.key}/hero.webp');
                         ">

                        <div class="design-preview-inner">
                            <small>THE WEDDING OF</small>
                            <strong>Emma & James</strong>
                            <small>21 AUGUST 2027</small>
                        </div>

                    </div>

                    <div class="design-info">

                        <h3>${design.name}</h3>

                        <p class="muted">
                            ${design.description}
                        </p>

                        <div class="button-row">

                            <a class="btn btn-secondary btn-small"
                               href="../wedding-demo.html?theme=${design.key}"
                               target="_blank"
                               rel="noopener noreferrer">
                                View design ↗
                            </a>

                            <button
                                class="btn ${
                                    APP.selectedDesign === design.key
                                        ? "btn-teal"
                                        : "btn-primary"
                                } btn-small"
                                data-action="select-design"
                                data-design="${design.key}">

                                ${
                                    APP.selectedDesign === design.key
                                        ? "Selected"
                                        : "Select"
                                }

                            </button>

                        </div>

                    </div>

                </article>
            `).join("")}

        </div>

        <section class="card dashboard-section">

            <h2>Something completely different?</h2>

            <p class="muted">
                Customers can also request their own design
                or a bespoke website outside the collection.
            </p>

            ${previewButton(
                "Request bespoke design",
                "Bespoke design request"
            )}

        </section>
    `;
}

function weddingPreview() {
    const design = DESIGNS.find(
        item => item.key === APP.selectedDesign
    ) || DESIGNS[0];

    return `
        <div class="preview-wedding"
             style="background:${design.secondary}">

            <div class="preview-wedding-inner"
                 style="border-color:${design.primary}">

                <small style="color:#555">
                    ${escapeHtml(APP.content.heading)}
                </small>

                <div style="
                    font-size:28px;
                    color:${design.primary};
                    margin:12px 0
                ">
                    ✦
                </div>

                <h2>
                    ${escapeHtml(APP.content.couple_names)}
                </h2>

                <p>
                    ${escapeHtml(
                        formatDate(APP.content.wedding_date)
                    )}
                </p>

                <p>
                    ${escapeHtml(APP.content.welcome_message)}
                </p>

            </div>

        </div>
    `;
}

function editorPage() {
    return `
        ${pageHeader(
            "Website Content Editor",
            "Personalise your website and preview changes."
        )}

        <div class="grid grid-2">

            <section class="card">

                <h2>Wedding details</h2>

                <form id="content-form">

                    <div class="field">
                        <label for="couple-names">
                            Couple names
                        </label>

                        <input id="couple-names"
                               name="couple_names"
                               maxlength="120"
                               required
                               value="${escapeHtml(
                                   APP.content.couple_names
                               )}">
                    </div>

                    <div class="field">
                        <label for="wedding-date">
                            Wedding date
                        </label>

                        <input id="wedding-date"
                               type="date"
                               name="wedding_date"
                               required
                               value="${escapeHtml(
                                   APP.content.wedding_date
                               )}">
                    </div>

                    <div class="field">
                        <label for="heading">
                            Website heading
                        </label>

                        <input id="heading"
                               name="heading"
                               maxlength="150"
                               required
                               value="${escapeHtml(
                                   APP.content.heading
                               )}">
                    </div>

                    <div class="field">
                        <label for="welcome-message">
                            Welcome message
                        </label>

                        <textarea id="welcome-message"
                                  name="welcome_message"
                                  maxlength="1500">${
                                      escapeHtml(
                                          APP.content.welcome_message
                                      )
                                  }</textarea>
                    </div>

                    <div class="button-row">

                        <button class="btn btn-primary"
                                type="submit">
                            Update preview
                        </button>

                        ${previewButton(
                            "Publish changes",
                            "Publish website content",
                            false
                        )}

                    </div>

                </form>

            </section>

            <section class="card">

                <h2>Website preview</h2>

                <div id="wedding-preview">
                    ${weddingPreview()}
                </div>

                <p class="muted" style="margin-top:15px">
                    Preview changes are temporary and
                    are not published to the live website.
                </p>

            </section>

        </div>

        <section class="card dashboard-section">

            <h2>Additional website sections</h2>

            <div class="grid grid-3">

                ${[
                    "Our story",
                    "Venue & directions",
                    "Order of the day",
                    "Accommodation",
                    "Gift registry",
                    "Frequently asked questions"
                ].map(section => `
                    <button class="quick-action"
                            data-action="pending"
                            data-feature="${escapeHtml(section)}">
                        <span>${escapeHtml(section)}</span>
                        <span>→</span>
                    </button>
                `).join("")}

            </div>

        </section>
    `;
}

function guestsPage() {
    const accepted = APP.guests
        .filter(guest => guest.status === "accepted")
        .reduce((total, guest) => total + guest.party, 0);

    const pending = APP.guests
        .filter(guest => guest.status === "pending")
        .reduce((total, guest) => total + guest.party, 0);

    const declined = APP.guests
        .filter(guest => guest.status === "declined")
        .reduce((total, guest) => total + guest.party, 0);

    return `
        ${pageHeader(
            "Guests & RSVPs",
            "Manage invitations, attendance and dietary requirements.",
            previewButton("+ Add guest", "Add guest")
        )}

        <div class="grid grid-3">

            ${statCard(
                "Confirmed attendees",
                accepted,
                "Example responses",
                "✓",
                "teal"
            )}

            ${statCard(
                "Awaiting response",
                pending,
                "Example invitations",
                "◷",
                "amber"
            )}

            ${statCard(
                "Declined",
                declined,
                "Example responses",
                "×",
                "pink"
            )}

        </div>

        <section class="card dashboard-section">

            <div class="toolbar">

                <input type="search"
                       class="search-input"
                       data-table-search="guests-table"
                       placeholder="Search guests..."
                       aria-label="Search guests">

                ${previewButton(
                    "Export guest list",
                    "Export guest list",
                    false
                )}

            </div>

            <div class="table-wrap">

                <table id="guests-table">

                    <thead>
                        <tr>
                            <th>Guest</th>
                            <th>Party size</th>
                            <th>RSVP</th>
                            <th>Dietary requirements</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${APP.guests.map(guest => `
                            <tr>

                                <td>
                                    <strong>
                                        ${escapeHtml(guest.name)}
                                    </strong>
                                    <br>
                                    <small>
                                        ${escapeHtml(guest.email)}
                                    </small>
                                </td>

                                <td>${guest.party}</td>

                                <td>
                                    ${statusBadge(guest.status)}
                                </td>

                                <td>
                                    ${escapeHtml(guest.dietary)}
                                </td>

                            </tr>
                        `).join("")}

                    </tbody>

                </table>

            </div>

        </section>

        <section class="card dashboard-section">

            <h2>RSVP settings</h2>

            <p class="muted">
                Configure response deadlines, plus-ones,
                dietary questions and private guest access.
            </p>

            ${previewButton(
                "Manage RSVP settings",
                "RSVP settings",
                false
            )}

        </section>
    `;
}

function invitationsPage() {
    const design = DESIGNS.find(
        item => item.key === APP.selectedDesign
    ) || DESIGNS[0];

    return `
        ${pageHeader(
            "Digital Invitations",
            "Matching stationery for your celebration."
        )}

        <div class="grid grid-2">

            <section class="card">

                <h2>Wedding invitation</h2>

                <div class="invitation-preview"
                     style="background:${design.secondary}">

                    <div class="invitation-preview-inner"
                         style="border-color:${design.primary}">

                        <small style="color:#555">
                            YOU ARE INVITED
                        </small>

                        <p>✦</p>

                        <h2>
                            ${escapeHtml(APP.content.couple_names)}
                        </h2>

                        <p>
                            Invite you to celebrate their wedding
                        </p>

                        <strong>
                            ${escapeHtml(
                                formatDate(APP.content.wedding_date)
                            )}
                        </strong>

                        <p>Details to follow</p>

                    </div>

                </div>

                <div class="button-row"
                     style="margin-top:20px">

                    ${previewButton(
                        "Download invitation",
                        "Invitation export"
                    )}

                    ${previewButton(
                        "Share invitation",
                        "Invitation sharing",
                        false
                    )}

                </div>

            </section>

            <section class="card">

                <h2>Save the date</h2>

                <div class="invitation-preview"
                     style="background:${design.secondary}">

                    <div class="invitation-preview-inner"
                         style="border-color:${design.primary}">

                        <small style="color:#555">
                            SAVE THE DATE
                        </small>

                        <p>✦</p>

                        <h2>
                            ${escapeHtml(APP.content.couple_names)}
                        </h2>

                        <strong>
                            ${escapeHtml(
                                formatDate(APP.content.wedding_date)
                            )}
                        </strong>

                        <p>Formal invitation to follow</p>

                    </div>

                </div>

                <div class="button-row"
                     style="margin-top:20px">

                    ${previewButton(
                        "Download save-the-date",
                        "Save-the-date export"
                    )}

                </div>

            </section>

        </div>

        <section class="card dashboard-section">

            <h2>Website QR code</h2>

            <p class="muted">
                Generate a scannable link for printed
                invitations and wedding stationery.
            </p>

            ${previewButton(
                "Generate QR code",
                "QR code generation"
            )}

        </section>
    `;
}

function galleryPage() {
    return `
        ${pageHeader(
            "Photo Gallery",
            "Manage wedding photographs and guest submissions.",
            previewButton("+ Upload photos", "Secure photo uploads")
        )}

        <section class="card">

            <h2>Design photography preview</h2>

            <p class="muted">
                These are existing No Beige demonstration
                photographs, not customer uploads.
            </p>

            <div class="grid grid-3">

                ${[1, 2, 3, 4].map(number => `
                    <div>

                        <img class="gallery-image"
                             src="../images/weddings/${
                                 APP.selectedDesign
                             }/gallery-${number}.webp"
                             alt="Wedding design example ${number}"
                             loading="lazy">

                        <p class="muted">
                            Design photograph ${number}
                        </p>

                    </div>
                `).join("")}

            </div>

        </section>

        <section class="card dashboard-section">

            ${emptyState(
                "▧",
                "Guest photo submissions",
                "Review and approve photographs submitted by wedding guests.",
                previewButton(
                    "Manage submissions",
                    "Guest photo moderation"
                )
            )}

        </section>
    `;
}

function guestbookPage() {
    return `
        ${pageHeader(
            "Digital Guestbook",
            "Keep messages and memories from your celebration."
        )}

        <div class="grid grid-2">

            <section class="card">

                <div class="page-kicker">
                    Example guest message
                </div>

                <h2>Congratulations!</h2>

                <p>
                    Wishing you both a lifetime of love,
                    laughter and wonderful adventures together.
                </p>

                <p class="muted">
                    Example Guest · Demonstration only
                </p>

                ${statusBadge("approved")}

            </section>

            <section class="card">

                <h2>Guestbook moderation</h2>

                <p class="muted">
                    Review messages before they appear
                    on your website.
                </p>

                ${previewButton(
                    "Manage guest messages",
                    "Guestbook moderation"
                )}

            </section>

        </div>

        <section class="card dashboard-section">

            ${emptyState(
                "♡",
                "Your wedding keepsake",
                "Collect guest messages and export them as a lasting memory of your celebration.",
                previewButton(
                    "Export guestbook",
                    "Guestbook export",
                    false
                )
            )}

        </section>
    `;
}

function hostingPage() {
    return `
        ${pageHeader(
            "Hosting & Renewals",
            "Manage publication dates, hosting periods and renewals."
        )}

        <section class="card">

            <div class="table-wrap">

                <table>

                    <thead>
                        <tr>
                            <th>Website</th>
                            <th>Package</th>
                            <th>Expiry date</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        ${visibleWebsites().map(site => `
                            <tr>

                                <td>${escapeHtml(site.name)}</td>

                                <td>${escapeHtml(site.package)}</td>

                                <td>
                                    ${escapeHtml(
                                        formatDate(site.expiry)
                                    )}
                                </td>

                                <td>${statusBadge(site.status)}</td>

                                <td>
                                    ${previewButton(
                                        "Manage",
                                        "Hosting management",
                                        false
                                    )}
                                </td>

                            </tr>
                        `).join("")}

                    </tbody>

                </table>

            </div>

        </section>

        <div class="grid grid-2 dashboard-section">

            <section class="card">

                <h2>Renewals</h2>

                <p class="muted">
                    Extend existing website hosting
                    without losing content or designs.
                </p>

                ${previewButton(
                    "Manage renewals",
                    "Hosting renewals"
                )}

            </section>

            <section class="card">

                <h2>Hosting information</h2>

                <p>
                    Essential and Signature:
                    12 months hosting.
                </p>

                <p>
                    Luxe: 18 months hosting.
                </p>

                <p class="muted">
                    Hosting dates and commercial agreements
                    will be controlled by the backend.
                </p>

            </section>

        </div>
    `;
}

function activityPage() {
    return `
        ${pageHeader(
            "Activity History",
            "Review website and account lifecycle events."
        )}

        <section class="card">

            <h2>Example audit history</h2>

            ${activityList()}

            <p class="muted" style="margin-top:20px">
                Live lifecycle events will be retrieved
                from the management API after authentication
                is implemented.
            </p>

        </section>
    `;
}

function settingsPage() {
    return `
        ${pageHeader(
            "Settings",
            "Manage your workspace and account preferences."
        )}

        <div class="grid grid-2">

            <section class="card">

                <h2>Account settings</h2>

                ${detailRow(
                    "Current preview",
                    APP.mode === "admin"
                        ? "Administrator"
                        : "Customer"
                )}

                ${detailRow(
                    "Authentication",
                    "Not connected"
                )}

                ${detailRow(
                    "Environment",
                    "Development preview"
                )}

                <div style="margin-top:20px">

                    ${previewButton(
                        "Manage account",
                        "Account settings"
                    )}

                </div>

            </section>

            <section class="card">

                <h2>Preview controls</h2>

                <p class="muted">
                    Changes made in this demonstration
                    are temporary and disappear when
                    the page is refreshed.
                </p>

                <button class="btn btn-secondary"
                        data-action="reset-preview">
                    Reset demonstration
                </button>

            </section>

        </div>

        ${
            APP.mode === "admin"
                ? `
                <section class="card dashboard-section">

                    <h2>Platform integration</h2>

                    ${detailRow(
                        "Management API",
                        "Existing backend — not connected here"
                    )}

                    ${detailRow(
                        "Website delivery",
                        "Test renderer available"
                    )}

                    ${detailRow(
                        "Customer authentication",
                        "Integration required"
                    )}

                    ${detailRow(
                        "Secure file storage",
                        "Integration required"
                    )}

                    ${detailRow(
                        "Automated renewals",
                        "Integration required"
                    )}

                </section>
                `
                : ""
        }
    `;
}

const PAGES = {
    overview: overviewPage,
    customers: customersPage,
    websites: websitesPage,
    editor: editorPage,
    packages: packagesPage,
    designs: designsPage,
    invitations: invitationsPage,
    guests: guestsPage,
    gallery: galleryPage,
    guestbook: guestbookPage,
    hosting: hostingPage,
    activity: activityPage,
    settings: settingsPage
};

function closeNavigation() {
    $("#sidebar").classList.remove("open");
    $("#mobile-overlay").hidden = true;

    $("#menu-toggle").setAttribute(
        "aria-expanded",
        "false"
    );
}

function navigate(page, scroll = true) {
    if (!Object.hasOwn(PAGES, page)) {
        page = "overview";
    }

    if (
        APP.mode === "customer" &&
        ADMIN_ONLY.has(page)
    ) {
        page = "overview";
    }

    APP.page = page;

    $("#breadcrumb").textContent = PAGE_NAMES[page];

    $("#page-content").innerHTML = PAGES[page]();

    $$(".nav-item").forEach(button => {
        const active = button.dataset.page === page;

        button.classList.toggle("active", active);

        if (active) {
            button.setAttribute("aria-current", "page");
        } else {
            button.removeAttribute("aria-current");
        }
    });

    closeNavigation();

    if (scroll) {
        window.scrollTo(0, 0);
    }
}

function changeMode(mode) {
    APP.mode = mode === "customer"
        ? "customer"
        : "admin";

    $("#workspace-name").textContent =
        APP.mode === "admin"
            ? "Management Centre"
            : "My Celebration";

    $("#avatar").textContent =
        APP.mode === "admin" ? "NB" : "EJ";

    $$("[data-admin]").forEach(element => {
        element.hidden = APP.mode !== "admin";
    });

    navigate("overview");

    notify(
        APP.mode === "admin"
            ? "Administrator preview selected."
            : "Customer preview selected."
    );
}

function customerDetails(id) {
    if (APP.mode !== "admin") return;

    const customer = APP.customers.find(
        item => item.id === id
    );

    if (!customer) return;

    showModal(
        customer.name,
        `
        ${detailRow("Customer ID", customer.id)}
        ${detailRow("Email", customer.email)}
        ${detailRow("Websites", customer.websites)}
        ${detailRow("Status", customer.status)}

        <div class="button-row"
             style="margin-top:20px">

            ${previewButton(
                "Edit customer",
                "Edit customer account"
            )}

            ${previewButton(
                "Manage account status",
                "Customer status management",
                false
            )}

        </div>
        `
    );
}

function websiteDetails(id) {
    const site = visibleWebsites().find(
        item => item.id === id
    );

    if (!site) return;

    const weddingActions = site.id === "SITE-001"
        ? `
            <button class="btn btn-primary"
                    data-action="edit-content">
                Edit content
            </button>

            <button class="btn btn-secondary"
                    data-action="choose-design">
                Choose design
            </button>

            <a class="btn btn-secondary"
               href="https://no-beige-demo-wedding.nobeigewebsites.co.uk"
               target="_blank"
               rel="noopener noreferrer">
                View test website ↗
            </a>
        `
        : "";

    showModal(
        site.name,
        `
        ${detailRow("Website ID", site.id)}
        ${detailRow("Type", site.type)}
        ${detailRow("Package", site.package)}
        ${detailRow("Design", site.design)}
        ${detailRow("Status", site.status)}
        ${detailRow("Expiry", formatDate(site.expiry))}

        <div class="button-row"
             style="margin-top:20px">

            ${weddingActions}

            ${
                APP.mode === "admin"
                    ? previewButton(
                        "Manage lifecycle",
                        "Website lifecycle management",
                        false
                    )
                    : ""
            }

        </div>
        `
    );
}

document.addEventListener("click", event => {
    const button = event.target.closest(
        "button, [data-go]"
    );

    if (!button) return;

    if (button.dataset.page) {
        navigate(button.dataset.page);
        return;
    }

    if (button.dataset.go) {
        navigate(button.dataset.go);
        return;
    }

    switch (button.dataset.action) {

        case "pending":
            event.preventDefault();

            pendingFeature(
                button.dataset.feature ||
                "Backend integration"
            );
            break;

        case "close-modal":
            $("#modal").close();
            break;

        case "customer-details":
            customerDetails(button.dataset.id);
            break;

        case "website-details":
            websiteDetails(button.dataset.id);
            break;

        case "select-design": {
            const design = DESIGNS.find(
                item => item.key === button.dataset.design
            );

            if (!design) return;

            APP.selectedDesign = design.key;

            APP.websites[0].design = design.name;

            navigate("designs", false);

            notify(
                design.name +
                " selected for this temporary preview."
            );

            break;
        }

        case "edit-content":
            $("#modal").close();
            navigate("editor");
            break;

        case "choose-design":
            $("#modal").close();
            navigate("designs");
            break;

        case "reset-preview":
            window.location.reload();
            break;
    }
});

document.addEventListener("input", event => {
    const input = event.target;

    if (!input.dataset.tableSearch) return;

    const table = document.getElementById(
        input.dataset.tableSearch
    );

    if (!table) return;

    const search = input.value
        .trim()
        .toLowerCase();

    table.querySelectorAll("tbody tr")
        .forEach(row => {
            row.hidden = !row.textContent
                .toLowerCase()
                .includes(search);
        });
});

document.addEventListener("submit", event => {
    if (event.target.id !== "content-form") return;

    event.preventDefault();

    const form = new FormData(event.target);

    APP.content = {
        couple_names: String(
            form.get("couple_names") || ""
        ).trim(),

        wedding_date: String(
            form.get("wedding_date") || ""
        ),

        heading: String(
            form.get("heading") || ""
        ).trim(),

        welcome_message: String(
            form.get("welcome_message") || ""
        ).trim()
    };

    $("#wedding-preview").innerHTML =
        weddingPreview();

    notify(
        "Preview updated. No live changes published."
    );
});

$("#preview-mode").addEventListener(
    "change",
    event => changeMode(event.target.value)
);

$("#menu-toggle").addEventListener("click", () => {
    const open = $("#sidebar")
        .classList.toggle("open");

    $("#mobile-overlay").hidden = !open;

    $("#menu-toggle").setAttribute(
        "aria-expanded",
        String(open)
    );
});

$("#mobile-overlay").addEventListener(
    "click",
    closeNavigation
);

$("#modal-close").addEventListener("click", () => {
    $("#modal").close();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeNavigation();
    }
});

navigate("overview");
