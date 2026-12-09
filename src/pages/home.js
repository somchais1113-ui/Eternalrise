/* Eternal Rise Homepage V1 — visual concept, source data from ERA_DATA, no new backend. */
(function () {
  'use strict';
  const photograph = Object.freeze({
    "hero": {
      "url": "https://images.unsplash.com/photo-1780034766228-3fd70d9463c3?auto=format&fit=crop&w=1600&q=82",
      "source": "https://unsplash.com/photos/industrial-control-panel-with-electronic-modules-and-colorful-wiring-UEx6fTODHzI",
      "credit": "Raymond Sime / Unsplash"
    },
    "engineering": {
      "url": "https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?auto=format&fit=crop&w=1400&q=80",
      "source": "https://unsplash.com/photos/blue-industrial-robot-arm-in-factory-sz1CHL7Pky0",
      "credit": "Homa Appliances / Unsplash"
    },
    "cabinet": {
      "url": "https://images.unsplash.com/photo-1780034766295-43db0f2a0fb7?auto=format&fit=crop&w=1500&q=80",
      "source": "https://unsplash.com/photos/industrial-electrical-control-panel-with-wiring-and-electronic-components-KDkU44ikiko",
      "credit": "Raymond Sime / Unsplash"
    },
    "wiring": {
      "url": "https://images.unsplash.com/photo-1783419482520-2f8b80a40369?auto=format&fit=crop&w=1400&q=80",
      "source": "https://unsplash.com/photos/electrical-control-panel-with-multiple-modules-and-intricate-wiring-lTAh5dGmN-8",
      "credit": "Aleksandr Lyaptsev / Unsplash"
    },
    "manufacturing": {
      "url": "https://images.unsplash.com/photo-1716191300020-b52dec5b70a8?auto=format&fit=crop&w=1500&q=80",
      "source": "https://unsplash.com/photos/a-line-of-electrical-equipment-in-a-factory-ERXFD4jLpJc",
      "credit": "Homa Appliances / Unsplash"
    }
  });
  const photo = (item, className, alt, priority=false) =>
    '<img class="' + className + '" src="' + item.url + '" alt="' + alt + '" ' +
    'loading="' + (priority ? 'eager' : 'lazy') + '" decoding="async" ' +
    (priority ? 'fetchpriority="high" ' : '') + 'data-actual-photo="true" width="1400" height="900">';

  function render({brands, categories, services, esc, go}) {
    const featuredCategoryIds = ['control', 'drives', 'sensors', 'power', 'safety', 'connectivity'];
    const featured = featuredCategoryIds.map(id => categories.find(item => item.id === id)).filter(Boolean);
    const highlighted = ['siemens','omron','yaskawa','schneider','mitsubishi','phoenix']
      .map(id => brands.find(item => item.id === id)).filter(Boolean);
    const serviceItems = services.slice(0,4);
    const categoryList = featured.map((cat,index) =>
      '<a class="era-category" href="' + go('category/'+cat.id) + '">' +
      '<div class="era-category-top"><span>' + String(index+1).padStart(2,'0') + ' / ' + esc(cat.id.toUpperCase()) +
      '</span><span class="era-category-arrow" aria-hidden="true">↗</span></div>' +
      '<div><h3>' + esc(cat.en) + '</h3><p>' + esc(cat.th) + '</p></div></a>').join('');
    const serviceList = serviceItems.map((item,index) =>
      '<a class="era-service-row" href="' + go('services/'+item.id) + '">' +
      '<span class="era-service-no">' + String(index+1).padStart(2,'0') + '</span>' +
      '<span class="era-service-label">' + esc(item.title) +
      '<small>' + esc(item.subtitle) + '</small></span>' +
      '<span class="era-service-arrow" aria-hidden="true">↗</span></a>').join('');
    const brandList = highlighted.map(brand =>
      '<a class="era-brand-label" href="' + go('brand/'+brand.id) + '">' + esc(brand.name) + '</a>').join('');
    return (
      '<div class="era-home">' +
      '<section class="era-hero" aria-labelledby="era-hero-title"><div class="era-container era-hero-grid">' +
        '<div class="era-hero-copy">' +
          '<div class="era-kicker"><span class="era-kicker-line"></span> INDUSTRIAL AUTOMATION / ENGINEERING</div>' +
          '<h1 id="era-hero-title">Industrial<br>automation.<br><em>Made practical.</em></h1>' +
          '<p class="era-hero-description">Industrial control products and practical engineering services, from selecting components to improving automated systems.</p>' +
          '<div class="era-hero-actions">' +
            '<a class="era-button era-button-primary" href="#/products">Explore products <span aria-hidden="true">↗</span></a>' +
            '<a class="era-text-link" href="#/services">Explore our services <span aria-hidden="true">↗</span></a>' +
          '</div>' +
          '<div class="era-hero-meta"><span>PRODUCTS</span><span>ENGINEERING</span><span>TECHNICAL SUPPORT</span></div>' +
        '</div>' +
        '<div class="era-hero-visual">' +
          '<div class="era-hero-image-frame">' +
            photo(photograph.hero,'era-hero-image','Real industrial PLC and control modules; illustrative photograph, not an Eternal Rise project.',true) +
            '<div class="era-image-overlay"></div>' +
            '<div class="era-visual-top"><span>CONTROL TECHNOLOGY</span><span>INDUSTRIAL SYSTEMS</span></div>' +
            '<div class="era-visual-bottom"><span>Control<br>Technology</span><span class="era-visual-cross" aria-hidden="true">+</span></div>' +
          '</div>' +
          '<div class="era-hero-caption">REAL EQUIPMENT PHOTOGRAPHY · NOT COMPANY PROJECTS</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="era-finder-section" aria-labelledby="era-finder-title"><div class="era-container">' +
        '<div class="era-finder-shell">' +
          '<div class="era-finder-info"><span class="era-section-index">01 / PRODUCT FINDER</span>' +
            '<h2 id="era-finder-title">Looking for a component?</h2>' +
            '<p>Search our current brand and category directory.</p></div>' +
          '<form id="global-search" class="era-finder-form">' +
            '<label for="era-home-search" class="sr-only">Search brands or product categories</label>' +
            '<span class="era-search-icon" aria-hidden="true">⌕</span>' +
            '<input id="era-home-search" name="q" type="search" autocomplete="off" placeholder="Search PLC, inverter, sensor, Siemens..." required>' +
            '<button class="era-button era-button-primary" type="submit">Search <span aria-hidden="true">↗</span></button>' +
          '</form>' +
        '</div>' +
        '<p class="era-search-note">Brand/category search available in the prototype. Model and part-number search will follow once product data is verified.</p>' +
      '</div></section>' +

      '<section class="era-categories-section" aria-labelledby="era-categories-title"><div class="era-container">' +
        '<div class="era-section-intro"><div><span class="era-section-index">02 / PRODUCT DISCOVERY</span>' +
          '<h2 id="era-categories-title">Engineered for<br><em>every application.</em></h2></div>' +
          '<div class="era-section-aside"><p>Explore proposed industrial product groups, organized for engineers and purchasing teams.</p>' +
          '<a class="era-inline-action" href="#/products">All categories <span aria-hidden="true">↗</span></a></div></div>' +
        '<div class="era-real-photo-grid">' +
        '<a class="era-real-photo-card era-real-photo-card-large" href="#/category/control">' +
          photo(photograph.cabinet,'era-real-photo','Real industrial control cabinet with PLCs, supplies, terminals and wiring.') +
          '<div class="era-real-photo-caption"><small>01 / CONTROL SYSTEMS</small><strong>Industrial Controls</strong><span aria-hidden="true">↗</span></div></a>' +
        '<a class="era-real-photo-card" href="#/category/connectivity">' +
          photo(photograph.wiring,'era-real-photo','Actual wiring and control modules inside an industrial automation cabinet.') +
          '<div class="era-real-photo-caption"><small>02 / CONNECTIVITY</small><strong>Electrical Connectivity</strong><span aria-hidden="true">↗</span></div></a>' +
      '</div>' +
        '<div class="era-category-grid">' + categoryList + '</div>' +
      '</div></section>' +

      '<section class="era-brands-section" aria-labelledby="era-brands-title"><div class="era-container era-brands-layout">' +
        '<div><span class="era-section-index">03 / BRAND DIRECTORY</span>' +
          '<h2 id="era-brands-title">Find by manufacturer.</h2>' +
          '<p>Browse brand pages listed on the existing Eternal Rise website. Current availability and distributor status require confirmation.</p></div>' +
        '<div class="era-brand-panel"><div class="era-brand-list">' + brandList + '</div>' +
          '<a href="#/brands" class="era-inline-action">Explore all 25 listed brands <span aria-hidden="true">↗</span></a></div>' +
      '</div></section>' +

      '<section class="era-engineering-section" aria-labelledby="era-engineering-title"><div class="era-engineering-media">' +
         photo(photograph.engineering,'era-engineering-image','Real robotic arm in an automated factory; illustrative photograph, not an Eternal Rise project.') +
         '<span class="era-engineering-photo-label">ENGINEERING / CONTROL</span>' +
       '</div><div class="era-engineering-content">' +
         '<span class="era-section-index">04 / ENGINEERING EXPERTISE</span>' +
         '<h2 id="era-engineering-title">More than<br><em>components.</em></h2>' +
         '<p>Explore the automation and control-system services described in the company’s existing website.</p>' +
         '<div class="era-service-list">' + serviceList + '</div>' +
         '<a class="era-inline-action era-inline-on-dark" href="#/services">Discover engineering services <span aria-hidden="true">↗</span></a>' +
       '</div></section>' +

      '<section class="era-solutions-section" aria-labelledby="era-solutions-title"><div class="era-container">' +
        '<div class="era-solutions-head"><span class="era-section-index">05 / APPLICATION AREAS</span>' +
        '<h2 id="era-solutions-title">Built around your application.</h2></div>' +
        '<div class="era-solutions-photo">' +
          photo(photograph.manufacturing,'era-production-photo','Real automated production machinery, illustrative and not an Eternal Rise company project.') +
          '<span>REAL AUTOMATION EQUIPMENT</span></div>' +
        '<div class="era-solutions-grid">' +
        [['01','Power Distribution'],['02','Process Control'],['03','Electrical Installation']].map(([n,label]) =>
          '<a href="#/solutions" class="era-solution"><span>' + n + '</span><strong>' + label + '</strong><b aria-hidden="true">↗</b></a>'
        ).join('') +
        '</div></div></section>' +

      '<section class="era-rfq-section" aria-labelledby="era-rfq-title"><div class="era-container era-rfq-inner">' +
        '<div><span class="era-section-index">06 / CONNECT WITH ETERNAL RISE</span>' +
        '<h2 id="era-rfq-title">Have a technical requirement?</h2>' +
        '<p>Share a product, category or project brief. The current prototype creates an RFQ draft; it does not send data.</p></div>' +
        '<a class="era-button era-button-light" href="#/rfq">Prepare an RFQ <span aria-hidden="true">↗</span></a>' +
      '</div></section>' +
      '<div class="era-photo-legal">Real photographed industrial equipment from third parties; not Eternal Rise company installations or inventory.</div></div>'
    );
  }
  window.ERA_HOME = Object.freeze({render, photograph});
})();
