# Golf Tournament Color Scheme Implementation Guide

This document provides detailed instructions for implementing the golf green and yellow color scheme update. It lists specific files to modify and the exact changes needed in each file.

## 1. Update CSS Variables in app.css

### Changes to Make:

- Keep all green and yellow variables
- Remove all blue variables or replace their references
- Update any components using blue variables to use green or yellow

Specific lines to modify in `src/app.css`:

```css
/* Remove or comment out these lines (11-15) */
/* Secondary Blue Palette */
--secondary-blue: #0f62fe; /* IBM Blue - Secondary */
--dark-blue: #0043ce; /* Darker IBM Blue */
--light-blue: #4589ff; /* Light IBM Blue */
--pale-blue: #e6f2ff; /* Very Light Blue for accents */

/* Update gradients that use blue (lines 46-50) */
--gradient-blue: linear-gradient(
  135deg,
  var(--primary-green) 0%,
  /* Replace --secondary-blue with --primary-green */ var(--light-green) 100%
    /* Replace --light-blue with --light-green */
);
```

## 2. Update Text and Link Styles in app.css

### Changes to Make:

- Update link colors from blue to green
- Update h4 heading color from blue to green or yellow

Specific lines to modify in `src/app.css`:

```css
/* Update h4 color (line 122) */
h4 {
  font-size: 1.25rem;
  color: var(--dark-green); /* Change from --secondary-blue to --dark-green */
}

/* Update link styles (lines 140-148) */
a {
  color: var(--dark-green); /* Change from --secondary-blue to --dark-green */
  text-decoration: none;
  transition: var(--transition);
}

a:hover {
  color: var(--primary-green); /* Change from --dark-blue to --primary-green */
  text-decoration: underline;
}
```

## 3. Update Card Styles in app.css

### Changes to Make:

- Update card header styles using blue to use green or yellow instead

Specific lines to modify in `src/app.css`:

```css
/* Update card header style (line 264-266) */
.card-header-blue {
  background: var(
    --gradient-green
  ); /* Change from --gradient-blue to --gradient-green */
}
```

## 4. Update Button Component

### Changes to Make in `src/lib/components/ui/Button.svelte`:

- Ensure consistent button styles using the green/yellow palette
- No specific changes needed in the button component, as it already uses the primary green and accent yellow colors

## 5. Update Layout Styles in +layout.svelte

### Changes to Make in `src/routes/+layout.svelte`:

- Update any blue references in the layout styles

Specific lines to modify in `src/routes/+layout.svelte`:

```css
/* Update button styles if needed (lines 173-181) */
.btn-primary {
  background-color: var(
    --accent-yellow
  ); /* Already using yellow, no change needed */
  color: var(--text-dark);
}

.btn-primary:hover {
  background-color: var(
    --light-yellow
  ); /* Already using yellow, no change needed */
  transform: translateY(-2px);
}
```

## 6. Update Home Page Styles in +page.svelte

### Changes to Make in `src/routes/+page.svelte`:

- Update pricing card headers, timelines, and other elements using blue to green/yellow

Specific lines to modify in `src/routes/+page.svelte`:

```css
/* Update pricing card header (lines 400-404) */
.pricing-card-header {
  background: linear-gradient(135deg, var(--primary-green), var(--light-green));
  /* No change needed - already using green gradient */
}

/* Ensure any timeline elements use green/yellow */
/* Timeline is already using primary-green and accent-yellow */
```

## 7. Update Registration Page Styles in register/+page.svelte

### Changes to Make in `src/routes/register/+page.svelte`:

- Update form elements, modals, and other components using blue to green/yellow
- Registration page is already primarily using green and yellow colors

## Final Verification

After implementing all changes:

1. Verify that no blue colors remain in the UI
2. Ensure all interactive elements (buttons, links, form controls) use the green/yellow palette
3. Check for consistency in gradients, backgrounds, and accents
4. Test on multiple screen sizes to ensure responsive design works with the new color scheme
