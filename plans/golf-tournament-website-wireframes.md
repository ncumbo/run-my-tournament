# Golf Tournament Website Wireframes

## Landing Page Wireframe

```
+-------------------------------------------------------+
|                     HEADER                            |
| [Logo]        [Navigation Links]        [Register]    |
+-------------------------------------------------------+
|                                                       |
|                  HERO SECTION                         |
|                                                       |
|  +-------------------------------------------+        |
|  |                                           |        |
|  |  Tournament Name & Date                   |        |
|  |  Brief Description                        |        |
|  |                                           |        |
|  |  [Register Now Button]                    |        |
|  |                                           |        |
|  +-------------------------------------------+        |
|                                                       |
+-------------------------------------------------------+
|                                                       |
|               TOURNAMENT INFO SECTION                 |
|                                                       |
|  +---------------+  +---------------+  +------------+ |
|  |               |  |               |  |            | |
|  |     WHEN      |  |     WHERE     |  |   FORMAT   | |
|  |               |  |               |  |            | |
|  | Date & Time   |  | Location      |  | Tournament | |
|  | Details       |  | Map           |  | Rules      | |
|  |               |  |               |  |            | |
|  +---------------+  +---------------+  +------------+ |
|                                                       |
+-------------------------------------------------------+
|                                                       |
|                 PRICING SECTION                       |
|                                                       |
|  +---------------+  +---------------+  +------------+ |
|  |               |  |               |  |            | |
|  |  INDIVIDUAL   |  |    GROUP      |  |  SPONSOR   | |
|  |               |  |               |  |            | |
|  | $150          |  | $550          |  | Multiple   | |
|  | Details       |  | Details       |  | Options    | |
|  |               |  |               |  |            | |
|  | [Register]    |  | [Register]    |  | [Details]  | |
|  +---------------+  +---------------+  +------------+ |
|                                                       |
+-------------------------------------------------------+
|                                                       |
|                 TIMELINE SECTION                      |
|                                                       |
|  +-----------------------------------------------+    |
|  |                                               |    |
|  |  11:00 AM - Check-in & Registration           |    |
|  |                                               |    |
|  |  12:00 PM - Shotgun Start                     |    |
|  |                                               |    |
|  |  5:00 PM - Awards Ceremony & Dinner           |    |
|  |                                               |    |
|  +-----------------------------------------------+    |
|                                                       |
+-------------------------------------------------------+
|                                                       |
|                 CHARITY SECTION                       |
|                                                       |
|  +-----------------------------------------------+    |
|  |                                               |    |
|  |  [Charity Logo]                               |    |
|  |                                               |    |
|  |  About the Charity                            |    |
|  |  Impact of Donations                          |    |
|  |  Previous Fundraising Achievements            |    |
|  |                                               |    |
|  |  [Learn More Button]                          |    |
|  |                                               |    |
|  +-----------------------------------------------+    |
|                                                       |
+-------------------------------------------------------+
|                                                       |
|                     FOOTER                            |
|                                                       |
| [About] [Register] [Contact] [Sponsors] [History]     |
|                                                       |
| [Social Media Icons]                                  |
|                                                       |
| © 2026 Golf Tournament. All rights reserved.          |
|                                                       |
+-------------------------------------------------------+
```

## Registration Page Wireframe

```
+-------------------------------------------------------+
|                     HEADER                            |
| [Logo]        [Navigation Links]        [Home]        |
+-------------------------------------------------------+
|                                                       |
|                  HERO SECTION                         |
|                                                       |
|  +-------------------------------------------+        |
|  |                                           |        |
|  |  Registration                             |        |
|  |  Complete your tournament registration    |        |
|  |                                           |        |
|  +-------------------------------------------+        |
|                                                       |
+-------------------------------------------------------+
|                                                       |
|              REGISTRATION OPTIONS                     |
|                                                       |
|  +---------------+  +---------------+                 |
|  |               |  |               |                 |
|  |  INDIVIDUAL   |  |    GROUP      |                 |
|  |               |  |               |                 |
|  | $150          |  | $550          |                 |
|  | Details       |  | Details       |                 |
|  |               |  |               |                 |
|  +---------------+  +---------------+                 |
|                                                       |
+-------------------------------------------------------+
|                                                       |
|              REGISTRATION FORM                        |
|                                                       |
|  +-----------------------------------------------+    |
|  |                                               |    |
|  |  [ ] Individual ($150)                        |    |
|  |  [ ] Group/Foursome ($550)                    |    |
|  |                                               |    |
|  |  Player Information:                          |    |
|  |  +-------------------+  +------------------+  |    |
|  |  | Full Name         |  | Email            |  |    |
|  |  +-------------------+  +------------------+  |    |
|  |                                               |    |
|  |  +-------------------+  +------------------+  |    |
|  |  | Phone             |  | Company          |  |    |
|  |  +-------------------+  +------------------+  |    |
|  |                                               |    |
|  |  Additional Information:                      |    |
|  |  +---------------------------------------+    |    |
|  |  | Special Requests                      |    |    |
|  |  +---------------------------------------+    |    |
|  |                                               |    |
|  |  Team Members (if Group):                     |    |
|  |  +---------------------------------------+    |    |
|  |  | Add team member information           |    |    |
|  |  +---------------------------------------+    |    |
|  |                                               |    |
|  +-----------------------------------------------+    |
|                                                       |
+-------------------------------------------------------+
|                                                       |
|              PAYMENT SUMMARY                          |
|                                                       |
|  +-----------------------------------------------+    |
|  |                                               |    |
|  |  Registration Type: Individual               |    |
|  |  Registration Fee:  $150.00                  |    |
|  |                                               |    |
|  |  Total:             $150.00                  |    |
|  |                                               |    |
|  |  [Complete Registration]                      |    |
|  |                                               |    |
|  +-----------------------------------------------+    |
|                                                       |
+-------------------------------------------------------+
|                                                       |
|                     FOOTER                            |
|                                                       |
| [About] [Register] [Contact] [Sponsors] [History]     |
|                                                       |
| [Social Media Icons]                                  |
|                                                       |
| © 2026 Golf Tournament. All rights reserved.          |
|                                                       |
+-------------------------------------------------------+
```

## Mobile Responsive Considerations

### Mobile Landing Page Adaptations

- Stack all sections vertically
- Collapse navigation into a hamburger menu
- Ensure touch-friendly button sizes (min 44px height)
- Adjust font sizes for readability on small screens
- Convert multi-column layouts to single column

### Mobile Registration Page Adaptations

- Stack form fields vertically
- Full-width input fields
- Larger form controls for touch input
- Simplified payment summary
- Step-by-step form progression for complex inputs

## Component Hierarchy

### Landing Page Components

```
App
└── Layout
    ├── Header
    ├── HeroSection
    ├── TournamentInfoSection
    │   ├── InfoCard (When)
    │   ├── InfoCard (Where)
    │   └── InfoCard (Format)
    ├── PricingSection
    │   ├── PriceCard (Individual)
    │   ├── PriceCard (Group)
    │   └── PriceCard (Sponsor)
    ├── TimelineSection
    │   └── TimelineItem (multiple)
    ├── CharitySection
    └── Footer
```

### Registration Page Components

```
App
└── Layout
    ├── Header
    ├── HeroSection
    ├── RegistrationOptionsSection
    │   ├── OptionCard (Individual)
    │   └── OptionCard (Group)
    ├── RegistrationFormSection
    │   ├── RegistrationType
    │   ├── PlayerInformation
    │   ├── TeamMembers (conditional)
    │   └── AdditionalInformation
    ├── PaymentSummarySection
    └── Footer
```
