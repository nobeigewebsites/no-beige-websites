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

  function connectWeddingDemos() {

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

      if (link.dataset.demoConnected === 'true') return;

      link.dataset.demoConnected = 'true';

      const buttons = document.createElement('div');

      buttons.className = 'wedding-collection-buttons';

      const demoLink = document.createElement('a');

      demoLink.href = 'wedding-demo.html?theme=' + design;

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

  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      connectWeddingDemos
    );
  } else {
    connectWeddingDemos();
  }

})();
