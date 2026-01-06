# Golf Tournament Website Rebuild Plan

## Overview

This document outlines the plan for rebuilding a golf tournament website using Svelte. The website will consist of two main pages:

1. **Landing Page**: Displaying all tournament information (when, where, price, etc.)
2. **Registration Page**: Allowing users to register for the tournament

The site will be designed to be reusable for different golf tournaments, with a focus on simplicity, clarity, and ease of use.

## Architecture

### Technology Stack

- **Framework**: Svelte
- **Styling**: CSS with responsive design
- **Form Handling**: Native Svelte form bindings
- **Routing**: SvelteKit routing

### Directory Structure

```
src/
├── lib/
│   ├── components/
│   │   ├── ui/           # Reusable UI components
│   │   ├── layout/       # Layout components
│   │   └── sections/     # Page section components
│   ├── data/            # Tournament data store
│   └── utils/           # Utility functions
├── routes/
│   ├── +layout.svelte   # Shared layout with footer
│   ├── +page.svelte     # Landing page
│   └── register/
│       └── +page.svelte # Registration page
└── app.css             # Global styles
```

## Component Design

### Shared Components

1. **Header Component**
   - Tournament logo/name
   - Navigation links
   - Responsive mobile menu

2. **Footer Component**
   - Links to other parts of the website
   - Social media links
   - Contact information
   - Copyright information

3. **UI Components**
   - Button
   - Card
   - Input fields
   - Form elements

### Landing Page Components

1. **Hero Section**
   - Tournament name and date
   - Featured image
   - Call-to-action button for registration

2. **Tournament Info Section**
   - When: Date and time details
   - Where: Location information with map
   - Format: Tournament format details

3. **Pricing Section**
   - Individual pricing
   - Group pricing
   - Sponsor pricing options

4. **Timeline Section**
   - Schedule of events
   - Important dates

5. **Charity Section**
   - Information about the charity
   - Impact of donations
   - Previous fundraising achievements

### Registration Page Components

1. **Registration Form**
   - Player information fields
   - Team registration option
   - Registration type selection
   - Special requests/accommodations

2. **Payment Summary**
   - Fee breakdown
   - Total calculation
   - Payment method selection

## Data Management

### Tournament Data

Tournament information will be stored in a central data store that can be easily modified for different tournaments:

```javascript
// Example tournament data structure
const tournamentData = {
  name: "Golf Charity Tournament",
  date: "June 15, 2026",
  time: "12:00 PM EST",
  location: {
    name: "Pine Valley Golf Club",
    address: "123 Golf Course Road, Anytown, USA",
    coordinates: { lat: 40.7128, lng: -74.006 },
  },
  format: "18-Hole Scramble",
  pricing: {
    individual: 150,
    foursome: 550,
    sponsorships: [
      { name: "Hole Sponsor", price: 500 },
      { name: "Corporate Sponsor", price: 2500 },
      { name: "Premium Sponsor", price: 5000 },
    ],
  },
  charity: {
    name: "Kate's Krew",
    description: "Supporting research for rare diseases",
    website: "https://example.org/charity",
  },
  timeline: [
    { time: "11:00 AM", event: "Check-in & Registration" },
    { time: "12:00 PM", event: "Shotgun Start" },
    { time: "5:00 PM", event: "Awards Ceremony & Dinner" },
  ],
  contact: {
    email: "golf@example.org",
    phone: "(555) 123-4567",
  },
};
```

### Registration Data

Registration form data will be handled using Svelte's reactive form bindings:

```javascript
// Example registration data structure
let registrationData = {
  playerName: "",
  email: "",
  phone: "",
  registrationType: "", // individual, foursome
  teamMembers: [], // if foursome
  specialRequests: "",
  paymentMethod: "",
};
```

## Responsive Design Strategy

The website will follow a mobile-first approach with responsive breakpoints:

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 769px

Key responsive design principles:

1. Flexible grid layouts using CSS Grid and Flexbox
2. Responsive typography with relative units
3. Optimized images for different screen sizes
4. Touch-friendly UI elements for mobile
5. Collapsible navigation for smaller screens

## User Flow

### Landing Page Flow

1. User arrives at landing page
2. Views tournament information (date, location, format)
3. Explores pricing options
4. Learns about the charity cause
5. Reviews tournament timeline
6. Clicks "Register Now" button
7. Navigates to registration page

### Registration Flow

1. User selects registration type (individual/group)
2. Fills out personal information
3. Adds team members if applicable
4. Reviews registration summary
5. Completes payment process
6. Receives confirmation

## Implementation Plan

1. **Setup Project Structure**
   - Create component directories
   - Set up routing
   - Establish global styles

2. **Develop Shared Components**
   - Create reusable UI components
   - Implement header and footer
   - Build layout templates

3. **Implement Landing Page**
   - Create hero section
   - Build information sections
   - Implement responsive design

4. **Implement Registration Page**
   - Create registration form
   - Implement form validation
   - Build payment summary section

5. **Connect Pages**
   - Set up navigation between pages
   - Ensure consistent styling
   - Implement shared footer links

6. **Testing**
   - Test responsive design on multiple devices
   - Verify form validation
   - Check navigation and links

## Future Enhancements

Potential features for future iterations:

1. **Admin Dashboard**
   - Manage registrations
   - Update tournament information
   - View analytics

2. **Payment Processing Integration**
   - Connect to payment gateway
   - Process credit card payments
   - Send receipts

3. **Team Management**
   - Allow captains to manage team members
   - Team communication features
   - Team scoring

4. **Expanded Content**
   - Photo gallery
   - Leaderboard
   - Sponsor showcase
   - Volunteer registration

## Conclusion

This plan provides a comprehensive approach to rebuilding the golf tournament website with a focus on simplicity and reusability. By implementing the two main pages (landing and registration) with a shared layout and footer navigation, we'll create a streamlined experience for users while maintaining the flexibility to reuse the site for different tournaments.
