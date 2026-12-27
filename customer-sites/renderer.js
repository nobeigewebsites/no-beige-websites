(() => {
  "use strict";

  const themes = new Set([
    "botanical",
    "luxe",
    "bohemian",
    "modern",
    "romantic",
    "destination"
  ]);

  const fonts = {
    classic: 'Georgia, "Times New Roman", serif',
    modern: "Arial, Helvetica, sans-serif",
    editorial: '"Palatino Linotype", Georgia, serif',
    elegant: '"Baskerville", Georgia, serif'
  };

  const timers = new WeakMap();

  const featureMap = {
    story: "story",
    venue: "venue",
    schedule: "schedule",
    gallery: "gallery",
    accommodation: "accommodation",
    gift_registry: "gift_registry",
    faq: "faq",
    post_event_gallery: "post_event_gallery"
  };

  const labels = {
    story: "Our story",
    venue: "The venue",
    schedule: "Schedule",
    gallery: "Gallery",
    accommodation: "Accommodation",
    gift_registry: "Gifts",
    faq: "FAQs",
    post_event_gallery: "Memories"
  };

  function string(value, fallback = "") {
    return typeof value === "string" && value.trim()
      ? value.trim()
      : fallback;
  }

  function object(value) {
    return value && typeof value === "object" && !Array.isArray(value)
      ? value
      : {};
  }

  function array(value) {
    return Array.isArray(value) ? value : [];
  }

  function el(tag, className, content) {
    const node = document.createElement(tag);

    if (className) {
      node.className = className;
    }

    if (typeof content === "string") {
      node.textContent = content;
    }

    return node;
  }

  function hex(value) {
    return /^#[0-9a-f]{6}$/i.test(value || "")
      ? value
      : null;
  }

  function luminance(colour) {
    const values = [
      colour.slice(1, 3),
      colour.slice(3, 5),
      colour.slice(5, 7)
    ].map(value => {
      const c = parseInt(value, 16) / 255;

      return c <= 0.04045
        ? c / 12.92
        : Math.pow((c + 0.055) / 1.055, 2.4);
    });

    return (
      values[0] * 0.2126 +
      values[1] * 0.7152 +
      values[2] * 0.0722
    );
  }

  function contrast(a, b) {
    const first = luminance(a);
    const second = luminance(b);

    return (
      (Math.max(first, second) + 0.05) /
      (Math.min(first, second) + 0.05)
    );
  }

  function readableText(background) {
    return contrast(background, "#ffffff") >=
      contrast(background, "#000000")
      ? "#ffffff"
      : "#000000";
  }

  function applyDesign(root, settings) {
    const primary = hex(settings.primary_colour);
    const secondary = hex(settings.secondary_colour);
    const background = hex(settings.background_colour);
    const text = hex(settings.text_colour);

    if (primary) {
      root.style.setProperty("--primary", primary);
      root.style.setProperty(
        "--button-text",
        readableText(primary)
      );
    }

    if (secondary) {
      root.style.setProperty("--secondary", secondary);
    }

    if (background) {
      root.style.setProperty("--background", background);
      root.style.setProperty("--surface", background);
    }

    if (text && background && contrast(text, background) >= 4.5) {
      root.style.setProperty("--text", text);
    } else if (background) {
      root.style.setProperty(
        "--text",
        readableText(background)
      );
    }

    if (fonts[settings.heading_font]) {
      root.style.setProperty(
        "--heading-font",
        fonts[settings.heading_font]
      );
    }

    if (fonts[settings.body_font]) {
      root.style.setProperty(
        "--body-font",
        fonts[settings.body_font]
      );
    }
  }

  function safeImage(value, preview) {
    if (typeof value !== "string") {
      return null;
    }

    if (preview && value.startsWith("blob:")) {
      return value;
    }

    try {
      const url = new URL(value, window.location.origin);

      if (
        url.protocol === "https:" &&
        url.hostname === "nobeigewebsites.co.uk" &&
        url.pathname.startsWith("/images/")
      ) {
        return url.href;
      }

      if (
        url.origin === window.location.origin &&
        url.pathname.startsWith("/media/")
      ) {
        return url.href;
      }
    } catch {
      return null;
    }

    return null;
  }

  function safeLink(value) {
    try {
      const url = new URL(value);

      return url.protocol === "https:" &&
        !url.username &&
        !url.password
        ? url.href
        : null;
    } catch {
      return null;
    }
  }

  function image(value, alt, className, preview) {
    const source = safeImage(value, preview);

    if (!source) {
      return null;
    }

    const node = el("img", className);
    node.src = source;
    node.alt = string(alt);
    node.decoding = "async";

    if (className !== "nb-hero-photo") {
      node.loading = "lazy";
    }

    return node;
  }

  function link(value, label) {
    const url = safeLink(value);

    if (!url) {
      return null;
    }

    const node = el("a", "nb-button", label);
    node.href = url;
    node.target = "_blank";
    node.rel = "noopener noreferrer";

    return node;
  }

  function dateLabel(value) {
    if (!value) {
      return "";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return string(value);
    }

    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      ...( /^\d{4}-\d{2}-\d{2}$/.test(value)
        ? { timeZone: "UTC" }
        : {} )
    }).format(date);
  }

  function countdown(root, dateValue) {
    const container = el("div", "nb-countdown");

    const target = new Date(
      /^\d{4}-\d{2}-\d{2}$/.test(dateValue)
        ? dateValue + "T00:00:00"
        : dateValue
    );

    if (Number.isNaN(target.getTime())) {
      return null;
    }

    const update = () => {
      const difference = target.getTime() - Date.now();

      container.replaceChildren();

      if (difference <= 0) {
        container.append(
          el(
            "p",
            "nb-countdown-message",
            "The date has arrived!"
          )
        );
        return;
      }

      const seconds = Math.floor(difference / 1000);

      const values = [
        [Math.floor(seconds / 86400), "Days"],
        [Math.floor(seconds / 3600) % 24, "Hours"],
        [Math.floor(seconds / 60) % 60, "Minutes"],
        [seconds % 60, "Seconds"]
      ];

      values.forEach(([value, unit]) => {
        const item = el("div");

        item.append(
          el("strong", "", String(value)),
          el("span", "", unit)
        );

        container.append(item);
      });
    };

    update();

    timers.set(root, setInterval(update, 1000));

    return container;
  }

  function createSection(key, content, preview) {
    const section = el("section", "nb-section");
    section.id = key;

    const container = el("div", "nb-container");
    const heading = string(
      content.heading,
      labels[key] || ""
    );

    container.append(el("h2", "nb-centred", heading));

    const description = string(
      content.description ||
      content.text ||
      content.body ||
      content.story ||
      content.message
    );

    if (key === "gallery" || key === "post_event_gallery") {
      const gallery = el("div", "nb-gallery");

      array(content.images || content.photos).forEach(entry => {
        const item = typeof entry === "string"
          ? { url: entry }
          : object(entry);

        const photo = image(
          item.url || item.src,
          item.alt || item.caption,
          "",
          preview
        );

        if (!photo) {
          return;
        }

        const figure = el("figure");
        figure.append(photo);

        if (item.caption) {
          figure.append(
            el("figcaption", "", string(item.caption))
          );
        }

        gallery.append(figure);
      });

      if (description) {
        container.append(
          el("p", "nb-centred", description)
        );
      }

      container.append(gallery);

    } else if (key === "schedule") {
      const timeline = el("div", "nb-timeline");

      array(content.items || content.events).forEach(entry => {
        const item = object(entry);
        const row = el("div", "nb-timeline-item");
        const details = el("div");

        details.append(
          el("h3", "", string(item.title || item.name)),
          el("p", "", string(item.description))
        );

        row.append(
          el("div", "nb-timeline-time", string(item.time)),
          details
        );

        timeline.append(row);
      });

      container.append(timeline);

    } else if (key === "faq") {
      const list = el("div", "nb-faq");

      array(content.items || content.questions).forEach(entry => {
        const item = object(entry);
        const details = el("details");

        details.append(
          el("summary", "", string(item.question)),
          el("p", "", string(item.answer))
        );

        list.append(details);
      });

      container.append(list);

    } else {
      const body = el("div");
      const photo = image(
        content.image || content.image_url,
        content.image_alt || heading,
        "nb-section-photo",
        preview
      );

      if (description) {
        body.append(el("p", "", description));
      }

      if (content.name) {
        body.append(el("h3", "", string(content.name)));
      }

      if (content.address) {
        body.append(el("p", "", string(content.address)));
      }

      const externalLink = link(
        content.url || content.map_url,
        key === "venue" ? "Get directions" : "More information"
      );

      if (externalLink) {
        body.append(externalLink);
      }

      if (photo) {
        const split = el("div", "nb-split");
        split.append(photo, body);
        container.append(split);
      } else {
        body.classList.add("nb-centred");
        container.append(body);
      }

      const items = array(content.items);

      if (items.length) {
        const cards = el("div", "nb-cards");

        items.forEach(entry => {
          const item = object(entry);
          const card = el("article", "nb-card");

          card.append(
            el("h3", "", string(item.name || item.title)),
            el("p", "", string(item.description))
          );

          const button = link(item.url, "Find out more");

          if (button) {
            card.append(button);
          }

          cards.append(card);
        });

        container.append(cards);
      }
    }

    section.append(container);

    return section;
  }

  function render(root, data, options = {}) {
    if (!(root instanceof HTMLElement)) {
      throw new Error("Website container not found");
    }

    clearInterval(timers.get(root));
    timers.delete(root);

    const site = object(data);
    const settings = object(site.settings);
    const sections = array(site.sections);
    const preview = options.preview === true;

    const features = new Set(
      array(site.features).filter(
        value => typeof value === "string"
      )
    );

    const heroRecord = sections.find(
      section => section.section_key === "hero"
    );

    const hero = object(heroRecord?.content);

    const title = string(
      hero.couple_names ||
      hero.event_name ||
      hero.title ||
      site.website_name,
      "Welcome"
    );

    const eventDate = string(
      hero.wedding_date ||
      hero.event_date ||
      hero.date
    );

    const theme = themes.has(site.template_key)
      ? site.template_key
      : "modern";

    root.replaceChildren();
    root.classList.add("nb-site");
    root.removeAttribute("style");
    root.dataset.theme = theme;

    applyDesign(root, settings);

    const visibleSections = sections
      .filter(section =>
        section &&
        section.is_visible === 1 &&
        Object.prototype.hasOwnProperty.call(
          featureMap,
          section.section_key
        ) &&
        features.has(featureMap[section.section_key])
      )
      .sort(
        (a, b) =>
          Number(a.display_order || 0) -
          Number(b.display_order || 0)
      );

    const header = el("header", "nb-header");
    const brand = el("a", "nb-brand", title);

    brand.href = "#home";

    const nav = el("nav", "nb-nav");
    nav.setAttribute("aria-label", "Website navigation");

    visibleSections.forEach(section => {
      const anchor = el(
        "a",
        "",
        labels[section.section_key]
      );

      anchor.href = "#" + section.section_key;
      nav.append(anchor);
    });

    header.append(brand, nav);
    root.append(header);

    const main = el("main");
    main.id = "home";

    const heroSection = el("section", "nb-hero");
    const heroPhoto = image(
      hero.image || hero.image_url,
      hero.image_alt,
      "nb-hero-photo",
      preview
    );

    if (heroPhoto) {
      heroSection.classList.add("has-photo");
      heroSection.append(heroPhoto);
    }

    const heroInner = el("div", "nb-hero-inner");

    heroInner.append(
      el(
        "div",
        "nb-eyebrow",
        string(
          hero.heading,
          site.website_type === "wedding"
            ? "Together with love"
            : "Welcome"
        )
      ),
      el("h1", "", title)
    );

    if (eventDate) {
      heroInner.append(
        el("p", "nb-date", dateLabel(eventDate))
      );
    }

    if (hero.welcome_message) {
      heroInner.append(
        el("p", "", string(hero.welcome_message))
      );
    }

    if (features.has("countdown") && eventDate) {
      const timer = countdown(root, eventDate);

      if (timer) {
        heroInner.append(timer);
      }
    }

    heroSection.append(heroInner);
    main.append(heroSection);

    visibleSections.forEach(section => {
      main.append(
        createSection(
          section.section_key,
          object(section.content),
          preview
        )
      );
    });

    root.append(main);

    const footer = el("footer", "nb-footer");

    footer.append(el("p", "", title));

    const credit = el("small");
    const creditLink = el("a", "", "No Beige Websites");

    creditLink.href = "https://nobeigewebsites.co.uk";
    creditLink.target = "_blank";
    creditLink.rel = "noopener noreferrer";

    credit.append(
      document.createTextNode("Website by "),
      creditLink
    );

    footer.append(credit);
    root.append(footer);
  }

  window.NoBeigeSite = Object.freeze({
    render,
    contrast,
    readableText
  });

  const root = document.getElementById("customer-site");
  const source = document.getElementById("site-data");

  if (root && source) {
    try {
      render(root, JSON.parse(source.textContent));
    } catch (error) {
      root.replaceChildren(
        el("p", "", "This website is temporarily unavailable.")
      );
    }
  }
})();
