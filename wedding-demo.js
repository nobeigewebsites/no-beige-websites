(() => {
  'use strict';

  const themes = {

    botanical: {
      label: 'Botanical',
      first: 'Amelia',
      second: 'Oliver',
      initials: 'A & O',
      date: '12 June 2027',
      countdown: '2027-06-12T14:00:00+01:00',
      location: 'The Willow Estate · Gloucestershire',
      eyebrow: 'Together with their families',
      storyHeading: 'Every love has a story.',
      storyOne: 'It started with a coffee, a conversation that lasted far longer than either of us expected, and a feeling that something rather wonderful had just begun.',
      storyTwo: 'Years of adventures, countryside walks, laughter and countless little memories later, we are ready to begin our next chapter together.',
      ceremony: 'The Willow Garden',
      ceremonyTime: 'Saturday · 2:00 pm',
      address: 'The Willow Estate, Gloucestershire, England',
      reception: 'The Garden Pavilion',
      receptionTime: 'From 3:00 pm',
      receptionDescription: 'Drinks beneath the trees, dinner and dancing under the stars.',
      dress: 'Garden elegance',
      dressDescription: 'Soft colours, summer fabrics and comfortable shoes for the garden.',
      quote: 'In every season, I would choose you.',
      directions: 'The fictional estate is set in the Gloucestershire countryside. Real wedding websites can include directions, parking information and map links.',
      accommodation: 'Local cottages, country inns and nearby hotels can be listed here for guests.',
      gifts: 'Your presence is the greatest gift. We simply cannot wait to celebrate together.',
      deadline: 'Please reply by 12 May 2027.',
      schedule: [
        ['1:30 pm', 'Guest arrival', 'A warm welcome in the gardens.'],
        ['2:00 pm', 'The ceremony', 'The moment we say I do.'],
        ['3:00 pm', 'Drinks & photographs', 'A little sunshine and celebration.'],
        ['4:30 pm', 'Wedding breakfast', 'Good food with our favourite people.'],
        ['7:00 pm', 'First dance', 'Our first dance as a married couple.'],
        ['7:30 pm', 'Evening celebrations', 'Dance the night away.']
      ]
    },

    luxe: {
      label: 'Luxe',
      first: 'Isabella',
      second: 'Alexander',
      initials: 'I & A',
      date: '18 September 2027',
      countdown: '2027-09-18T15:00:00+01:00',
      location: 'The Grand Beaumont · London',
      eyebrow: 'An invitation to celebrate',
      storyHeading: 'A timeless kind of love.',
      storyOne: 'Some encounters change everything. Ours began unexpectedly and grew into a partnership filled with ambition, laughter and extraordinary moments.',
      storyTwo: 'Now we invite the people who mean the most to us to share an elegant evening celebrating everything we have become together.',
      ceremony: 'The Beaumont Ballroom',
      ceremonyTime: 'Saturday · 3:00 pm',
      address: 'The Grand Beaumont, London, England',
      reception: 'The Grand Dining Room',
      receptionTime: 'From 4:30 pm',
      receptionDescription: 'Champagne, candlelight, fine dining and an unforgettable evening.',
      dress: 'Black tie',
      dressDescription: 'Evening gowns, tuxedos and elegant formal attire.',
      quote: 'Forever begins with a single extraordinary moment.',
      directions: 'Central London venue information, transport links and arrival arrangements would appear here.',
      accommodation: 'A selection of luxury hotels and agreed guest room rates can be included.',
      gifts: 'Celebrating with you is more than enough. Optional registry details can be added here.',
      deadline: 'Please reply by 18 August 2027.',
      schedule: [
        ['2:30 pm', 'Champagne arrival', 'Join us in the reception lounge.'],
        ['3:00 pm', 'The ceremony', 'Our forever begins.'],
        ['4:30 pm', 'Cocktail reception', 'Champagne and photographs.'],
        ['6:00 pm', 'Formal dinner', 'An evening of fine dining.'],
        ['8:00 pm', 'First dance', 'The ballroom opens.'],
        ['8:30 pm', 'Evening entertainment', 'Celebrate into the night.']
      ]
    },

    bohemian: {
      label: 'Bohemian',
      first: 'Willow',
      second: 'Noah',
      initials: 'W & N',
      date: '24 July 2027',
      countdown: '2027-07-24T14:30:00+01:00',
      location: 'Wildflower Meadow · Somerset',
      eyebrow: 'Love, laughter & a little wild magic',
      storyHeading: 'Wild hearts, one adventure.',
      storyOne: 'Our story is made of spontaneous road trips, muddy boots, music festivals and evenings watching the sun disappear behind the hills.',
      storyTwo: 'We wanted a wedding that feels like us: relaxed, a little unconventional, surrounded by nature and all the people we love.',
      ceremony: 'The Wildflower Meadow',
      ceremonyTime: 'Saturday · 2:30 pm',
      address: 'Wildflower Meadow, Somerset, England',
      reception: 'The Festival Tipis',
      receptionTime: 'From 3:30 pm',
      receptionDescription: 'Street food, acoustic music, fairy lights and dancing barefoot if you fancy.',
      dress: 'Relaxed bohemian',
      dressDescription: 'Earthy colours, flowing fabrics and whatever makes you feel wonderful.',
      quote: 'Home is wherever our adventures take us together.',
      directions: 'Countryside arrival instructions, parking and accessible routes can be provided here.',
      accommodation: 'Camping, glamping and nearby accommodation options can be shared with guests.',
      gifts: 'Bring yourselves, your dancing shoes and your favourite stories.',
      deadline: 'Please reply by 24 June 2027.',
      schedule: [
        ['2:00 pm', 'Welcome to the meadow', 'Find a drink and settle in.'],
        ['2:30 pm', 'Our ceremony', 'A little magic beneath the sky.'],
        ['3:30 pm', 'Music & mingling', 'Enjoy the afternoon.'],
        ['5:00 pm', 'Feast time', 'Relaxed dining in the tipis.'],
        ['7:00 pm', 'Golden hour', 'Photographs and our first dance.'],
        ['8:00 pm', 'Festival celebrations', 'Music, dancing and fairy lights.']
      ]
    },

    modern: {
      label: 'Modern',
      first: 'Alex',
      second: 'Jordan',
      initials: 'A / J',
      date: '4 September 2027',
      countdown: '2027-09-04T15:00:00+01:00',
      location: 'Studio 27 · Manchester',
      eyebrow: 'One day. Two people. All our favourites.',
      storyHeading: 'This is us.',
      storyOne: 'We met, we clicked, and life became infinitely more interesting. No elaborate fairytale required.',
      storyTwo: 'We are getting married our way. Good music, brilliant food, our favourite people and absolutely no unnecessary fuss.',
      ceremony: 'Studio 27',
      ceremonyTime: 'Saturday · 3:00 pm',
      address: 'Studio 27, Manchester, England',
      reception: 'The Loft',
      receptionTime: 'From 4:00 pm',
      receptionDescription: 'Contemporary dining, cocktails and a seriously good playlist.',
      dress: 'Modern occasionwear',
      dressDescription: 'Sharp, stylish or simply yourself. Black and white are welcome.',
      quote: 'No grand rules. Just us.',
      directions: 'City centre transport, taxi information and parking arrangements can be included here.',
      accommodation: 'Guests can choose from nearby city hotels and apartments.',
      gifts: 'No gifts necessary. Just turn up ready for a brilliant night.',
      deadline: 'RSVP by 4 August 2027.',
      schedule: [
        ['2:30 pm', 'Doors open', 'Arrive, grab a drink.'],
        ['3:00 pm', 'The ceremony', 'The important bit.'],
        ['4:00 pm', 'Cocktails', 'Catch up and celebrate.'],
        ['5:30 pm', 'Dinner', 'Good food. Great company.'],
        ['7:30 pm', 'First dance', 'Then everyone joins in.'],
        ['8:00 pm', 'The party', 'Let the playlist do its thing.']
      ]
    },

    romantic: {
      label: 'Romantic',
      first: 'Charlotte',
      second: 'Emily',
      initials: 'C & E',
      date: '14 August 2027',
      countdown: '2027-08-14T14:00:00+01:00',
      location: 'Rosewood House · Surrey',
      eyebrow: 'With love, we invite you',
      storyHeading: 'Written in the stars.',
      storyOne: 'From the very first moment, there was something wonderfully familiar about being together. A friendship became a love story we never wanted to end.',
      storyTwo: 'Surrounded by flowers, family and our closest friends, we are finally celebrating the beautiful life we have built together.',
      ceremony: 'The Rose Garden',
      ceremonyTime: 'Saturday · 2:00 pm',
      address: 'Rosewood House, Surrey, England',
      reception: 'The Rosewood Orangery',
      receptionTime: 'From 3:00 pm',
      receptionDescription: 'A romantic afternoon of flowers, music, beautiful food and heartfelt celebrations.',
      dress: 'Romantic summer elegance',
      dressDescription: 'Pastels, floral prints and elegant summer occasionwear.',
      quote: 'Of all the beautiful things in this world, my favourite is us.',
      directions: 'Country house directions, parking arrangements and guest transport can be listed here.',
      accommodation: 'Nearby boutique hotels and charming guesthouses can be recommended.',
      gifts: 'Your love and company mean more to us than anything.',
      deadline: 'Please reply by 14 July 2027.',
      schedule: [
        ['1:30 pm', 'A warm welcome', 'Join us in the rose gardens.'],
        ['2:00 pm', 'The ceremony', 'Our promises to one another.'],
        ['3:00 pm', 'Garden reception', 'Drinks and photographs.'],
        ['4:30 pm', 'Wedding breakfast', 'A beautiful meal together.'],
        ['7:00 pm', 'Our first dance', 'A moment to remember.'],
        ['7:30 pm', 'Evening celebration', 'Love, laughter and dancing.']
      ]
    },

    destination: {
      label: 'Destination',
      first: 'Lucia',
      second: 'Daniel',
      initials: 'L & D',
      date: '10 July 2027',
      countdown: '2027-07-10T17:00:00+02:00',
      location: 'Villa del Sole · Amalfi Coast, Italy',
      eyebrow: 'Amore, sole e felicità',
      storyHeading: 'La nostra storia.',
      storyOne: 'We fell in love with each other, then fell in love with Italy. Long lunches, winding coastal roads and sunsets over the Mediterranean became some of our favourite memories.',
      storyTwo: 'There was only one place we could imagine beginning our married life. Join us for a little Italian adventure and a celebration beneath the summer sun.',
      ceremony: 'Villa del Sole Terrace',
      ceremonyTime: 'Saturday · 5:00 pm',
      address: 'Villa del Sole, Amalfi Coast, Italy',
      reception: 'The Lemon Garden',
      receptionTime: 'From 6:00 pm',
      receptionDescription: 'Aperitivo, Italian dining, limoncello and dancing beneath the Mediterranean stars.',
      dress: 'Mediterranean summer chic',
      dressDescription: 'Light fabrics, summer colours and elegant, comfortable footwear.',
      quote: 'La vita è più bella insieme. Life is more beautiful together.',
      directions: 'Airport transfers, local transport, arrival instructions and travel guidance can be included for destination guests.',
      accommodation: 'Coastal hotels, apartments and recommended places to stay can be listed here.',
      gifts: 'Travelling to celebrate with us is already the most wonderful gift.',
      deadline: 'Please reply by 10 May 2027.',
      schedule: [
        ['4:30 pm', 'Benvenuti', 'Welcome drinks overlooking the sea.'],
        ['5:00 pm', 'The ceremony', 'Our vows beneath the Italian sun.'],
        ['6:00 pm', 'Aperitivo', 'Italian drinks and little bites.'],
        ['7:30 pm', 'La cena', 'A Mediterranean wedding feast.'],
        ['9:00 pm', 'First dance', 'A little romance beneath the stars.'],
        ['9:30 pm', 'La festa', 'Music, dancing and celebration.']
      ]
    }

  };

  const $ = id => document.getElementById(id);

  let currentTheme = 'botanical';
  let countdownTimer;

  function setText(id, value) {
    const element = $(id);

    if (element) {
      element.textContent = value;
    }
  }

  function validTheme(theme) {
    return Object.prototype.hasOwnProperty.call(
      themes, theme
    );
  }

  function renderTimeline(items) {

    const timeline = $('timeline');
    timeline.replaceChildren();

    items.forEach(([time, heading, description]) => {

      const article = document.createElement('article');
      article.className = 'timeline-item';

      const timeElement = document.createElement('span');
      timeElement.className = 'timeline-time';
      timeElement.textContent = time;

      const copy = document.createElement('div');

      const title = document.createElement('h3');
      title.textContent = heading;

      const paragraph = document.createElement('p');
      paragraph.textContent = description;

      copy.append(title, paragraph);
      article.append(timeElement, copy);

      timeline.appendChild(article);

    });

  }

  function renderFAQs(theme) {

    const questions = [
      [
        'What time should I arrive?',
        'Please follow the arrival time shown in the wedding schedule.'
      ],
      [
        'What is the dress code?',
        theme.dressDescription
      ],
      [
        'Can I bring an additional guest?',
        'Please check your personal invitation for the guests included.'
      ],
      [
        'What if I have dietary requirements?',
        'Let the couple know when completing your RSVP so arrangements can be discussed.'
      ],
      [
        'Where can I stay?',
        theme.accommodation
      ],
      [
        'When should I RSVP?',
        theme.deadline
      ],
      [
        'Is this a real wedding?',
        'No. This is a fictional No Beige wedding website demonstration.'
      ]
    ];

    const list = $('faq-list');
    list.replaceChildren();

    questions.forEach(([question, answer]) => {

      const details = document.createElement('details');

      const summary = document.createElement('summary');
      summary.textContent = question;

      const paragraph = document.createElement('p');
      paragraph.textContent = answer;

      details.append(summary, paragraph);
      list.appendChild(details);

    });

  }

  function updateCountdown() {

    const target = new Date(
      themes[currentTheme].countdown
    ).getTime();

    const difference = Math.max(
      0,
      target - Date.now()
    );

    const seconds = Math.floor(difference / 1000);

    setText('days', String(
      Math.floor(seconds / 86400)
    ).padStart(2, '0'));

    setText('hours', String(
      Math.floor((seconds % 86400) / 3600)
    ).padStart(2, '0'));

    setText('minutes', String(
      Math.floor((seconds % 3600) / 60)
    ).padStart(2, '0'));

    setText('seconds', String(
      seconds % 60
    ).padStart(2, '0'));

    setText(
      'countdown-message',
      difference === 0
        ? 'Our special day has arrived!'
        : ''
    );

  }

  /* PHOTO ENGINE
     Local images only.
     Decorative backgrounds remain until images exist.
  */

  function loadThemePhotos(themeName) {

    const images = {
      'hero-photo': 'hero.webp',
      'story-photo': 'story.webp',
      'quote-photo': 'venue.webp',
      'gallery-photo-1': 'gallery-1.webp',
      'gallery-photo-2': 'gallery-2.webp',
      'gallery-photo-3': 'gallery-3.webp',
      'gallery-photo-4': 'gallery-4.webp'
    };

    Object.entries(images).forEach(([id, filename]) => {

      const element = $(id);

      if (!element) return;

      element.style.removeProperty('background-image');
      element.style.removeProperty('--photo');
      element.classList.remove('has-photo');

      const path =
        'images/weddings/' +
        themeName + '/' + filename;

      const image = new Image();

      image.onload = () => {

        if (currentTheme !== themeName) return;

        if (element.classList.contains('photo-frame')) {

          element.style.setProperty(
            '--photo',
            'url("' + path + '")'
          );

          element.classList.add('has-photo');

        } else {

          element.style.backgroundImage =
            'url("' + path + '")';

        }

      };

      image.onerror = () => {
        // Keep the collection's decorative fallback.
      };

      image.src = path;

    });

  }

  function resetForms() {

    $('rsvp-form').reset();
    $('guestbook-form').reset();

    $('rsvp-result').hidden = true;
    $('rsvp-result').textContent = '';

    $('guestbook-preview').replaceChildren();

    updateAttendance();

  }

  function applyTheme(themeName) {

    if (!validTheme(themeName)) {
      themeName = 'botanical';
    }

    currentTheme = themeName;

    const theme = themes[themeName];

    document.body.dataset.theme = themeName;

    document.title =
      theme.first + ' & ' + theme.second +
      ' | ' + theme.label + ' Wedding Demo';

    $('theme-select').value = themeName;

    $('choose-design').href =
      'contact.html?category=Wedding%20website' +
      '&service=New%20website' +
      '&design=' + encodeURIComponent(theme.label);

    setText('monogram', theme.initials);
    setText('first-name', theme.first);
    setText('second-name', theme.second);
    setText('hero-eyebrow', theme.eyebrow);
    setText('hero-date', theme.date);
    setText('hero-location', theme.location);

    setText('story-heading', theme.storyHeading);
    setText('story-text-one', theme.storyOne);
    setText('story-text-two', theme.storyTwo);

    setText(
      'story-signature',
      theme.first + ' & ' + theme.second
    );

    setText('ceremony-venue', theme.ceremony);
    setText('ceremony-time', theme.ceremonyTime);
    setText('ceremony-address', theme.address);

    setText('reception-venue', theme.reception);
    setText('reception-time', theme.receptionTime);

    setText(
      'reception-description',
      theme.receptionDescription
    );

    setText('dress-code', theme.dress);
    setText('dress-description', theme.dressDescription);

    setText('wedding-quote', theme.quote);

    setText('travel-directions', theme.directions);
    setText('accommodation', theme.accommodation);
    setText('gift-message', theme.gifts);
    setText('rsvp-deadline', theme.deadline);

    setText(
      'closing-names',
      theme.first + ' & ' + theme.second
    );

    renderTimeline(theme.schedule);
    renderFAQs(theme);

    loadThemePhotos(themeName);
    resetForms();

    clearInterval(countdownTimer);

    updateCountdown();

    countdownTimer = setInterval(
      updateCountdown,
      1000
    );

    const url = new URL(window.location.href);

    url.searchParams.set('theme', themeName);

    history.replaceState(null, '', url);

  }

  /* MOBILE NAVIGATION */

  const menuButton = $('menu-toggle');
  const menu = $('wedding-nav');

  function closeMenu() {

    menu.classList.remove('is-open');

    menuButton.setAttribute(
      'aria-expanded',
      'false'
    );

    menuButton.textContent = 'Menu ☰';

  }

  menuButton.addEventListener('click', () => {

    const open = menu.classList.toggle('is-open');

    menuButton.setAttribute(
      'aria-expanded',
      String(open)
    );

    menuButton.textContent =
      open ? 'Close ×' : 'Menu ☰';

  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', event => {

    if (
      event.key === 'Escape' &&
      menu.classList.contains('is-open')
    ) {

      closeMenu();
      menuButton.focus();

    }

  });

  /* RSVP DEMONSTRATION */

  function updateAttendance() {

    const selected = document.querySelector(
      'input[name="attendance-demo"]:checked'
    );

    const attending =
      selected && selected.value === 'yes';

    $('attendance-details').hidden = !attending;

    $('meal-choice').disabled = !attending;
    $('dietary').disabled = !attending;

  }

  document.querySelectorAll(
    'input[name="attendance-demo"]'
  ).forEach(input => {

    input.addEventListener(
      'change',
      updateAttendance
    );

  });

  $('rsvp-form').addEventListener('submit', event => {

    event.preventDefault();

    const guest = $('guest-name').value.trim();

    const attendance = document.querySelector(
      'input[name="attendance-demo"]:checked'
    ).value;

    const result = $('rsvp-result');

    result.replaceChildren();

    const heading = document.createElement('strong');

    heading.textContent =
      'Thank you, ' + (guest || 'Demo Guest') + '!';

    const message = document.createElement('p');

    message.textContent =
      attendance === 'yes'
        ? 'Your demonstration response is: Joyfully accepts.'
        : 'Your demonstration response is: Regretfully declines.';

    const note = document.createElement('small');

    note.textContent =
      'Preview only. No response has been submitted or saved.';

    result.append(heading, message, note);

    result.hidden = false;

  });

  /* GUESTBOOK DEMONSTRATION */

  $('guestbook-form').addEventListener(
    'submit',
    event => {

      event.preventDefault();

      const name = $('guestbook-name').value.trim();
      const message = $('guestbook-message').value.trim();

      if (!name || !message) return;

      const entry = document.createElement('article');
      entry.className = 'guestbook-entry';

      const author = document.createElement('strong');
      author.textContent = name;

      const text = document.createElement('p');
      text.textContent = message;

      entry.append(author, text);

      $('guestbook-preview').prepend(entry);

      while ($('guestbook-preview').children.length > 5) {
        $('guestbook-preview').lastElementChild.remove();
      }

      $('guestbook-message').value = '';

    }
  );

  /* THEME SELECTOR */

  $('theme-select').addEventListener(
    'change',
    event => {

      applyTheme(event.target.value);

      window.scrollTo({
        top: 0,
        behavior: 'auto'
      });

    }
  );

  const initialTheme = new URLSearchParams(
    window.location.search
  ).get('theme');

  applyTheme(
    validTheme(initialTheme)
      ? initialTheme
      : 'botanical'
  );

  // Enable forms only after their preview handlers
  // have been successfully installed.

  $('rsvp-form')
    .querySelector('button[type="submit"]')
    .disabled = false;

  $('guestbook-form')
    .querySelector('button[type="submit"]')
    .disabled = false;

})();
