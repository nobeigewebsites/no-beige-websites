(() => {
  'use strict';

  const designs = {
    botanical: 'Botanical',
    luxe: 'Luxe',
    bohemian: 'Bohemian',
    modern: 'Modern',
    romantic: 'Romantic',
    destination: 'Destination'
  };

  function initialiseCollection() {

    const cards = [];

    document.querySelectorAll('a[href]').forEach(link => {

      let url;

      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (!url.pathname.endsWith('/contact.html')) return;

      const design = (
        url.searchParams.get('design') || ''
      ).trim().toLowerCase();

      if (!Object.hasOwn(designs, design)) return;

      const card = link.closest('article');

      if (card) cards.push(card);

      const buttons = document.createElement('div');
      buttons.className = 'wedding-collection-buttons';

      const demoLink = document.createElement('a');

      demoLink.href =
        'wedding-demo.html?theme=' + design;

      demoLink.className = 'wedding-collection-demo';

      demoLink.textContent = 'VIEW LIVE DEMO →';

      demoLink.setAttribute(
        'aria-label',
        'View the ' + designs[design] + ' wedding website demo'
      );

      const enquiryLink = document.createElement('a');

      enquiryLink.href =
        'contact.html?category=Wedding%20website' +
        '&service=New%20website' +
        '&design=' + encodeURIComponent(designs[design]);

      enquiryLink.className = 'wedding-collection-enquiry';

      enquiryLink.textContent = 'CHOOSE THIS DESIGN';

      buttons.append(demoLink, enquiryLink);

      link.replaceWith(buttons);

    });

    if (document.getElementById('bespoke-wedding-design')) {
      return;
    }

    const collection =
      document.getElementById('wedding-designs');

    if (!collection) return;

    const bespoke = document.createElement('article');

    bespoke.id = 'bespoke-wedding-design';
    bespoke.className = 'wedding-bespoke-card';

    bespoke.innerHTML = `
      <div class="wedding-bespoke-art" aria-hidden="true">

        <div class="wedding-bespoke-paper">
          <span>THE WEDDING OF</span>
          <strong>You &amp; Yours</strong>
          <small>YOUR LOVE. YOUR STYLE.</small>
        </div>

        <div class="wedding-bespoke-screen">
          <div class="wedding-bespoke-browser">
            ● ● ●
          </div>
          <div class="wedding-bespoke-screen-content">
            <small>OUR LOVE STORY</small>
            <strong>Beautifully Yours.</strong>
            <span>YOUR VERY OWN WEBSITE</span>
          </div>
        </div>

      </div>

      <div class="wedding-bespoke-copy">

        <span class="wedding-bespoke-kicker">
          07 ◆ THE YOUR DESIGN COLLECTION
        </span>

        <h3>Your wedding. Your rules.</h3>

        <p>
          Already have a wedding design you absolutely love?
          Why change it just because you need a website?
        </p>

        <p>
          Send us your wedding invitations, Canva designs,
          mood boards, colours, artwork or inspiration.
          We'll create a website that feels like a natural
          extension of your special day.
        </p>

        <ul>
          <li>Match your existing wedding stationery</li>
          <li>Use your own colours and artwork</li>
          <li>Share your own design inspiration</li>
          <li>Personalise your chosen wedding package</li>
        </ul>

        <div class="wedding-bespoke-price">
          <span>PACKAGES FROM</span>
          <strong>£39</strong>
        </div>

        <p class="wedding-bespoke-note">
          Adapting your supplied design to our existing
          website structure is included in your package.
          Completely bespoke layouts and additional
          functionality are quoted separately.
        </p>

        <div class="wedding-collection-buttons">

          <a class="wedding-collection-demo"
             href="contact.html?category=Wedding%20website&amp;service=New%20website&amp;design=Bespoke">
            BRING MY DESIGN TO LIFE →
          </a>

        </div>

      </div>
    `;

    const lastCard = cards[cards.length - 1];

    if (lastCard && lastCard.parentElement) {
      lastCard.parentElement.insertAdjacentElement(
        'afterend',
        bespoke
      );
    } else {
      collection.appendChild(bespoke);
    }

  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      initialiseCollection
    );
  } else {
    initialiseCollection();
  }

})();
