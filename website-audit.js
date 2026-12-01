/* =====================================================
   NO BEIGE WEBSITE HEALTH CHECK
   AUDIT ENGINE V1
   ===================================================== */

(function () {

  'use strict';

  /* Replace this with your Cloudflare Worker URL */

 const API_ENDPOINT = 'https://no-beige-audit.nobeigewebsites.workers.dev';

  const CATEGORIES = [
    {
      id: 'performance',
      name: 'Performance',
      description: 'Loading speed and responsiveness.'
    },
    {
      id: 'seo',
      name: 'SEO',
      description: 'Technical search visibility foundations.'
    },
    {
      id: 'accessibility',
      name: 'Accessibility',
      description: 'Automatically detectable accessibility issues.'
    },
    {
      id: 'best-practices',
      name: 'Best Practices',
      description: 'Technical quality and browser best practices.'
    }
  ];

  const METRICS = [
    {
      id: 'first-contentful-paint',
      name: 'First Contentful Paint',
      description: 'When the first visible content appears.'
    },
    {
      id: 'largest-contentful-paint',
      name: 'Largest Contentful Paint',
      description: 'When the largest visible content element appears.'
    },
    {
      id: 'speed-index',
      name: 'Speed Index',
      description: 'How quickly the visible page fills with content.'
    },
    {
      id: 'total-blocking-time',
      name: 'Total Blocking Time',
      description: 'Time spent blocked by long-running tasks.'
    },
    {
      id: 'cumulative-layout-shift',
      name: 'Layout Stability',
      description: 'How much content unexpectedly moves.'
    },
    {
      id: 'interactive',
      name: 'Time to Interactive',
      description: 'Estimated time until the page becomes interactive.'
    }
  ];

  const ADVICE = {
    'largest-contentful-paint': {
      title: 'Improve your main content loading time',
      impact: 'Visitors may have to wait too long before seeing your main content.',
      action: 'Review image sizes, server response times and resources delaying the main content.'
    },
    'first-contentful-paint': {
      title: 'Make your website appear sooner',
      impact: 'Slow initial loading can create a poor first impression.',
      action: 'Review resources that delay the first visible content.'
    },
    'total-blocking-time': {
      title: 'Improve website responsiveness',
      impact: 'Visitors may experience delays when trying to interact with your website.',
      action: 'Review unnecessary scripts and processing-heavy features.'
    },
    'cumulative-layout-shift': {
      title: 'Stop content jumping around',
      impact: 'Unexpected movement can make reading and clicking frustrating.',
      action: 'Review image dimensions, fonts and dynamically inserted content.'
    },
    'render-blocking-resources': {
      title: 'Reduce resources delaying your website',
      impact: 'Some resources may prevent visitors from seeing content quickly.',
      action: 'Review how stylesheets and scripts are loaded.'
    },
    'unused-javascript': {
      title: 'Reduce unnecessary JavaScript',
      impact: 'Unused scripts can increase loading times and processing requirements.',
      action: 'Identify scripts and features that are not needed.'
    },
    'unused-css-rules': {
      title: 'Reduce unnecessary stylesheet code',
      impact: 'Unused styling can add unnecessary page weight.',
      action: 'Review and streamline stylesheet resources.'
    },
    'uses-optimized-images': {
      title: 'Optimise your website images',
      impact: 'Large images can slow down your website.',
      action: 'Review image compression and suitable modern formats.'
    },
    'modern-image-formats': {
      title: 'Review your image formats',
      impact: 'Older image formats may use more data than necessary.',
      action: 'Consider efficient image formats where appropriate.'
    },
    'uses-responsive-images': {
      title: 'Improve image sizing',
      impact: 'Visitors may download images larger than their screens require.',
      action: 'Review responsive image sizes for different devices.'
    },
    'image-delivery-insight': {
      title: 'Improve image delivery',
      impact: 'Inefficient image delivery can increase page loading times.',
      action: 'Review image dimensions, compression and delivery methods.'
    },
    'render-blocking-insight': {
      title: 'Improve resource loading',
      impact: 'Important page content may be delayed by other resources.',
      action: 'Review the loading order of scripts and styles.'
    },
    'document-title': {
      title: 'Improve your page title',
      impact: 'Search engines and visitors need a clear description of your page.',
      action: 'Review your page title and its relevance to your content.'
    },
    'meta-description': {
      title: 'Review your search description',
      impact: 'Missing descriptions can reduce control over how pages are presented in search results.',
      action: 'Create relevant, descriptive page metadata.'
    },
    'image-alt': {
      title: 'Improve image accessibility',
      impact: 'Visitors using assistive technology may miss important image information.',
      action: 'Review alternative text for meaningful images.'
    },
    'color-contrast': {
      title: 'Improve text readability',
      impact: 'Low colour contrast can make content difficult to read.',
      action: 'Review text and background colour combinations.'
    },
    'button-name': {
      title: 'Improve button accessibility',
      impact: 'Some visitors may not understand what a button does.',
      action: 'Review accessible button names and labels.'
    },
    'link-name': {
      title: 'Improve link descriptions',
      impact: 'Unclear links can make website navigation difficult.',
      action: 'Review link text and accessible names.'
    },
    'label': {
      title: 'Improve form accessibility',
      impact: 'Missing form labels can make forms difficult to complete.',
      action: 'Review form labels and their associations with input fields.'
    },
    'heading-order': {
      title: 'Improve your content structure',
      impact: 'An inconsistent heading structure can make content harder to navigate.',
      action: 'Review heading levels and page organisation.'
    },
    'is-crawlable': {
      title: 'Review search engine indexing',
      impact: 'The tested page may be prevented from appearing in search results.',
      action: 'Confirm whether indexing restrictions are intentional.'
    },
    'is-on-https': {
      title: 'Review your HTTPS configuration',
      impact: 'Insecure connections may reduce visitor trust and expose transmitted information.',
      action: 'Review your website certificate and HTTPS configuration.'
    },
    'errors-in-console': {
      title: 'Investigate browser errors',
      impact: 'Browser errors may indicate broken or unreliable website functionality.',
      action: 'Review the affected scripts and resources.'
    }
  };

  const form = document.getElementById('audit-form');
  const urlInput = document.getElementById('audit-url');
  const submit = document.getElementById('audit-submit');
  const loading = document.getElementById('audit-loading');
  const results = document.getElementById('audit-results');
  const errorBox = document.getElementById('audit-error');

  let running = false;

  function createElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined) {
      element.textContent = text;
    }

    return element;
  }

  function normaliseURL(value) {

    let input = value.trim();

    if (!input) {
      throw new Error('Please enter your website address.');
    }

    if (!/^[a-z][a-z0-9+.-]*:/i.test(input)) {
      input = 'https://' + input;
    }

    let parsed;

    try {
      parsed = new URL(input);
    } catch {
      throw new Error('Please enter a valid website address.');
    }

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      throw new Error('Only HTTP and HTTPS websites can be tested.');
    }

    if (parsed.username || parsed.password || parsed.port) {
      throw new Error('Please enter a standard public website address.');
    }

    const hostname = parsed.hostname.toLowerCase();

    if (
      !hostname.includes('.') ||
      hostname === 'localhost' ||
      hostname.endsWith('.local') ||
      hostname.endsWith('.internal') ||
      /^\d+\.\d+\.\d+\.\d+$/.test(hostname) ||
      hostname.includes(':')
    ) {
      throw new Error('Please enter a public website domain.');
    }

    if (parsed.search) {
      throw new Error('Please remove query parameters from the website address before testing.');
    }

    parsed.hash = '';

    return parsed.href;
  }

  function scoreColour(score) {

    if (score === null) return '#777777';
    if (score >= 90) return '#167044';
    if (score >= 50) return '#9a5700';

    return '#b42335';
  }

  function scoreStatus(score) {

    if (score === null) return 'Unavailable';
    if (score >= 90) return 'Good';
    if (score >= 50) return 'Needs improvement';

    return 'Poor';
  }

  function validScore(value) {

    return typeof value === 'number' &&
      Number.isFinite(value) &&
      value >= 0 &&
      value <= 1;
  }

  function toScore(value) {

    return validScore(value)
      ? Math.round(value * 100)
      : null;
  }

  function setRing(element, score) {

    element.style.setProperty('--score', score ?? 0);

    element.style.setProperty(
      '--score-colour',
      scoreColour(score)
    );

    element.querySelector('span').textContent =
      score === null ? '—' : score;

    element.setAttribute(
      'aria-label',
      score === null
        ? 'Score unavailable'
        : score + ' out of 100'
    );
  }

  function renderOverall(categories) {

    const scores = CATEGORIES
      .map(category => toScore(categories[category.id]?.score))
      .filter(score => score !== null);

    const overall = scores.length === 4
      ? Math.round(
          scores.reduce((sum, score) => sum + score, 0) /
          scores.length
        )
      : null;

    setRing(document.getElementById('overall-ring'), overall);

    let status;
    let description;

    if (overall === null) {

      status = 'Incomplete assessment';

      description =
        'One or more category scores are unavailable. ' +
        'An overall score cannot be calculated reliably.';

    } else if (overall >= 90) {

      status = 'Looking good!';

      description =
        'Your tested page performed well across the measured categories. ' +
        'Review any remaining findings below.';

    } else if (overall >= 70) {

      status = 'A good foundation';

      description =
        'Your website has a solid starting point, with opportunities ' +
        'to improve its technical performance.';

    } else if (overall >= 50) {

      status = 'Room for improvement';

      description =
        'Several measured areas could benefit from attention. ' +
        'Prioritising these may improve the visitor experience.';

    } else {

      status = 'Your website needs some love';

      description =
        'The tested page has significant issues in its measured categories. ' +
        'A closer review would help identify the best next steps.';

    }

    document.getElementById('overall-status').textContent = status;

    document.getElementById('overall-description').textContent =
      description;

    return overall;
  }

  function renderCategories(categories) {

    const grid = document.getElementById('audit-score-grid');

    grid.replaceChildren();

    CATEGORIES.forEach(category => {

      const score = toScore(categories[category.id]?.score);

      const card = createElement('article', 'audit-score-card');

      const ring = createElement('div', 'audit-score-ring');

      ring.appendChild(createElement('span', '', '—'));

      setRing(ring, score);

      card.append(
        ring,
        createElement('h3', '', category.name),
        createElement('strong', '', scoreStatus(score)),
        createElement('p', '', category.description)
      );

      grid.appendChild(card);

    });
  }

  function renderMetrics(audits) {

    const grid = document.getElementById('audit-metrics');

    grid.replaceChildren();

    METRICS.forEach(metric => {

      const audit = audits[metric.id];

      if (!audit || !audit.displayValue) return;

      const card = createElement('article', 'audit-metric-card');

      const value = createElement(
        'strong',
        '',
        audit.displayValue
      );

      value.style.color = scoreColour(toScore(audit.score));

      card.append(
        createElement('h3', '', metric.name),
        value,
        createElement('p', '', metric.description)
      );

      grid.appendChild(card);

    });

    if (!grid.children.length) {

      grid.appendChild(
        createElement('p', '', 'Performance metrics were unavailable.')
      );

    }
  }

  function getRelevantAudits(categories, audits) {

    const references = new Map();

    CATEGORIES.forEach(category => {

      const refs = categories[category.id]?.auditRefs || [];

      refs.forEach(ref => {

        if (typeof ref.weight !== 'number' || ref.weight <= 0) {
          return;
        }

        const audit = audits[ref.id];

        if (!audit || !validScore(audit.score)) {
          return;
        }

        if (
          !['binary', 'numeric'].includes(audit.scoreDisplayMode)
        ) {
          return;
        }

        if (!references.has(ref.id)) {

          references.set(ref.id, {
            id: ref.id,
            category: category.name,
            weight: ref.weight,
            audit
          });

        }

      });

    });

    return Array.from(references.values());
  }

  function renderRecommendations(relevant) {

    const container =
      document.getElementById('audit-recommendations');

    container.replaceChildren();

    const findings = relevant
      .filter(item => item.audit.score < 0.9)
      .sort((a, b) =>
        a.audit.score - b.audit.score ||
        b.weight - a.weight
      )
      .slice(0, 12);

    if (!findings.length) {

      container.appendChild(
        createElement(
          'p',
          '',
          'No scored improvement priorities were identified in the selected checks.'
        )
      );

      return;
    }

    findings.forEach(item => {

      const audit = item.audit;

      const advice = ADVICE[item.id];

      const priority =
        audit.score < 0.5 ? 'high' :
        audit.score < 0.75 ? 'medium' : 'low';

      const card = createElement(
        'article',
        'audit-recommendation'
      );

      const badge = createElement(
        'span',
        'audit-priority audit-priority-' + priority,
        priority.toUpperCase() + ' PRIORITY'
      );

      const title = advice?.title ||
        audit.title ||
        'Review this website check';

      const impact = advice?.impact ||
        'This check did not achieve a good result in the automated assessment.';

      const action = advice?.action ||
        'A closer review is recommended to establish the cause and appropriate improvement.';

      card.append(
        badge,
        createElement('h3', '', title),
        createElement('p', 'audit-small', item.category),
        createElement('p', '', impact)
      );

      if (audit.displayValue) {

        card.appendChild(
          createElement(
            'p',
            '',
            'Measured finding: ' + audit.displayValue
          )
        );

      }

      card.appendChild(
        createElement('p', '', 'Recommended review: ' + action)
      );

      container.appendChild(card);

    });
  }

  function renderPassed(relevant) {

    const container = document.getElementById('audit-passed');

    container.replaceChildren();

    const passed = relevant
      .filter(item => item.audit.score === 1)
      .slice(0, 12);

    passed.forEach(item => {

      container.appendChild(
        createElement(
          'div',
          'audit-passed-item',
          '✓ ' + (item.audit.title || item.id)
        )
      );

    });

    if (!passed.length) {

      container.appendChild(
        createElement('p', '', 'No fully passed checks are available to display.')
      );

    }
  }

  function renderReport(data, requestedURL, device) {

    const lighthouse = data.lighthouseResult;

    if (!lighthouse || !lighthouse.categories || !lighthouse.audits) {
      throw new Error('The testing service returned an incomplete report.');
    }

    if (lighthouse.runtimeError?.code) {
      throw new Error('Google could not complete the website test. Please try again later.');
    }

    const categories = lighthouse.categories;

    const audits = lighthouse.audits;

    const testedURL =
      lighthouse.finalDisplayedUrl ||
      lighthouse.finalUrl ||
      requestedURL;

    document.getElementById('audit-tested-url').textContent =
      testedURL;

    const date = new Date(
      lighthouse.fetchTime || Date.now()
    );

    document.getElementById('audit-tested-date').textContent =
      device.toUpperCase() + ' TEST · ' +
      date.toLocaleString('en-GB');

    const overall = renderOverall(categories);

    renderCategories(categories);

    renderMetrics(audits);

    const relevant = getRelevantAudits(categories, audits);

    renderRecommendations(relevant);

    renderPassed(relevant);

    const summary = CATEGORIES.map(category => {

      const score = toScore(categories[category.id]?.score);

      return category.name + ': ' + (score ?? 'Unavailable');

    }).join('\n');

    const params = new URLSearchParams({
      category: 'Website rescue',
      service: 'Website improvements',
      package: 'Let Me Fix It'
    });

    document.getElementById('audit-fix-link').href =
      'contact.html?' + params.toString();

    try {

      sessionStorage.setItem(
        'noBeigeAuditEnquiry',
        JSON.stringify({
          website: testedURL,
          device,
          overall,
          summary,
          created: Date.now()
        })
      );

    } catch {
      // The report still works if browser storage is unavailable.
    }

    results.hidden = false;

    results.scrollIntoView({
      behavior: 'auto',
      block: 'start'
    });
  }

  function showError(message) {

    errorBox.textContent = message;

    errorBox.hidden = false;
  }

  async function runAudit(event) {

    event.preventDefault();

    if (running) return;

    errorBox.hidden = true;

    let website;

    try {

      website = normaliseURL(urlInput.value);

    } catch (error) {

      showError(error.message);

      return;

    }

    if (!document.getElementById('audit-permission').checked) {

      showError('Please confirm that you have permission to test this website.');

      return;
    }

    if (API_ENDPOINT === 'YOUR_CLOUDFLARE_WORKER_URL') {

      showError(
        'The automated checker is awaiting its testing service connection.'
      );

      return;
    }

    const device = new FormData(form).get('device');

    running = true;

    submit.disabled = true;

    submit.textContent = 'CHECKING YOUR WEBSITE...';

    results.hidden = true;

    loading.hidden = false;

    const messages = [
      'Connecting to the testing service.',
      'Waiting for Google Lighthouse to analyse the page.',
      'Your website test is still running.',
      'Nearly there? Some websites take longer than others.'
    ];

    let messageIndex = 0;

    const messageElement =
      document.getElementById('audit-loading-message');

    messageElement.textContent = messages[0];

    const messageTimer = setInterval(() => {

      messageIndex = Math.min(
        messageIndex + 1,
        messages.length - 1
      );

      messageElement.textContent = messages[messageIndex];

    }, 12000);

    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      150000
    );

    try {

      const response = await fetch(API_ENDPOINT, {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          url: website,
          strategy: device
        }),

        signal: controller.signal

      });

      const data = await response.json();

      if (!response.ok) {

        throw new Error(
          data.error ||
          'The website testing service is temporarily unavailable.'
        );

      }

      renderReport(data, website, device);

    } catch (error) {

      showError(
        error.name === 'AbortError'
          ? 'The test took too long. Please try again later.'
          : error.message === 'Failed to fetch'
            ? 'Could not connect to the testing service. Please try again later.'
            : error.message
      );

      form.scrollIntoView({
        behavior: 'auto',
        block: 'center'
      });

    } finally {

      clearInterval(messageTimer);

      clearTimeout(timeout);

      loading.hidden = true;

      submit.disabled = false;

      submit.textContent = 'CHECK MY WEBSITE';

      running = false;

    }
  }

  form.addEventListener('submit', runAudit);

  document.getElementById('audit-print')
    .addEventListener('click', () => window.print());

  document.getElementById('audit-reset')
    .addEventListener('click', () => {

      results.hidden = true;

      errorBox.hidden = true;

      form.reset();

      try {
        sessionStorage.removeItem('noBeigeAuditEnquiry');
      } catch {
        // Browser storage unavailable.
      }

      form.scrollIntoView({
        behavior: 'auto',
        block: 'center'
      });

      urlInput.focus();

    });

  document.getElementById('footer-year').textContent =
    new Date().getFullYear();

})();
