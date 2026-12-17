# Vet Icon Homepage -- Implementation & Enhancement Brief

## Project Objective

Redesign and improve the existing **Vet Icon** homepage to make it more
modern, professional, visually engaging, and easier to use, while
preserving the platform's current identity, content, services, data, and
functionality.

**This task requires implementation in the existing project, not a
static mockup or an image-only design.**

### Before making changes

1.  Inspect the existing project and identify its technology stack,
    homepage structure, data sources, shared components, and routing
    system.
2.  Review the current header, footer, navigation, product
    functionality, and existing integrations to avoid breaking anything.
3.  Reuse existing components and real data wherever possible. Do not
    create fake products, prices, statistics, ratings, or content.
4.  Follow the current project architecture. Do not migrate to another
    framework or rebuild the project from scratch unless absolutely
    necessary.

------------------------------------------------------------------------

## 1. Visual Direction & Brand Identity

-   The entire interface must be in Arabic and use **RTL
    (right-to-left)** layout.
-   Create a clean, modern, professional, and user-friendly design.
-   Preserve the Vet Icon brand identity and logo.
-   Use green, teal, and white as the primary colors. Limited supporting
    colors may be used for service cards.
-   Use light backgrounds, generous whitespace, subtle shadows, soft
    borders, and consistent rounded corners.
-   Use a clear Arabic font with consistent typography and appropriate
    font weights.
-   Standardize heading sizes, spacing, button styles, border radii, and
    card layouts.
-   Avoid excessive visual effects, unnecessary decoration, and crowded
    layouts.
-   Reuse the icon library already available in the project whenever
    possible.

## 2. Header

Improve the existing header while preserving all current functionality.

Include: - Vet Icon logo. - Main navigation links: - Home - Veterinary
Store - Services - Learning & Development - News & Reports - About the
Platform - Search icon. - Shopping cart icon with the current item
count. - Login button. - Clear hamburger menu on mobile devices.

Requirements: - Make the header fully responsive. - A sticky header may
be used while scrolling, with a subtle background and shadow
transition. - Ensure the header never covers page content. - Preserve
the correct RTL order and alignment.

------------------------------------------------------------------------

## 3. Hero Section -- Three-Slide Main Slider

**This is the most important part of the homepage. It must be a real,
functional slider with exactly three slides in the order specified
below---not a static banner or three separate cards.**

### General slider requirements

Each slide must contain: - A clear headline. - A short supporting
description. - A primary CTA button linking to the correct existing
page. - A relevant, high-quality image or visual.

The slider must: - Have an attractive, professional layout with balanced
text and imagery. - Use a suitable height without taking up too much of
the screen. - Support touch/swipe gestures on mobile. - Include clear
navigation arrows and pagination indicators. - Autoplay with a
reasonable interval. - Pause or stop autoplay during user interaction
when supported by the chosen slider library. - Respect the user's
`prefers-reduced-motion` setting. - Maintain a consistent height to
prevent layout shifts between slides. - Ensure all CTA buttons are
functional and clickable.

### Slide 1: Veterinary Store

**Core message:** Everything your pet needs in one place.

-   Suggested headline: **Everything Your Pet Needs in One Place**
-   Description: **Explore veterinary medicines, supplies, food, and pet
    care products through our veterinary store.**
-   Primary button: **Shop Now**
-   Destination: The existing Veterinary Store page.
-   Image: A professional visual related to veterinary shopping, such as
    neatly arranged veterinary products or a veterinarian with a pet.
-   Highlight product variety and convenient shopping without adding
    unsupported claims.

### Slide 2: Book a Veterinary Consultation

**Core message:** Get professional veterinary advice for your pet.

-   Suggested headline: **Better Care Starts with a Veterinary
    Consultation**
-   Description: **Connect with veterinary professionals and get advice
    suited to your pet's needs.**
-   Primary button: **Book a Consultation**
-   Destination: The existing consultation booking page.
-   Image: A veterinarian caring for a dog or cat in a realistic,
    professional setting.
-   Do not create a new booking form if the project already has a
    booking flow. Connect the CTA to the existing flow.

### Slide 3: Learning & Development

**Core message:** Develop your knowledge and skills in the veterinary
field.

-   Suggested headline: **Learn and Grow with Vet Icon**
-   Description: **Discover specialized courses and educational content
    for veterinarians and anyone interested in the veterinary field.**
-   Primary button: **Explore Courses**
-   Destination: The existing Courses or Veterinary Academy page.
-   Image: A veterinarian studying or watching educational content, or
    another suitable veterinary learning visual.
-   The CTA must link specifically to the courses page, not to an
    unrelated general page.

### Slider Transitions & Animation

The animation must feel **smooth, refined, and professional**---never
rushed, distracting, or exaggerated.

-   Use a smooth transition between slides, such as a subtle Fade
    combined with a slight horizontal Slide.
-   Suggested transition duration: **600--900ms**.
-   Use a professional easing curve, such as a suitable `cubic-bezier`
    value.
-   When a slide becomes active:
    -   Animate the headline with a subtle Fade and movement.
    -   Reveal the description shortly after the headline.
    -   Reveal the CTA button after the description.
    -   Animate the image with a very subtle movement or Scale effect.
-   Avoid excessive or continuously repeating animations.
-   Do not animate text in a way that affects readability.
-   Avoid strong Parallax effects or exaggerated Zoom.
-   Ensure transition direction and alignment work correctly with RTL.
-   Keep animations performant on mobile devices and lower-powered
    hardware.

**Important:** Reuse an existing slider or animation library if it is
suitable. If no suitable library exists, choose a lightweight solution
compatible with the current technology stack. Do not add a large
dependency just to achieve a simple effect.

------------------------------------------------------------------------

## 4. Statistics Bar

If reliable statistics already exist on the website, display them in an
elegant bar below the hero slider.

-   Show each statistic with a suitable icon.
-   Distribute items evenly.
-   Use subtle separators between items.
-   A count-up animation may be used when the section first appears, but
    it should run only once.

**Do not invent numbers or statistics.** Use only verified values
already available in the project. If no reliable statistics exist, omit
this section.

------------------------------------------------------------------------

## 5. Main Service Cards

Display the four main platform services in clear cards below the hero
section:

1.  **Veterinary Store**
    -   Description: Medicines, supplies, food, and pet products.
    -   Button: Shop Now.
    -   Supporting color: Green or teal.
2.  **News & Reports**
    -   Description: Latest news, information, and reports from the
        veterinary field.
    -   Button: Read News.
    -   Supporting color: Blue.
3.  **Learning & Development**
    -   Description: Specialized educational content and courses.
    -   Button: Start Learning.
    -   Supporting color: Soft orange.
4.  **Veterinary Consultations**
    -   Description: Connect with veterinarians and book consultations.
    -   Button: Book Now.
    -   Supporting color: A warm color that complements the brand.

Design requirements: - Cards should have consistent heights. - Use clear
icons or images. - Add a subtle hover effect, such as a slight lift and
a slightly stronger shadow. - Use smooth transitions. - Responsive
layout: four cards per row on wide screens, adapting to fewer columns as
screen width decreases. - Do not rely on hover to make cards
understandable or usable on mobile.

------------------------------------------------------------------------

## 6. Newly Added Products

Improve the existing **New Arrivals** product section.

-   Heading: **New Arrivals**
-   Description: **Discover the latest veterinary medicines, supplies,
    and pet products.**
-   Load products from the existing data source.
-   Each product card should display the fields that are actually
    available:
    -   Product image.
    -   Product name.
    -   Category.
    -   Price.
    -   Original price, if discounted.
    -   Availability status.
    -   Add to Cart button.
-   Show a discount badge only when a real discount exists.
-   Clearly show unavailable products and disable their Add to Cart
    button.
-   Add a View More link that points to the correct existing
    destination.
-   A product carousel may be used if appropriate, with touch/swipe
    support on mobile.
-   Preserve the existing cart and checkout functionality. Do not change
    the purchasing flow.

------------------------------------------------------------------------

## 7. Overview of Services

Create a visual section showing the services currently available on the
platform, such as:

-   Contact a Veterinarian.
-   Veterinary Pharmacy.
-   Learn with a Veterinarian.
-   Podcast.
-   News & Reports.
-   Job Opportunities.

Requirements: - Heading: **Explore Our Services** - Description:
**Everything you need to care for your animals and expand your knowledge
in one place.** - Display services using consistent icons or small
images. - Each item must link to its corresponding existing service
page. - Use a calm, light background or a subtle teal background. - Make
the layout flexible and responsive on smaller screens.

------------------------------------------------------------------------

## 8. Animal Categories

-   Heading: **Animals**
-   Description: **Content and services tailored to different types of
    animals.**

Display the animal categories that actually exist in the current
website, with suitable images. Examples may include: - Dogs. - Cats. -
Poultry. - Livestock. - Birds. - Horses.

These are examples only. Use the actual categories available in the
system; do not create categories that do not exist.

Design requirements: - Use clear images with consistent dimensions. -
Keep category names clearly visible. - Use a subtle image overlay when
needed to improve text readability. - Add a simple image hover effect on
desktop. - Clicking a category must open its correct category page. - If
there are many items, use a horizontally scrollable layout on mobile.

------------------------------------------------------------------------

## 9. Veterinary Store Categories

-   Heading: **Veterinary Store**
-   Description: **Shop the best products for your animals.**

Display the actual store categories in large, clear cards, such as: -
Medicines. - Food. - Accessories. - Medical Supplies.

Requirements: - Use relevant product images or illustrations. - Make
category names easy to read. - Link each card to its correct category
page. - Keep all existing store categories accessible.

------------------------------------------------------------------------

## 10. Best Sellers

If the website has real sales data, display a section titled **Best
Sellers**.

-   Sort products using actual sales data.
-   Reuse the same product card design for consistency.
-   Do not label products as best sellers without supporting data.
-   Add a link to view all products.

------------------------------------------------------------------------

## 11. Veterinary Academy

Create a clear and visually distinctive banner for the educational
academy.

-   Heading: **Learn with the Veterinary Academy**
-   Description: **Specialized courses for veterinarians and people
    interested in the veterinary field.**
-   Button: **Explore Courses** or **Start Learning**.
-   Destination: The existing courses page.
-   Use an image or visual related to veterinary education and training.
-   Keep enough space for both text and imagery.
-   Do not add educational claims or promises that are not supported by
    the existing website.

------------------------------------------------------------------------

## 12. Join as a Veterinary Service Provider

Create a separate banner inviting veterinarians and service providers to
join the platform.

-   Heading: **Join Vet Icon as a Service Provider**
-   Description: **List your services and become part of the platform's
    network of veterinarians and specialists.**
-   Button: **Join Now**
-   Destination: The existing registration or service-provider
    onboarding page.
-   Use a dark background based on the brand colors, with a subtle
    veterinary image or decorative elements.
-   Maintain strong text/background contrast.

------------------------------------------------------------------------

## 13. Footer

Improve the existing footer while preserving all valid links.

Suggested structure: - Vet Icon logo and a short platform description. -
Service links. - Important links such as About, Privacy Policy, Terms,
and Contact, where these pages already exist. - Existing social media
links. - Copyright notice.

Do not add fake URLs, social accounts, or destinations.

------------------------------------------------------------------------

## 14. Responsive Design

Test the homepage on: - Desktop. - Laptop. - Tablet. - Mobile.

Mobile requirements: - No horizontal overflow. - Logical and comfortable
content order. - Hero text and images must not overlap. - Buttons must
be easy to tap. - Slider must support touch/swipe gestures. - Product
and service cards must not become cramped. - Header and navigation menu
must work correctly. - Do not hide essential content simply because the
screen is small. - Optimize image sizing while preserving image quality
and aspect ratios. - Reduce heavy effects on smaller devices.

------------------------------------------------------------------------

## 15. Performance & Accessibility

-   Optimize images and use appropriate image dimensions.
-   Lazy-load images in sections below the fold.
-   Set image dimensions or aspect ratios to reduce layout shifts.
-   Avoid loading unnecessarily large image files.
-   Preserve page loading performance.
-   Use semantic HTML and a logical heading hierarchy.
-   Add meaningful alt text to images.
-   Ensure sufficient text/background contrast.
-   Support keyboard navigation for interactive elements.
-   Provide visible focus states for buttons and links.
-   Respect `prefers-reduced-motion`.
-   Avoid animations that cause stuttering or excessive resource usage.

------------------------------------------------------------------------

## 16. Important Implementation Rules

1.  Do not modify internal pages, the store system, or login
    functionality unless required to connect homepage elements.
2.  Do not remove any existing functionality.
3.  Do not change existing page URLs without verifying the correct
    destination.
4.  Do not create fake products, prices, ratings, statistics, or
    reviews.
5.  Do not use irrelevant, blurry, or low-quality images.
6.  Do not constrain the entire homepage to an unnecessarily narrow
    container. Use balanced content widths and consistent side spacing.
7.  Maintain consistent spacing, sizing, and visual patterns across all
    sections.
8.  Do not merely change colors. Improve the actual layout, hierarchy,
    and user experience.
9.  Avoid excessive animations and fast, distracting transitions.
10. Make changes to the homepage only wherever possible, reusing
    existing project components.

------------------------------------------------------------------------

## 17. Final Acceptance Checklist

Do not consider the task complete until all of the following have been
checked:

-   [ ] Header works on desktop and mobile.
-   [ ] Hero is a real slider with exactly three slides in the specified
    order.
-   [ ] Slide 1 links to the Veterinary Store.
-   [ ] Slide 2 links to Consultation Booking.
-   [ ] Slide 3 links to the Courses page.
-   [ ] Slider transitions are smooth and professional.
-   [ ] All slider buttons work.
-   [ ] Touch/swipe navigation works on mobile.
-   [ ] Service cards link to the correct pages.
-   [ ] Products are loaded from real project data.
-   [ ] Product availability, discounts, and prices are accurate.
-   [ ] Animal and store categories link to their actual pages.
-   [ ] Academy and service-provider banners work correctly.
-   [ ] Footer contains valid links.
-   [ ] RTL layout is correct throughout the page.
-   [ ] No horizontal overflow on mobile.
-   [ ] No console errors or obvious page-loading errors.
-   [ ] No existing functionality has been broken.

## Required Handover

After implementation:

1.  List all files that were modified or created.
2.  List any new libraries or dependencies added and explain why they
    were needed.
3.  Document the destinations connected to the homepage buttons.
4.  List the tests performed and their results.
5.  Identify any missing data, images, or URLs that require input
    instead of inserting placeholder content.

**Highest priority:** Build a polished three-slide Hero Slider with
smooth, professional animations, then improve the complete homepage
layout while preserving Vet Icon's existing functionality and real data.
