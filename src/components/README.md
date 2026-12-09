# Components — future extraction

Current live prototype markup is still in `../app.js`. Do not duplicate functionality here yet.

Planned reusable modules:
- SiteHeader, MobileNavigation, SiteFooter
- HeroSection, SectionHeading, CategoryCard, BrandCard, ServiceCard
- SearchForm, EmptyState, RFQForm

Extraction rule: preserve current hash routes and their query parameters; migrate one feature at a time with regression checks.
