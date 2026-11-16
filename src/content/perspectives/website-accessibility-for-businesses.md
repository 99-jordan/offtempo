*The problem with an inaccessible website isn't simply that somebody finds it inconvenient. It's that the business has designed a way of doing things that some people cannot use.*

Imagine a financial advisory practice with a carefully designed online appointment calendar. The photographs are professional, the copy is clear, and the diary is connected to the right advisers.

One prospective client operates their computer with a keyboard rather than a mouse. They can navigate the pages, read the services and reach the booking calendar. Then the journey stops. Selecting a date requires dragging or clicking a control that cannot be reached or operated from the keyboard.

This is an illustrative scenario, not a reported incident. It shows why web accessibility deserves its own discussion rather than being treated as another conversion optimisation tactic.

**Web accessibility means designing and maintaining digital content and functions so that people with disabilities can perceive, understand, navigate and use them, including when they rely on assistive technology or different ways of interacting.** It concerns what people can *do*, not merely how a page looks.

A useful starting question for a business owner is therefore not, “Does our website look accessible?” It is, “Can people with different abilities complete the important things we ask them to do?”

## A website does not have one kind of user

A design team may review a site on a laptop using a mouse, a bright display and a reliable connection. That is one legitimate experience of the website, but not a representative test of everyone else's.

A visitor might enlarge text substantially because ordinary-sized copy is difficult to read. Someone may use a screen reader that announces the page's headings, links and buttons. Another person may navigate by keyboard, voice control or switch device. Someone with a hearing impairment may need captions to understand a recorded explanation. A person with a cognitive disability may need instructions that are consistent and written in straightforward language.

The [World Wide Web Consortium's Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/wcag/) organise accessibility around four principles: content should be **perceivable, operable, understandable and robust**. Together they provide a framework for identifying barriers, rather than relying on a vague impression of inclusivity.

What those principles mean for a professional services business is easier to understand through the everyday components of a site.

## The accessibility decisions hidden inside ordinary web design

### Can somebody operate the whole website without a mouse?

Menus, accordions, date pickers, pop-ups and enquiry buttons need to be usable from a keyboard. Focus should move in a sensible sequence; it should be visible and not trapped inside a component.

The W3C's [keyboard-compatibility guidance](https://www.w3.org/WAI/perspective-videos/keyboard/) explains why people who cannot use a mouse depend on keyboard access, and why native links, buttons and form controls are generally preferable to improvised clickable elements.

A site that passes the first few tabs but fails at the last step is not meaningfully usable for that task.

### Does information survive when someone cannot see the image?

Alternative text is often reduced to the instruction to “put descriptions on images”. That is only partly right.

The W3C's [images tutorial](https://www.w3.org/WAI/tutorials/images/) distinguishes **informative**, **functional**, **decorative** and **complex** images. A decorative background may need an empty alternative text attribute so it is ignored. An image used as a button needs to communicate its function. A chart may need its underlying information made available in text.

Consider a surveying practice publishing a chart showing average project durations. Describing it as “bar chart” identifies the format but does not convey the findings. If the chart contains information that matters, that information needs a text equivalent.

### Does the page remain usable when its appearance changes?

Colour contrast, legible typography, clear headings and layouts that adapt when text is enlarged affect whether people can read and understand the content. Relying on a coloured border alone to identify an invalid field can leave the problem unexplained to somebody who cannot distinguish the colours.

The relevant question is not whether a page looks elegant at the designer's preferred size. It is whether the design still communicates when someone changes the conditions under which they view it.

WCAG 2.2 sets testable requirements covering matters such as text contrast, reflow and keyboard focus. The details matter: an attractive colour palette is not evidence that the required contrast ratios have been met. Nor is a mobile-responsive layout automatic evidence that enlarged content will work properly.

### Can someone understand and correct the forms?

A contact form is part of the service, not merely a lead-capture device.

The W3C's [form-label guidance](https://www.w3.org/WAI/tutorials/forms/labels/) explains that controls need descriptive labels associated with the relevant fields. A placeholder that disappears when somebody starts typing is not an adequate substitute for a reliable label. Errors also need to be identifiable and understandable rather than communicated only through colour or a vague failure message.

If a user makes a mistake entering a telephone number, they should be able to understand what went wrong and where, without having to guess which field is affected.

This becomes especially important in multi-step applications, bookings and onboarding processes, where people may already have invested time entering information.

## What WCAG 2.2 actually changes

WCAG is the principal internationally used technical standard for web accessibility. It is not a single badge awarded for adding a toolbar or running a plugin.

The standard has three conformance levels: A, AA and AAA. **Level AA means satisfying all applicable Level A and Level AA success criteria**, not selecting a few convenient AA checks. The W3C recommends adopting WCAG 2.2 when developing or updating accessibility policies, while recognising that WCAG 2.0 and 2.1 continue to exist.

[WCAG 2.2 was first published in October 2023](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) and added nine success criteria relative to 2.1, including requirements concerning keyboard focus, dragging movements, target sizes, consistent help, repeated entry of information and accessible authentication. A revised W3C Recommendation was published in December 2024.

These additions reveal something significant: accessibility is not limited to traditional questions about text and colour. It increasingly addresses the interaction patterns that digital businesses routinely introduce.

For most businesses, WCAG 2.2 AA is a sensible **technical target** for design, development and testing. Whether a particular organisation is legally required to meet that precise standard is a separate question.

## What UK law does — and does not — require

This is where broad statements about “all UK websites needing WCAG certification” become misleading.

For **England, Scotland and Wales**, the [Equality Act 2010](https://www.legislation.gov.uk/ukpga/2010/15/body/data.html), especially sections 20 and 29 and the provisions on services and reasonable adjustments, establishes duties relevant to service providers. In appropriate circumstances, those duties can require reasonable changes to practices and accessible provision of information so disabled people are not placed at a substantial disadvantage.

That is not the same as a blanket statutory rule that every private business website must display a WCAG 2.2 AA certificate. There is no official universal certificate that substitutes for assessing the actual service and its barriers.

Separately, the **Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018** impose specific requirements on covered public-sector websites and apps. The government's [published accessibility guidance](https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps) explains a WCAG 2.2 AA expectation, accessibility statements and relevant exemptions or limitations for covered bodies.

A privately owned consultancy is not automatically a public-sector body simply because it sells services to a council. But some charities, publicly funded organisations and other unusual structures may fall within the public-sector rules; scope needs to be checked rather than assumed.

Northern Ireland has a different legal framework for disability discrimination in services, involving the **Disability Discrimination Act 1995**. The same GOV.UK guidance expressly distinguishes that position from the Equality Act 2010 in Great Britain.

The practical takeaway is not to treat accessibility as optional whenever a particular regulation does not apply. It is to understand the actual legal framework and build a service people can use, rather than relying on misleading compliance slogans.

## What the 2026 evidence tells us about accessibility failures

The scale of easily detected problems remains striking.

In its [February 2026 WebAIM Million study](https://webaim.org/projects/million/), WebAIM evaluated the homepages of one million popular websites using automated testing. **95.9% had at least one detected WCAG failure**, compared with 94.8% in the 2025 analysis. The most commonly detected categories included low-contrast text, missing alternative text, missing labels and empty links or buttons.

That is strong evidence that readily detectable barriers remain widespread on popular homepages. It is **not** a measured estimate of how many UK small-business websites are inaccessible, or how much revenue those sites lose. The sample was drawn from a popularity ranking, covered homepages rather than full user journeys, and used automated detection. Some barriers are invisible to that method.

Indeed, the W3C explicitly states that [automated tools cannot determine accessibility on their own](https://www.w3.org/WAI/test-evaluate/). Human judgement is necessary.

The study makes a useful point for founders: many failures arise in ordinary content-production and design decisions, not just in obscure technical systems. That means a serious response must include the people publishing pages, writing descriptions, choosing colours and configuring forms, as well as developers.

## What the commercial case really looks like

Accessibility is sometimes sold with a promised increase in conversions or a claim that every accessibility improvement directly boosts SEO. Neither is an appropriate universal prediction.

The commercial case is more grounded.

An accessible service journey can allow people who would otherwise be excluded to enquire, book, read, apply or purchase. Accessible information can make a business easier to engage with through different technologies and circumstances. Addressing barriers earlier may also avoid expensive rework later. The W3C's [business-case guidance](https://www.w3.org/WAI/business-case/) discusses potential benefits across innovation, market reach and legal risk.

None of that tells an individual firm exactly how much revenue accessibility work will create. A specialist advisory practice with a handful of high-value engagements needs a different business case from a high-traffic booking platform.

There's also a reputational issue more practical than public statements about inclusion: a business should be capable of delivering the accessibility it claims to value.

## A useful accessibility audit starts with tasks, not a score

Accessibility testing should not be reduced to running a scanner and publishing its score in a slide deck.

For a founder-led service business, start with three important journeys: learning whether the service is suitable, finding essential information, and making contact or arranging an appointment. Include any specialised steps such as uploading documents, signing in or reviewing a proposal.

Then evaluate them through several methods.

| Check | What to test | What a failure looks like |
|---|---|---|
| Keyboard use | Complete each journey without a mouse | A calendar or menu cannot be reached or operated |
| Screen reader and structure | Read headings, buttons, links and field names with assistive technology | Controls are announced without a meaningful name |
| Zoom and reflow | Enlarge text and test narrow viewing conditions | Content disappears, overlaps or requires impractical scrolling |
| Contrast and cues | Check relevant text and interface states against WCAG requirements | Essential information relies on faint text or colour alone |
| Forms and recovery | Submit incomplete or incorrect information | Errors cannot be located, explained or corrected |
| Media and imagery | Review captions, transcripts and meaningful image alternatives | Important content is unavailable outside sound or sight |

An automated checker can identify many code-level problems quickly. It cannot decide whether every piece of alternative text is useful, whether instructions make sense, or whether the full experience works for a person using particular assistive technology. The W3C's [evaluation guidance](https://www.w3.org/WAI/test-evaluate/tools/selecting/) explicitly distinguishes automation from human assessment.

Include paid testing with people with disabilities where possible; their experience complements technical checks. Prioritise barriers by severity, the importance of the journey, the number of people potentially affected and the difficulty of remediation. Keep a record of what was tested, what remains unresolved and when it will be reviewed. A completed scan is not the end of the work.

## Accessibility is an operating decision

Most inaccessible websites were not built by people who consciously wanted to exclude anyone. Problems often accumulate because accessibility has no clear owner.

The designer considers the visual system. The developer makes the component function. The marketer uploads the content. The founder signs off the overall impression. A year later, nobody knows who was meant to check keyboard interaction, document accessibility or the form's error states.

The solution is not necessarily a large accessibility programme. It is assigning responsibility at the points where the barriers are introduced.

Design standards should specify accessible components and contrast. Development reviews should include keyboard and assistive-technology checks. Content publishing should account for heading structure, link purpose, captions and alternative text. Major changes should trigger a new review of the actual journeys people need to complete.

This is different from Article 6's question of why interested visitors abandon an enquiry. Accessibility asks a more fundamental one: **has the business provided a usable route for people with different abilities in the first place?**

That is a standard worth treating seriously before the next redesign, the next campaign or the next new feature.

A website is not meaningfully open to the public merely because it has been published.

It needs to be usable by the public it claims to serve.

---

## Related OffTempo Perspectives and internal linking

Do not invent routes. The following are *editorial suggestions*, not confirmed live links:

- **Why Good Websites Lose Customers Before They Enquire** — EXISTING DRAFT #06; separate article on conversion and task friction. Verify its live URL before linking.
- **How to Map Search Intent to Your Service Pages** — PLANNED #14; connects inclusive content structure to search-intent design without making accessibility a ranking shortcut.
- **Technical SEO for Service Websites: What Actually Deserves Attention** — PLANNED #25; separate technical-SEO article; do not duplicate WCAG advice.
- **Why Buyers Decide Who They Trust Before They Speak to Sales** — EXISTING DRAFT #03; optional related perspective on evaluating a business before contact, not a substitute for accessibility.

**Relevant OffTempo service:** Digital Growth & AI Search (real route must be confirmed before publication). A contextual transition may note that website quality includes accessibility, user journeys and implementation standards without claiming WCAG compliance as an SEO ranking guarantee.

**Structured data:** `Article` or `BlogPosting` and `BreadcrumbList` only when they truthfully reflect the published article and its site navigation. No FAQ schema is required. Do not add accessibility-certification structured data that the business cannot substantiate.
