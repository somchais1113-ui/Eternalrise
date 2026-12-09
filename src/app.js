(() => {
  'use strict';
  const {brands, categories, services, originalSite, company} = window.ERA_DATA;
  const root = document.getElementById('app');
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
  const go = (path) => '#/' + path;
  const query = (key, value) => '?' + encodeURIComponent(key) + '=' + encodeURIComponent(value);
  const input = (name, label, type='text', required=true, value='') =>
    '<label class="field"><span>' + esc(label) + (required ? ' *' : '') + '</span><input name="' +
    esc(name) + '" type="' + type + '" value="' + esc(value) + '" ' + (required ? 'required' : '') + '></label>';
  const title = (eyebrow, heading, description) =>
    '<div class="page-title"><span class="eyebrow">' + esc(eyebrow) + '</span><h1>' + esc(heading) +
    '</h1><p>' + esc(description) + '</p></div>';
  const crumb = (name) => '<div class="breadcrumb"><a href="#/">Home</a><span>/</span>' + esc(name) + '</div>';
  const categoryCard = (c) => '<a class="category-card" href="' + go('category/' + c.id) + '">' +
    '<div class="category-icon">◈</div><div class="category-line"><h3>' + esc(c.en) +
    '</h3><span>↗</span></div><p>' + esc(c.th) + '</p><small>' + esc(c.desc) + '</small></a>';
  const brandCard = (b) => '<a class="brand-card" href="' + go('brand/' + b.id) + '">' +
    '<div class="brand-logo-placeholder" aria-hidden="true">' + esc(b.name.slice(0, 2).toUpperCase()) +
    '</div><div><strong>' + esc(b.name) + '</strong><small>Explore brand information</small></div><span>↗</span></a>';
  const serviceCard = (s) => '<a class="service-card" href="' + go('services/' + s.id) + '">' +
    '<span class="eyebrow">' + esc(s.tag) + '</span><h3>' + esc(s.title) +
    '</h3><p>' + esc(s.subtitle) + '</p><span class="inline-link">Explore service →</span></a>';
  const section = (eyebrow, heading, body, action='', link='') =>
    '<div class="section-head"><div><span class="eyebrow">' + esc(eyebrow) + '</span><h2>' +
    esc(heading) + '</h2><p>' + esc(body) + '</p></div>' +
    (action ? '<a class="text-link" href="' + go(link) + '">' + esc(action) + ' →</a>' : '') + '</div>';
  function header(active) {
    const links = [['products','Products'],['brands','Brands'],['solutions','Solutions'],
      ['services','Services'],['about','About'],['contact','Contact']];
    return '<div class="top-bar"><div class="container">Industrial Automation Products & Engineering Services' +
      '<span>☎ <a href="tel:+6621367992">' + esc(company.phone) + '</a></span></div></div>' +
      '<header class="header"><div class="container nav-wrap">' +
      '<a class="wordmark" href="#/" aria-label="Eternal Rise Automation home">' +
      '<img class="brand-logo" src="./assets/approved/company/eternal-rise-logo-reference.webp" ' +
      'alt="Eternal Rise Automation Co., Ltd." width="326" height="114"></a>' +
      '<button class="mobile-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav">☰ <span class="sr-only">Toggle navigation</span></button>' +
      '<nav id="main-nav" class="nav" aria-label="Main navigation">' +
      links.map(([slug,label]) => '<a class="' + (active === slug ? 'active' : '') +
      '" href="' + go(slug) + '">' + label + '</a>').join('') + '</nav>' +
      '<a class="btn btn-primary nav-cta" href="#/rfq">Request a Quote <span>↗</span></a></div></header>';
  }
  function footer() {
    return '<section class="cta-band"><div class="container cta-content"><div><span class="eyebrow">LET’S WORK TOGETHER</span>' +
      '<h2>Have a technical requirement?</h2><p>Tell us what you need. Start a quotation draft or contact our team.</p></div>' +
      '<a class="btn btn-light" href="#/rfq">Request a Quote ↗</a></div></section>' +
      '<footer class="footer"><div class="container footer-grid"><div><div class="footer-logo-frame">' +
      '<img src="./assets/approved/company/eternal-rise-logo-reference.webp" alt="Eternal Rise Automation Co., Ltd." width="326" height="114"></div>' +
      '<p>' + esc(company.th) + '</p><p>Industrial automation products and engineering services.</p>' +
      '<small>Design prototype — not an official company logo or production website.</small></div>' +
      '<div><strong>Explore</strong><a href="#/products">Products</a><a href="#/brands">Brands</a>' +
      '<a href="#/solutions">Solutions</a><a href="#/services">Services</a></div>' +
      '<div><strong>Company</strong><a href="#/about">About Us</a><a href="#/contact">Contact</a>' +
      '<a href="#/rfq">Request a Quote</a></div>' +
      '<div><strong>Contact</strong><p>' + esc(company.address) + '</p>' +
      '<a href="tel:+6621367992">' + esc(company.phone) + '</a>' +
      '<a href="' + esc(originalSite) + '" target="_blank" rel="noopener noreferrer">Original website ↗</a></div></div>' +
      '<div class="container footer-bottom">© Eternal Rise Automation · Website V2 concept · Assets pending verification</div></footer>';
  }
  function home() {
    return '<section class="hero"><div class="container hero-layout"><div><span class="eyebrow light">YOUR PARTNER IN INDUSTRIAL AUTOMATION</span>' +
      '<h1>Smarter Solutions.<br><em>Stronger Operations.</em></h1>' +
      '<p>Industrial automation products and engineering support — helping businesses find suitable control and electrical solutions.</p>' +
      '<div class="hero-actions"><a class="btn btn-primary" href="#/products">Explore Products ↗</a>' +
      '<a class="btn btn-outline" href="#/services">Engineering Services</a></div></div>' +
      '<div class="hero-art" role="img" aria-label="Technical line illustration of industrial automation">' +
      '<span class="hero-chip">PLC</span><span class="hero-chip second">HMI</span><span class="hero-chip third">DRIVE</span>' +
      '<div class="grid-art"></div></div></div></section>' +
      '<section class="finder container"><div><span class="eyebrow">PRODUCT DISCOVERY</span><h2>Find what you need</h2>' +
      '<p>Search by product category, brand or keyword.</p></div>' +
      '<form id="global-search" class="search-form"><label class="sr-only" for="home-search">Search catalog</label>' +
      '<input id="home-search" name="q" type="search" placeholder="Search PLC, Inverter, Sensor, Brand...">' +
      '<button class="btn btn-primary" type="submit">Search ↗</button></form></section>' +
      '<section class="section container">' + section('PRODUCT RANGE','Industrial Product Categories',
        'Explore our proposed catalog structure, based on equipment described on the original website.','View all products','products') +
      '<div class="category-grid">' + categories.slice(0,8).map(categoryCard).join('') + '</div></section>' +
      '<section class="section surface"><div class="container">' +
      section('MANUFACTURER DIRECTORY','Product Brands','Browse source-site brand pages. Availability and distributor status require confirmation.','All brands','brands') +
      '<div class="brand-grid">' + brands.slice(0,8).map(brandCard).join('') + '</div></div></section>' +
      '<section class="section container">' + section('ENGINEERING EXPERTISE','Beyond Product Supply',
        'Automation consultation, electrical control and machine modernization services.','Explore services','services') +
      '<div class="service-grid">' + services.map(serviceCard).join('') + '</div></section>';
  }
  function products(params) {
    const raw = params.get('q') || '';
    const q = raw.trim().toLowerCase();
    const options = ['all',...categories.map(c => c.id)];
    const chosen = options.includes(params.get('category')) ? (params.get('category') || 'all') : 'all';
    const matching = categories.filter(c => (chosen === 'all' || c.id === chosen) &&
      (!q || [c.en,c.th,c.desc].join(' ').toLowerCase().includes(q) ||
      brands.some(b => b.categories.includes(c.id) && b.name.toLowerCase().includes(q))));
    return '<section class="container page-section">' + crumb('Products') +
      title('PRODUCT CATALOG','Explore Industrial Products',
        'Browse industrial automation categories and discover brands associated with each product group.') +
      '<form id="product-filter" class="filter-panel"><label class="field"><span>Keyword or Brand</span>' +
      '<input type="search" name="q" value="' + esc(raw) + '" placeholder="e.g. PLC, Danfoss, Sensor"></label>' +
      '<label class="field"><span>Category</span><select name="category">' +
      '<option value="all">All Categories</option>' + categories.map(c => '<option value="' +
      esc(c.id) + '" ' + (chosen === c.id ? 'selected' : '') + '>' + esc(c.en) + '</option>').join('') +
      '</select></label><button class="btn btn-primary" type="submit">Apply Filters</button>' +
      '<a class="btn btn-muted" href="#/products">Reset</a></form>' +
      '<div class="results-line">' + matching.length + ' of ' + categories.length + ' product categories</div>' +
      '<div class="category-grid">' + matching.map(categoryCard).join('') + '</div>' +
      (!matching.length ? '<div class="empty"><h3>No matching category found</h3><p>Try a broader keyword or contact us with a part number.</p><a href="#/rfq" class="btn btn-primary">Request a Quote</a></div>' : '') +
      '</section>';
  }
  function categoryDetail(id) {
    const c=categories.find(item=>item.id===id);
    if(!c) return missing();
    const associated=brands.filter(b=>b.categories.includes(id));
    return '<section class="container page-section">' + crumb('Products / '+c.en) +
      title('PRODUCT CATEGORY',c.en,c.th+' — '+c.desc) +
      '<div class="detail-panel"><h2>Explore relevant brands</h2><p>Brand association is a proposed catalog grouping and should be validated against current supply offerings.</p>' +
      '<div class="brand-grid">' + associated.map(brandCard).join('') + '</div></div>' +
      '<div class="detail-actions"><a class="btn btn-primary" href="' + go('rfq'+query('category',c.id)) +
      '">Request product quotation ↗</a><a class="btn btn-muted" href="#/products">All Categories</a></div></section>';
  }
  function brandDirectory() {
    const sorted=[...brands].sort((a,b)=>a.name.localeCompare(b.name));
    return '<section class="container page-section">' + crumb('Brands') +
      title('BRAND DIRECTORY','Explore Our Brands',
      'Legacy website brand pages are listed for discovery; logos and distributor claims have not yet been verified.') +
      '<div class="brand-grid">' + sorted.map(brandCard).join('') + '</div></section>';
  }
  function brandDetail(id) {
    const b=brands.find(x=>x.id===id);
    if(!b) return missing();
    const cats=categories.filter(c=>b.categories.includes(c.id));
    return '<section class="container page-section">' + crumb('Brands / '+b.name) +
      title('BRAND OVERVIEW',b.name,'Brand listing sourced from the existing Eternal Rise website.') +
      '<div class="detail-panel"><div class="info-banner">Official manufacturer artwork and current catalog data are pending verification.</div>' +
      '<h2>Related product groups</h2><div class="category-grid">' + cats.map(categoryCard).join('') + '</div>' +
      '<p><a class="text-link" href="' + esc(originalSite + '/' + b.path) + '" target="_blank" rel="noopener noreferrer">View original brand page ↗</a></p></div>' +
      '<div class="detail-actions"><a class="btn btn-primary" href="' + go('rfq'+query('brand',b.id)) +
      '">Request a Quote ↗</a></div></section>';
  }
  function solutions() {
    const items=[
      ['Power Distribution','Electrical distribution and protection for industrial installations.'],
      ['Process Control','Devices and engineering support for industrial control applications.'],
      ['Electrical Installation','Electrical connectivity and installation-related components.']
    ];
    return '<section class="container page-section">' + crumb('Solutions') +
      title('APPLICATION AREAS','Solutions for Industrial Operations',
      'Three solution areas identified on the existing homepage.') +
      '<div class="service-grid">' + items.map((x,i)=>'<div class="service-card"><span class="eyebrow">SOLUTION 0'+(i+1)+'</span><h3>'+
      esc(x[0])+'</h3><p>'+esc(x[1])+'</p><a class="inline-link" href="'+go('rfq'+query('solution',x[0]))+'">Discuss requirements →</a></div>').join('') +
      '</div></section>';
  }
  function servicesPage(id) {
    if(id) {
      const s=services.find(x=>x.id===id);
      if(!s) return missing();
      return '<section class="container page-section">' + crumb('Services / '+s.title) +
        title('ENGINEERING SERVICES',s.title,s.subtitle) +
        '<div class="detail-panel"><h2>Service scope</h2><p>'+esc(s.description)+'</p>' +
        '<p>Project deliverables, technical standards and on-site scope must be confirmed with the engineering team before quotation.</p></div>' +
        '<div class="detail-actions"><a class="btn btn-primary" href="'+go('rfq'+query('service',id))+'">Discuss a Project ↗</a></div></section>';
    }
    return '<section class="container page-section">' + crumb('Services') +
      title('ENGINEERING EXPERTISE','Automation Engineering Services',
      'Consultation, controls, modernization and electrical design services described by the company.') +
      '<div class="service-grid">'+services.map(serviceCard).join('')+'</div></section>';
  }
  function about() {
    return '<section class="container page-section">' + crumb('About Us') +
      title('WHO WE ARE','Industrial Automation Solutions',company.th) +
      '<div class="detail-panel two-columns"><div><span class="eyebrow">ABOUT ETERNAL RISE</span><h2>Product expertise meets engineering support.</h2>' +
      '<p>We focus on industrial automation products and engineering consultation for machinery and electrical control systems.</p>' +
      '<p>Our redesign prioritizes clear product discovery, transparent service information and an efficient RFQ journey.</p></div>' +
      '<div class="feature-list"><div>Industrial Product Supply</div><div>Engineering Consultation</div>' +
      '<div>Automation Controls</div><div>Technical Support</div></div></div></section>';
  }
  function contact() {
    return '<section class="container page-section">' + crumb('Contact Us') +
      title('CONTACT','Let’s Talk About Your Requirement','Reach out about products, services or project inquiries.') +
      '<div class="contact-layout"><div class="detail-panel"><h2>Company Information</h2><strong>'+esc(company.th)+'</strong>' +
      '<p>'+esc(company.address)+'</p><p>Phone: <a href="tel:+6621367992">'+esc(company.phone)+'</a></p>' +
      '<p>Fax: '+esc(company.fax)+'</p><a href="'+esc(originalSite)+'/contactus" target="_blank" rel="noopener noreferrer">Original contact page ↗</a></div>' +
      '<div class="detail-panel"><h2>Request a Quotation</h2><p>Provide your product category, brand, part number or engineering requirement.</p>' +
      '<a class="btn btn-primary" href="#/rfq">Start an RFQ Draft ↗</a></div></div></section>';
  }
  function rfq(params) {
    const b=brands.find(x=>x.id===params.get('brand'));
    const c=categories.find(x=>x.id===params.get('category'));
    const s=services.find(x=>x.id===params.get('service'));
    const context=b?'Brand: '+b.name:c?'Category: '+c.en:s?'Service: '+s.title:
      params.get('solution')?'Solution: '+params.get('solution'):'';
    return '<section class="container page-section">' + crumb('Request a Quote') +
      title('REQUEST FOR QUOTATION','Tell Us What You Need',
      'Create a request draft to share through a confirmed company contact channel.') +
      '<div class="info-banner"><strong>Prototype mode:</strong> The form does not send email, upload files or store customer information.</div>' +
      '<form id="rfq-form" class="rfq-form">' +
      input('name','Full Name') + input('company','Company / Organization') +
      input('email','Email','email') + input('phone','Phone','tel') +
      input('context','Brand / Category / Service','text',false,context) +
      input('model','Part Number / Reference','text',false) +
      input('quantity','Quantity','number',false) +
      '<label class="field full"><span>Inquiry Type</span><select name="type"><option>Product Quotation</option>' +
      '<option>Engineering Consultation</option><option>General Inquiry</option></select></label>' +
      '<label class="field full"><span>Requirements / Message *</span><textarea name="message" rows="5" required></textarea></label>' +
      '<button class="btn btn-primary" type="submit">Generate RFQ Draft ↗</button></form>' +
      '<div id="rfq-output" aria-live="polite"></div></section>';
  }
  function missing() {
    return '<section class="container page-section">'+title('404','Page not found','The requested page is not available.')+
      '<a class="btn btn-primary" href="#/">Back to Home ↗</a></section>';
  }
  function getRoute() {
    const fragment=(location.hash||'#/').replace(/^#\/?/,'');
    const [path,search='']=fragment.split('?');
    return {segments:path.split('/').filter(Boolean),params:new URLSearchParams(search)};
  }
  function render() {
    const {segments,params}=getRoute();
    const [page,id]=segments;
    let content;
    switch(page) {
      case undefined: content=home(); break;
      case 'products': content=products(params); break;
      case 'brands': content=brandDirectory(); break;
      case 'brand': content=brandDetail(id); break;
      case 'category': content=categoryDetail(id); break;
      case 'solutions': content=solutions(); break;
      case 'services': content=servicesPage(id); break;
      case 'about': content=about(); break;
      case 'contact': content=contact(); break;
      case 'rfq': content=rfq(params); break;
      default: content=missing();
    }
    document.title=(page ? page.slice(0,1).toUpperCase()+page.slice(1) : 'Home')+
      ' | Eternal Rise Automation · Redesign Prototype';
    root.innerHTML=header(page)+ '<main id="main-content">'+content+'</main>'+footer();
    window.scrollTo(0,0);
  }
  document.addEventListener('click', e=>{
    if(e.target.closest('#nav-toggle')){
      const nav=document.getElementById('main-nav');
      nav.classList.toggle('open');
      document.getElementById('nav-toggle').setAttribute('aria-expanded',String(nav.classList.contains('open')));
    }
    if(e.target.closest('#copy-rfq')){
      const area=document.getElementById('draft');
      if(area) {
        if(navigator.clipboard&&navigator.clipboard.writeText)
          navigator.clipboard.writeText(area.value).then(()=>{e.target.textContent='Copied';}).catch(()=>{area.select();});
        else area.select();
      }
    }
  });
  document.addEventListener('submit',e=>{
    if(e.target.id==='global-search' || e.target.id==='product-filter'){
      e.preventDefault();
      const d=new FormData(e.target);
      const p=new URLSearchParams();
      const q=String(d.get('q')||'').trim();
      if(q) p.set('q',q);
      if(d.get('category') && d.get('category')!=='all') p.set('category',String(d.get('category')));
      location.hash='#/products'+(p.toString()?'?'+p.toString():'');
    }
    if(e.target.id==='rfq-form'){
      e.preventDefault();
      if(!e.target.reportValidity())return;
      const d=new FormData(e.target);
      const keys=[['Name','name'],['Company','company'],['Email','email'],['Phone','phone'],
        ['Inquiry Type','type'],['Category / Brand / Service','context'],['Part Number','model'],
        ['Quantity','quantity'],['Requirements','message']];
      const draft='ETERNAL RISE — REQUEST FOR QUOTATION DRAFT (NOT SENT)\n\n'+
        keys.map(([label,key])=>label+': '+(d.get(key)||'—')).join('\n')+
        '\n\nNote: This request has not been delivered. Contact the company through a confirmed channel.';
      document.getElementById('rfq-output').innerHTML='<div class="detail-panel result-panel"><h2>RFQ Draft Created</h2>' +
        '<p>Your data was not submitted or saved. Copy the text and share it through an official contact channel.</p>' +
        '<label class="field"><span>Draft text</span><textarea id="draft" rows="13" readonly></textarea></label>' +
        '<button class="btn btn-primary" type="button" id="copy-rfq">Copy Draft</button></div>';
      document.getElementById('draft').value=draft;
      document.getElementById('rfq-output').scrollIntoView({behavior:'smooth',block:'start'});
    }
  });
  window.addEventListener('hashchange',render);
  render();
})();