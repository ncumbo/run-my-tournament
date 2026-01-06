# Header Color Scheme Changes

## Current Header Styles (in +layout.svelte)

```css
.header {
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.main-nav a {
  color: var(--text-dark);
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 0;
  transition: color 0.3s ease;
}
```

## Proposed Header Style Changes

```css
.header {
  background-color: var(--dark-green);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  position: sticky;
  top: 0;
  z-index: 100;
}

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

## Additional Style Changes

- Logo area may need adjustments if the logo doesn't contrast well with the dark green background
- "Register Now" button in the header may need style adjustments for better contrast
- Consider updating other page sections to complement the new dark green header
