(() => {
  'use strict';

  function addDesignInspiration() {

    const form = document.getElementById('contact-form');

    if (!form) return;

    if (document.getElementById('design-inspiration-section')) {
      return;
    }

    const message = document.getElementById('message');

    if (!message) return;

    const messageField =
      message.closest('.nb-contact-field') ||
      message.closest('.contact-field');

    if (!messageField) return;

    const section = document.createElement('div');

    section.id = 'design-inspiration-section';

    section.className =
      'nb-contact-field nb-contact-full design-inspiration-section';

    section.innerHTML = `
      <span class="design-inspiration-kicker">
        YOUR IDEAS ◆ YOUR PERSONALITY
      </span>

      <h3>Already have a design in mind?</h3>

      <p>
        You don't have to start from scratch.
        Share your own designs, branding, invitations,
        mood boards or inspiration.
      </p>

      <label for="design-preference">
        DESIGN PREFERENCE
      </label>

      <select id="design-preference"
              name="Design Preference">

        <option value="">Choose an option (optional)</option>

        <option value="Use a No Beige collection">
          Use a No Beige collection
        </option>

        <option value="Adapt my existing design">
          Adapt my existing design
        </option>

        <option value="Create something completely bespoke">
          Create something completely bespoke
        </option>

        <option value="Help me decide">
          Help me decide
        </option>

      </select>

      <label for="design-inspiration-links">
        DESIGN INSPIRATION LINKS
      </label>

      <textarea
        id="design-inspiration-links"
        name="Design Inspiration Links"
        rows="3"
        maxlength="4000"
        placeholder="Canva, Pinterest, Google Drive, Dropbox or website inspiration links..."
      ></textarea>

      <small>
        Please use view-only sharing links.
        Only share material you have permission to use.
        Do not include passwords or confidential information.
      </small>

      <label for="design-colours">
        PREFERRED COLOURS OR STYLE
      </label>

      <input
        type="text"
        id="design-colours"
        name="Preferred Colours and Style"
        maxlength="500"
        placeholder="Sage green, blush pink, minimalist, vintage..."
      >

      <div class="design-inspiration-note">
        Have artwork, invitations or photographs saved
        on your device? Mention them in your enquiry
        and we'll arrange how to send them securely.
      </div>
    `;

    messageField.insertAdjacentElement(
      'beforebegin',
      section
    );

    const params =
      new URLSearchParams(window.location.search);

    const design = (
      params.get('design') || ''
    ).toLowerCase();

    if (design === 'bespoke') {

      document.getElementById('design-preference').value =
        'Adapt my existing design';

    }

    const weddingDesign =
      document.getElementById('design');

    if (weddingDesign) {

      weddingDesign.addEventListener('change', () => {

        if (weddingDesign.value === 'Bespoke') {

          document.getElementById('design-preference').value =
            'Adapt my existing design';

        }

      });

    }

  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      addDesignInspiration
    );

  } else {

    addDesignInspiration();

  }

})();
