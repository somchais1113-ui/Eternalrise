/* Eternal Rise Automation — Homepage V3, Product-led Minimal Tech.
 * Editorial product images are reference-only until rights and actual inventory are verified.
 * Keep existing routes/search/RFQ integration intact. */
(() => {
  'use strict';
  const visuals = Object.freeze({
    hero: {
      url: 'https://mm.digikey.com/Volume0/opasdata/d220001/medias/images/5742/MFG_TM221CE24R.jpg',
      alt: 'Schneider Electric Modicon M221 programmable controller; visual example, not verified inventory',
      source: 'https://www.digikey.com/en/product-highlight/s/schneider-electric/modicon-m221-programmable-logic-controller'
    },
    siemens: {
      url: 'https://industriasgsl.com/cdn/shop/files/P_ST70_XX_04845P.png?v=1745437265',
      alt: 'Siemens SIMATIC S7-1200 industrial controller; visual example, not verified inventory',
      source: 'https://industriasgsl.com/products/6es7214-1bg40-0xb0-siemens'
    },
    panel: {
      url: 'https://images.unsplash.com/photo-1780034766295-43db0f2a0fb7?auto=format&fit=crop&w=1400&q=82',
      alt: 'Real electrical control cabinet and wiring photographed by Raymond Sime; illustrative example',
      source: 'https://unsplash.com/photos/industrial-electrical-control-panel-with-wiring-and-electronic-components-KDkU44ikiko'
    },
    robot: {
      url: 'https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?auto=format&fit=crop&w=1400&q=80',
      alt: 'Real robotic arm in a manufacturing environment; illustrative example, not an Eternal Rise project',
      source: 'https://unsplash.com/photos/blue-industrial-robot-arm-in-factory-sz1CHL7Pky0'
    }
  });
  const picture = (asset, cssClass, priority=false) =>
    '<img class="' + cssClass + '" src="' + asset.url + '" alt="' + asset.alt + '" ' +
    'width="800" height="700" loading="' + (priority ? 'eager' : 'lazy') + '" ' +
    'decoding="async" ' + (priority ? 'fetchpriority="high" ' : '') + '>';

  function render({brands, categories, services, esc, go}) {
    const ids = ['control','drives','motion','sensors','power','safety'];
    const categoryItems = ids.map(id => categories.find(c => c.id === id)).filter(Boolean);
    const brandIds = ['siemens','omron','mitsubishi','schneider','yaskawa','phoenix'];
    const brandItems = brandIds.map(id => brands.find(b => b.id === id)).filter(Boolean);
    const serviceItems = services.slice(0,3);
    const categoryLinks = categoryItems.map((c,i) =>
      '<a class="v3-category" href="' + go('category/'+c.id) + '">' +
        '<span class="v3-index">' + String(i+1).padStart(2,'0') + '</span>' +
        '<span class="v3-category-title">' + esc(c.en) + '<small>' + esc(c.th) + '</small></span>' +
        '<span class="v3-arrow" aria-hidden="true">↗</span>' +
      '</a>').join('');
    const brandLinks = brandItems.map(b =>
      '<a class="v3-brand" href="' + go('brand/'+b.id) + '">' + esc(b.name) + '</a>').join('');
    const serviceLinks = serviceItems.map((s,i) =>
      '<a class="v3-service" href="' + go('services/'+s.id) + '">' +
        '<span class="v3-index">' + String(i+1).padStart(2,'0') + '</span>' +
        '<span>' + esc(s.title) + '</span><span class="v3-arrow" aria-hidden="true">↗</span></a>').join('');

    return [
      '<div class="era-home era-v3" data-design="product-studio-v3">',
      '<section class="v3-hero" aria-labelledby="v3-title"><div class="v3-container v3-hero-layout">',
        '<div class="v3-hero-content">',
          '<div class="v3-eyebrow"><i aria-hidden="true"></i> INDUSTRIAL TECHNOLOGY / THAILAND</div>',
          '<h1 id="v3-title">Find the right<br><em>technology.</em><br>Move forward.</h1>',
          '<p class="v3-description">Industrial automation components and engineering solutions — built around the needs of engineers, purchasers and growing operations.</p>',
          '<div class="v3-actions">',
            '<a class="v3-cta" href="#/products">Explore products <span aria-hidden="true">↗</span></a>',
            '<a class="v3-textlink" href="#/services">Engineering services <span aria-hidden="true">↗</span></a>',
          '</div>',
          '<div class="v3-subnav"><span>COMPONENTS</span><span>TECHNOLOGY</span><span>ENGINEERING</span></div>',
        '</div>',
        '<figure class="v3-stage">',
          '<span class="v3-stage-top">01 / CONTROL TECHNOLOGY</span>',
          picture(visuals.hero, 'v3-stage-product', true),
          '<figcaption class="v3-stage-bottom"><strong>Hardware that works.</strong><small>PRODUCT VISUAL REFERENCE</small></figcaption>',
          '<span class="v3-image-warning">MODEL / STOCK NOT VERIFIED</span>',
        '</figure>',
      '</div></section>',

      '<section class="v3-find" aria-labelledby="v3-find-heading">',
        '<div class="v3-container v3-find-row">',
          '<div><span class="v3-eyebrow-label">01 / PRODUCT FINDER</span><h2 id="v3-find-heading">What are you looking for?</h2></div>',
          '<form class="v3-search" id="global-search" role="search">',
            '<label class="sr-only" for="v3-search">Search available brands and categories</label>',
            '<input id="v3-search" name="q" type="search" required autocomplete="off" placeholder="Search PLC, inverter, sensor, Siemens...">',
            '<button type="submit">Search <span aria-hidden="true">↗</span></button>',
          '</form>',
        '</div>',
        '<p class="v3-container v3-search-note">Currently searches brands and categories. Model and part-number search will follow verified product data.</p>',
      '</section>',

      '<section class="v3-tech" aria-labelledby="v3-tech-heading"><div class="v3-container">',
        '<div class="v3-section-head">',
          '<div><span class="v3-eyebrow-label">02 / TECHNOLOGIES</span><h2 id="v3-tech-heading">Explore the essentials.</h2></div>',
          '<a class="v3-textlink" href="#/products">All categories <span aria-hidden="true">↗</span></a>',
        '</div>',
        '<div class="v3-categories">' + categoryLinks + '</div>',
      '</div></section>',

      '<section class="v3-editorial" aria-label="Product and application references">',
        '<div class="v3-container v3-editorial-grid">',
          '<a class="v3-product-feature" href="#/category/control">',
            '<div class="v3-feature-copy"><span class="v3-eyebrow-label">CONTROL SYSTEMS / 01</span><h2>Smart at<br>the core.</h2>',
              '<span class="v3-feature-link">Explore PLC & HMI <b aria-hidden="true">↗</b></span></div>',
            picture(visuals.siemens, 'v3-feature-product'),
            '<span class="v3-feature-note">REAL PRODUCT PHOTO · STOCK NOT VERIFIED</span>',
          '</a>',
          '<a class="v3-application-feature" href="#/solutions">',
            picture(visuals.panel,'v3-application-image'),
            '<div class="v3-application-text"><span class="v3-eyebrow-label">APPLICATIONS / 02</span>',
              '<h2>Connected<br>by design.</h2><span>Explore solutions <b aria-hidden="true">↗</b></span></div>',
          '</a>',
        '</div>',
      '</section>',

      '<section class="v3-manufacturers" aria-labelledby="v3-brands-heading"><div class="v3-container">',
        '<div class="v3-section-head"><div><span class="v3-eyebrow-label">03 / MANUFACTURERS</span>',
          '<h2 id="v3-brands-heading">Find your brand.</h2></div>',
          '<a class="v3-textlink" href="#/brands">All brands <span aria-hidden="true">↗</span></a></div>',
        '<div class="v3-brand-grid">' + brandLinks + '</div>',
        '<p class="v3-disclaimer">Based on brand pages from the existing company website; current availability and distributor status require confirmation.</p>',
      '</div></section>',

      '<section class="v3-engineering" aria-labelledby="v3-engineering-heading">',
        '<div class="v3-engineering-visual">',
          picture(visuals.robot,'v3-engineering-image'),
          '<span>ILLUSTRATIVE AUTOMATION PHOTOGRAPHY</span>',
        '</div>',
        '<div class="v3-engineering-info">',
          '<span class="v3-eyebrow-label">04 / ENGINEERING SERVICES</span>',
          '<h2 id="v3-engineering-heading">Beyond the<br>components.</h2>',
          '<p>Explore practical support for automation systems, PLC/HMI engineering, control panels and machine upgrades.</p>',
          '<div class="v3-services">' + serviceLinks + '</div>',
          '<a class="v3-textlink" href="#/services">Explore services <span aria-hidden="true">↗</span></a>',
        '</div>',
      '</section>',

      '<section class="v3-contact" aria-labelledby="v3-contact-heading"><div class="v3-container v3-contact-row">',
        '<div><span class="v3-eyebrow-label">05 / LET’S TALK TECHNOLOGY</span><h2 id="v3-contact-heading">Ready for your next project?</h2>',
          '<p>Prepare a request with your technical requirements. The prototype creates an RFQ draft; it does not send data.</p></div>',
        '<a class="v3-cta v3-cta-light" href="#/rfq">Prepare RFQ draft <span aria-hidden="true">↗</span></a>',
      '</div></section>',
      '<div class="v3-container v3-disclaimer v3-bottom-disclaimer">Third-party product and application photos are illustrative, not Eternal Rise inventory, installations or evidence of manufacturer authorization. Image rights pending for commercial catalog photos.</div>',
      '</div>'
    ].join('');
  }
  window.ERA_HOME = Object.freeze({render, visuals, version:'3.0'});
})();
