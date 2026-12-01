/* ======================================================
   NO BEIGE WEBSITES
   COOKIE CONSENT + GOOGLE ANALYTICS
   ====================================================== */

(function () {

  'use strict';


  /* ======================================================
     CONFIGURATION
     ====================================================== */

  const MEASUREMENT_ID = 'G-9L3397MG7G';

  const CONSENT_KEY = 'noBeigeAnalyticsConsent';

  const DISABLE_KEY = 'ga-disable-' + MEASUREMENT_ID;

  let analyticsLoaded = false;

  let sessionChoice = null;

  let previousFocus = null;


  /* ======================================================
     GOOGLE ANALYTICS INITIALISATION
     ====================================================== */

  window.dataLayer = window.dataLayer || [];

  window.gtag = window.gtag || function () {

    window.dataLayer.push(arguments);

  };


  /* Disable analytics until consent is confirmed */

  window[DISABLE_KEY] = true;


  /* Default consent settings */

  window.gtag('consent', 'default', {

    analytics_storage: 'denied',

    ad_storage: 'denied',

    ad_user_data: 'denied',

    ad_personalization: 'denied'

  });


  /* Disable advertising personalisation */

  window.gtag('set', {

    allow_google_signals: false,

    allow_ad_personalization_signals: false

  });


  /* ======================================================
     SAFE CONSENT STORAGE
     ====================================================== */

  function getConsent() {

    try {

      const storedChoice =
        localStorage.getItem(CONSENT_KEY);

      if (
        storedChoice === 'accepted' ||
        storedChoice === 'rejected'
      ) {

        return storedChoice;

      }

    } catch (error) {

      // Browser storage may be unavailable.

    }

    return sessionChoice;

  }


  function saveConsent(choice) {

    sessionChoice = choice;

    try {

      localStorage.setItem(
        CONSENT_KEY,
        choice
      );

    } catch (error) {

      // Continue using the current page's preference.

    }

  }


  /* ======================================================
     LOAD GOOGLE ANALYTICS
     ====================================================== */

  function loadAnalytics() {

    if (analyticsLoaded) {

      return;

    }

    if (getConsent() !== 'accepted') {

      return;

    }

    analyticsLoaded = true;


    const analyticsScript =
      document.createElement('script');

    analyticsScript.id =
      'no-beige-google-analytics';

    analyticsScript.async = true;

    analyticsScript.src =
      'https://www.googletagmanager.com/gtag/js?id=' +
      encodeURIComponent(MEASUREMENT_ID);


    analyticsScript.onerror = function () {

      analyticsLoaded = false;

      analyticsScript.remove();

    };


    window.gtag('js', new Date());


    window.gtag('config', MEASUREMENT_ID, {

      allow_google_signals: false,

      allow_ad_personalization_signals: false,

      cookie_expires: 15552000,

      cookie_update: false

    });


    document.head.appendChild(
      analyticsScript
    );

  }


  /* ======================================================
     ACCEPT ANALYTICS
     ====================================================== */

  function allowAnalytics() {

    window[DISABLE_KEY] = false;

    window.gtag('consent', 'update', {

      analytics_storage: 'granted',

      ad_storage: 'denied',

      ad_user_data: 'denied',

      ad_personalization: 'denied'

    });

    loadAnalytics();

  }


  /* ======================================================
     REMOVE ACCESSIBLE ANALYTICS COOKIES
     ====================================================== */

  function removeAnalyticsCookies() {

    const cookieNames = document.cookie
      .split(';')
      .map(function (cookie) {

        return cookie.trim().split('=')[0];

      })
      .filter(function (name) {

        return (

          name === '_ga' ||

          name.indexOf('_ga_') === 0 ||

          name === '_gid' ||

          name === '_gat' ||

          name.indexOf('_gat_') === 0 ||

          name.indexOf('_gac_') === 0

        );

      });


    const hostname =
      window.location.hostname;


    const hostnameParts =
      hostname.split('.');


    const domains = new Set();

    domains.add('');

    domains.add(hostname);

    domains.add('.' + hostname);


    for (
      let index = 1;
      index < hostnameParts.length - 1;
      index++
    ) {

      const parentDomain =
        hostnameParts.slice(index).join('.');

      domains.add(parentDomain);

      domains.add('.' + parentDomain);

    }


    const paths = new Set();

    paths.add('/');


    const pathParts =
      window.location.pathname
        .split('/')
        .filter(Boolean);


    let currentPath = '';


    pathParts.forEach(function (part) {

      currentPath += '/' + part;

      paths.add(currentPath);

      paths.add(currentPath + '/');

    });


    cookieNames.forEach(function (name) {

      domains.forEach(function (domain) {

        paths.forEach(function (path) {

          let expiredCookie =

            name + '=;' +

            ' Max-Age=0;' +

            ' Expires=Thu, 01 Jan 1970 00:00:00 GMT;' +

            ' Path=' + path + ';';


          if (domain) {

            expiredCookie +=
              ' Domain=' + domain + ';';

          }


          if (
            window.location.protocol === 'https:'
          ) {

            expiredCookie += ' Secure;';

          }


          document.cookie = expiredCookie;

        });

      });

    });

  }


  /* ======================================================
     REJECT OR WITHDRAW ANALYTICS
     ====================================================== */

  function denyAnalytics() {

    window[DISABLE_KEY] = true;

    window.gtag('consent', 'update', {

      analytics_storage: 'denied',

      ad_storage: 'denied',

      ad_user_data: 'denied',

      ad_personalization: 'denied'

    });

    removeAnalyticsCookies();

  }


  /* ======================================================
     APPLY EXISTING CONSENT
     ====================================================== */

  const existingConsent = getConsent();


  if (existingConsent === 'accepted') {

    allowAnalytics();

  } else {

    denyAnalytics();

  }


  /* ======================================================
     COOKIE BANNER + PREFERENCE CONTROLS
     ====================================================== */

  function initialiseCookieControls() {

    const cookieBanner =
      document.getElementById('cookie-banner');

    const acceptCookies =
      document.getElementById('cookie-accept');

    const rejectCookies =
      document.getElementById('cookie-reject');


    /* ====================================================
       COOKIE BANNER VISIBILITY
       ==================================================== */

    function showBanner(moveFocus) {

      if (!cookieBanner) {

        return;

      }

      previousFocus =
        document.activeElement;

      cookieBanner.hidden = false;


      if (moveFocus && acceptCookies) {

        acceptCookies.focus();

      }

    }


    function hideBanner() {

      if (cookieBanner) {

        cookieBanner.hidden = true;

      }


      if (
        previousFocus &&
        typeof previousFocus.focus === 'function' &&
        document.contains(previousFocus)
      ) {

        previousFocus.focus();

      }

      previousFocus = null;

    }


    /* ====================================================
       UPDATE PREFERENCE STATUS
       ==================================================== */

    function updatePreferenceStatus() {

      const preferenceStatus =
        document.getElementById(
          'nb-cookie-preference-status'
        );

      if (!preferenceStatus) {

        return;

      }


      const choice = getConsent();


      if (choice === 'accepted') {

        preferenceStatus.textContent =
          'Current preference: Analytics accepted';

      } else if (choice === 'rejected') {

        preferenceStatus.textContent =
          'Current preference: Analytics rejected';

      } else {

        preferenceStatus.textContent =
          'Current preference: Not selected';

      }

    }


    /* ====================================================
       ADD CURRENT PREFERENCE TO BANNER
       ==================================================== */

    if (cookieBanner) {

      const bannerCopy =
        cookieBanner.querySelector(
          '.cookie-banner-copy'
        );


      if (
        bannerCopy &&
        !document.getElementById(
          'nb-cookie-preference-status'
        )
      ) {

        const preferenceStatus =
          document.createElement('p');

        preferenceStatus.id =
          'nb-cookie-preference-status';

        preferenceStatus.setAttribute(
          'aria-live',
          'polite'
        );

        preferenceStatus.style.fontSize =
          '12px';

        preferenceStatus.style.fontWeight =
          '700';

        preferenceStatus.style.marginTop =
          '12px';

        bannerCopy.appendChild(
          preferenceStatus
        );

      }

    }


    /* ====================================================
       FIRST VISIT
       ==================================================== */

    const currentChoice = getConsent();


    if (
      currentChoice !== 'accepted' &&
      currentChoice !== 'rejected'
    ) {

      showBanner(false);

    } else if (cookieBanner) {

      cookieBanner.hidden = true;

    }


    updatePreferenceStatus();


    /* ====================================================
       ACCEPT BUTTON
       ==================================================== */

    if (acceptCookies) {

      acceptCookies.addEventListener(
        'click',
        function () {

          saveConsent('accepted');

          allowAnalytics();

          updatePreferenceStatus();

          hideBanner();

        }
      );

    }


    /* ====================================================
       REJECT BUTTON
       ==================================================== */

    if (rejectCookies) {

      rejectCookies.addEventListener(
        'click',
        function () {

          const wasAccepted =
            getConsent() === 'accepted';

          saveConsent('rejected');

          denyAnalytics();

          updatePreferenceStatus();

          hideBanner();


          /*
           * Reload after withdrawing previously
           * granted consent so the page starts
           * without the Google Analytics script.
           */

          if (
            wasAccepted &&
            getConsent() === 'rejected'
          ) {

            try {

              if (
                localStorage.getItem(CONSENT_KEY) ===
                'rejected'
              ) {

                window.location.reload();

              }

            } catch (error) {

              // Analytics remains disabled.

            }

          }

        }
      );

    }


    /* ====================================================
       PERMANENT COOKIE SETTINGS BUTTON
       ==================================================== */

    const footerLegal =
      document.querySelector('.footer-legal');


    if (
      footerLegal &&
      cookieBanner &&
      !document.getElementById(
        'nb-cookie-settings'
      )
    ) {

      const settingsButton =
        document.createElement('button');

      settingsButton.type = 'button';

      settingsButton.id =
        'nb-cookie-settings';

      settingsButton.className =
        'nb-cookie-settings-button';

      settingsButton.textContent =
        'COOKIE SETTINGS';

      settingsButton.setAttribute(
        'aria-controls',
        'cookie-banner'
      );


      settingsButton.addEventListener(
        'click',
        function () {

          updatePreferenceStatus();

          showBanner(true);

        }
      );


      footerLegal.appendChild(
        settingsButton
      );

    }


    /* ====================================================
       COOKIE SETTINGS BUTTON STYLING
       ==================================================== */

    if (
      !document.getElementById(
        'nb-cookie-settings-styles'
      )
    ) {

      const settingsStyles =
        document.createElement('style');

      settingsStyles.id =
        'nb-cookie-settings-styles';

      settingsStyles.textContent = `

        .nb-cookie-settings-button {

          appearance: none;

          background: transparent;

          border: 0;

          padding: 0;

          margin: 0;

          color: inherit;

          font: inherit;

          letter-spacing: inherit;

          text-transform: uppercase;

          cursor: pointer;

        }

        .nb-cookie-settings-button:hover {

          text-decoration: underline;

          text-underline-offset: 4px;

        }

        .nb-cookie-settings-button:focus-visible {

          outline: 2px solid currentColor;

          outline-offset: 5px;

        }

        #cookie-banner[hidden] {

          display: none !important;

        }

      `;


      document.head.appendChild(
        settingsStyles
      );

    }


    /* ====================================================
       KEYBOARD ACCESSIBILITY
       ==================================================== */

    document.addEventListener(
      'keydown',
      function (event) {

        if (

          event.key === 'Escape' &&

          cookieBanner &&

          !cookieBanner.hidden &&

          getConsent() !== null

        ) {

          hideBanner();

        }

      }
    );


    /* ====================================================
       SYNCHRONISE CONSENT BETWEEN OPEN TABS
       ==================================================== */

    window.addEventListener(
      'storage',
      function (event) {

        if (

          event.key !== CONSENT_KEY &&

          event.key !== null

        ) {

          return;

        }


        sessionChoice = null;

        const updatedChoice =
          getConsent();


        if (updatedChoice === 'accepted') {

          allowAnalytics();

          hideBanner();

        } else if (
          updatedChoice === 'rejected'
        ) {

          denyAnalytics();

          hideBanner();


          if (analyticsLoaded) {

            window.location.reload();

          }

        } else {

          denyAnalytics();

          showBanner(false);


          if (analyticsLoaded) {

            window.location.reload();

          }

        }


        updatePreferenceStatus();

      }
    );

  }


  /* ======================================================
     START COOKIE CONTROLS
     ====================================================== */

  if (document.readyState === 'loading') {

    document.addEventListener(

      'DOMContentLoaded',

      initialiseCookieControls

    );

  } else {

    initialiseCookieControls();

  }

})();
