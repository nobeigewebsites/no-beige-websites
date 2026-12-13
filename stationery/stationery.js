"use strict";

const $ = id => document.getElementById(id);

const canvas = $("artwork");
const ctx = canvas.getContext("2d");

const W = 1200;
const H = 1800;

const THEMES = {
    botanical: {
        background: "#f5efe6",
        ink: "#293b2c",
        accent: "#75866a",
        font: "Georgia"
    },
    luxe: {
        background: "#191919",
        ink: "#f5e8cb",
        accent: "#c4a36a",
        font: "Georgia"
    },
    bohemian: {
        background: "#f6e8d9",
        ink: "#704531",
        accent: "#b77c5b",
        font: "Georgia"
    },
    modern: {
        background: "#f5f5f5",
        ink: "#202020",
        accent: "#555555",
        font: "Arial"
    },
    romantic: {
        background: "#faedf1",
        ink: "#743f51",
        accent: "#b87f91",
        font: "Georgia"
    },
    destination: {
        background: "#eaf5f4",
        ink: "#245661",
        accent: "#438d98",
        font: "Georgia"
    }
};

const imageCache = new Map();

let renderVersion = 0;
let currentQR = null;
let renderTimer;
let busy = false;

function status(message) {
    $("status").textContent = message;
}

function safeWebsite(value) {
    try {
        const url = new URL(value.trim());

        if (url.protocol !== "https:") return null;
        if (url.username || url.password) return null;

        return url.href;
    } catch {
        return null;
    }
}

function dateLabel(value) {
    const date = new Date(value + "T12:00:00Z");

    if (Number.isNaN(date.getTime())) {
        return "Date to be confirmed";
    }

    return new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    }).format(date);
}

function timeLabel(value) {
    if (!/^\d{2}:\d{2}$/.test(value)) return "";

    const [hours, minutes] = value.split(":").map(Number);

    return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours >= 12 ? "pm" : "am"}`;
}

function getData() {
    return {
        type: $("type").value,
        theme: $("theme").value,
        names: $("names").value.trim() || "Your names",
        date: dateLabel($("date").value),
        time: timeLabel($("time").value),
        venue: $("venue").value.trim(),
        location: $("location").value.trim(),
        message: $("message").value.trim(),
        website: safeWebsite($("website").value),
        qr: $("include-qr").checked,
        photo: $("include-photo").checked
    };
}

function loadPhoto(theme) {
    if (imageCache.has(theme)) {
        return imageCache.get(theme);
    }

    const promise = new Promise(resolve => {
        const image = new Image();

        image.onload = () => resolve(image);
        image.onerror = () => resolve(null);

        image.src = `../images/weddings/${theme}/hero.webp`;
    });

    imageCache.set(theme, promise);

    return promise;
}

function coverImage(image, x, y, width, height) {
    const scale = Math.max(
        width / image.width,
        height / image.height
    );

    const dw = image.width * scale;
    const dh = image.height * scale;

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, width, height);
    ctx.clip();

    ctx.drawImage(
        image,
        x + (width - dw) / 2,
        y + (height - dh) / 2,
        dw,
        dh
    );

    ctx.restore();
}

function text(value, y, size, colour, font, maxWidth = 940) {
    ctx.fillStyle = colour;
    ctx.font = `${size}px ${font}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    while (
        ctx.measureText(value).width > maxWidth &&
        size > 24
    ) {
        size -= 2;
        ctx.font = `${size}px ${font}`;
    }

    ctx.fillText(value, W / 2, y, maxWidth);
}

function wrappedText(
    value,
    y,
    size,
    colour,
    font,
    maxWidth = 850,
    maxLines = 5
) {
    ctx.font = `${size}px ${font}`;
    ctx.fillStyle = colour;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const words = value.split(/\s+/);
    const lines = [];
    let line = "";

    for (const word of words) {
        const candidate = line ? line + " " + word : word;

        if (ctx.measureText(candidate).width > maxWidth && line) {
            lines.push(line);
            line = word;
        } else {
            line = candidate;
        }
    }

    if (line) lines.push(line);

    const shown = lines.slice(0, maxLines);

    if (lines.length > maxLines) {
        shown[maxLines - 1] += "…";
    }

    shown.forEach((item, index) => {
        ctx.fillText(
            item,
            W / 2,
            y + index * size * 1.45,
            maxWidth
        );
    });
}

function makeQR(value) {
    if (!value || typeof window.qrcode !== "function") {
        return null;
    }

    try {
        const qr = window.qrcode(0, "M");

        qr.addData(value);
        qr.make();

        return qr;
    } catch {
        return null;
    }
}

function paintQR(target, qr, x, y, size) {
    const modules = qr.getModuleCount();
    const cell = Math.floor(size / (modules + 8));
    const actual = cell * (modules + 8);

    target.fillStyle = "#ffffff";
    target.fillRect(x, y, actual, actual);

    target.fillStyle = "#000000";

    for (let row = 0; row < modules; row++) {
        for (let col = 0; col < modules; col++) {
            if (qr.isDark(row, col)) {
                target.fillRect(
                    x + (col + 4) * cell,
                    y + (row + 4) * cell,
                    cell,
                    cell
                );
            }
        }
    }
}

function decoration(theme, y) {
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(350, y);
    ctx.lineTo(535, y);
    ctx.moveTo(665, y);
    ctx.lineTo(850, y);
    ctx.stroke();

    text("✦", y, 45, theme.accent, "Georgia");
}

function setBusy(value) {
    busy = value;

    $("download").disabled = value;
    $("print").disabled = value;
    $("download-qr").disabled = value || !currentQR;
}

async function render() {
    const version = ++renderVersion;
    const data = getData();
    const theme = THEMES[data.theme] || THEMES.botanical;

    setBusy(true);

    const image = data.photo
        ? await loadPhoto(data.theme)
        : null;

    if (version !== renderVersion) return;

    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = theme.background;
    ctx.fillRect(0, 0, W, H);

    if (image) {
        coverImage(image, 0, 0, W, 430);

        ctx.fillStyle = "rgba(0,0,0,.18)";
        ctx.fillRect(0, 0, W, 430);
    }

    const top = image ? 470 : 70;

    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(45, top, W - 90, H - top - 45);

    ctx.lineWidth = 1;
    ctx.strokeRect(65, top + 20, W - 130, H - top - 85);

    const titles = {
        invitation: "YOU ARE INVITED",
        save: "SAVE THE DATE",
        qr: "OUR WEDDING WEBSITE",
        thankyou: "THANK YOU"
    };

    const base = image ? 580 : 310;

    text(
        titles[data.type],
        base,
        34,
        theme.accent,
        "Arial"
    );

    decoration(theme, base + 85);

    text(
        data.names,
        base + 185,
        100,
        theme.ink,
        theme.font
    );

    text(
        data.date,
        base + 310,
        48,
        theme.ink,
        theme.font
    );

    if (data.type === "invitation") {
        text(
            data.time,
            base + 385,
            36,
            theme.ink,
            theme.font
        );

        text(
            data.venue,
            base + 455,
            44,
            theme.ink,
            theme.font
        );

        text(
            data.location,
            base + 515,
            32,
            theme.ink,
            theme.font
        );
    }

    let message = data.message;

    if (data.type === "save") {
        message = "Formal invitation to follow";
    }

    if (data.type === "qr") {
        message = "Scan the code to visit our wedding website.";
    }

    if (data.type === "thankyou") {
        message = data.message ||
            "Thank you for celebrating with us.";
    }

    wrappedText(
        message,
        data.type === "invitation"
            ? base + 595
            : base + 440,
        31,
        theme.ink,
        theme.font,
        870,
        4
    );

    currentQR = makeQR(data.website);

    const showQR = data.qr || data.type === "qr";

    if (showQR && currentQR) {
        paintQR(ctx, currentQR, 480, 1430, 240);

        text(
            "SCAN TO VISIT OUR WEBSITE",
            1700,
            23,
            theme.accent,
            "Arial"
        );
    } else {
        decoration(theme, 1570);
    }

    setBusy(false);

    if (showQR && !currentQR) {
        status(
            "Design ready. QR unavailable: check the HTTPS address or QR library."
        );
    } else if (data.photo && !image) {
        status(
            "Design ready using the collection colours. Photography could not load."
        );
    } else {
        status("Your design is ready to download.");
    }
}

function downloadCanvas(source, filename) {
    source.toBlob(blob => {
        if (!blob) {
            status("Download could not be created.");
            return;
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = filename;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 30000);
    }, "image/png");
}

$("stationery-form").addEventListener("submit", event => {
    event.preventDefault();
    clearTimeout(renderTimer);
    render();
});

$("stationery-form").addEventListener("input", () => {
    clearTimeout(renderTimer);

    renderVersion++;
    setBusy(true);

    renderTimer = setTimeout(render, 180);
});

$("download").addEventListener("click", () => {
    if (busy) return;

    downloadCanvas(
        canvas,
        `no-beige-${$("type").value}-${$("theme").value}.png`
    );
});

$("print").addEventListener("click", () => {
    if (!busy) window.print();
});

$("download-qr").addEventListener("click", () => {
    if (busy || !currentQR) return;

    const output = document.createElement("canvas");

    output.width = 1024;
    output.height = 1024;

    const target = output.getContext("2d");

    target.fillStyle = "#ffffff";
    target.fillRect(0, 0, 1024, 1024);

    paintQR(target, currentQR, 32, 32, 960);

    downloadCanvas(output, "no-beige-website-qr.png");
});

render();
