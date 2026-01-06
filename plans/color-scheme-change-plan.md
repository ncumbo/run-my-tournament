# Website Color Scheme Change Plan

## Overview

The goal is to change the website's color scheme, specifically making the header dark green instead of white, and updating the rest of the page with a complementary color scheme.

## Header Changes

### 1. Update Header Background in src/routes/+layout.svelte

```css
/* Original */
.header {
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

/* Change to */
.header {
  background-color: var(--dark-green);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  position: sticky;
  top: 0;
  z-index: 100;
}
```

### 2. Update Navigation Links for Better Contrast

```css
/* Original */
.main-nav a {
  color: var(--text-dark);
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 0;
  transition: color 0.3s ease;
}

.main-nav a:hover {
  color: var(--primary-green);
}

.main-nav li.active a {
  color: var(--primary-green);
  border-bottom: 2px solid var(--primary-green);
}

/* Change to */
.main-nav a {
  color: var(--white);
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 0;
  transition: color 0.3s ease;
}

.main-nav a:hover {
  color: var(--accent-yellow);
}

.main-nav li.active a {
  color: var(--accent-yellow);
  border-bottom: 2px solid var(--accent-yellow);
}
```

### 3. Logo Considerations

The logo (`horizontal-ibm-buffalo-logo.jpg`) may not have enough contrast against the dark green background. Consider adding a light background or padding around the logo for better visibility:

```css
/* Add to improve logo visibility against dark background */
.logo a {
  background-color: rgba(255, 255, 255, 0.9);
  padding: 5px 10px;
  border-radius: 4px;
  display: inline-block;
}
```

## Global Color Scheme Updates

### 1. Update Button Color Scheme in src/app.css

To make the buttons more consistent with the new dark header:

```css
/* Consider updating primary button styles to complement dark header */
.btn-primary {
  background: var(--dark-green);
  color: var(--white);
  border: 2px solid transparent;
  box-shadow: var(--shadow);
}

.btn-primary:hover {
  background: var(--primary-green);
  transform: translateY(-2px);
  box-shadow: var(--shadow-green);
  text-decoration: none;
  color: var(--white);
}
```

### 2. Section Background Updates

The even-numbered sections have a light gray background. Consider updating for better flow:

```css
/* Original */
.section:nth-child(even) {
  background-color: var(--light-gray);
}

/* Change to */
.section:nth-child(even) {
  background-color: var(--pale-green);
}
```

### 3. Card Header Updates

Update card headers to use the dark green:

```css
/* Original */
.card-header {
  background: var(--gradient-green);
  color: var(--white);
  padding: 2rem;
  text-align: center;
  position: relative;
}

/* Change to */
.card-header {
  background: linear-gradient(135deg, var(--dark-green), var(--primary-green));
  color: var(--white);
  padding: 2rem;
  text-align: center;
  position: relative;
}
```

### 4. Update the Gradient Variables

Consider updating the gradient to use more of the dark green:

```css
/* Original */
--gradient-green: linear-gradient(
  135deg,
  var(--primary-green) 0%,
  var(--light-green) 100%
);

/* Change to */
--gradient-green: linear-gradient(
  135deg,
  var(--dark-green) 0%,
  var(--primary-green) 100%
);
```

## Implementation Considerations

1. Test the changes thoroughly to ensure good contrast across the site
2. Check for any areas where text might be hard to read against new backgrounds
3. Ensure all interactive elements (buttons, links) still appear clickable and follow common UI patterns
4. Consider accessibility guidelines for color contrast
