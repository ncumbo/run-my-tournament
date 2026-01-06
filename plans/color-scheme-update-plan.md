# Golf Tournament Color Scheme Update Plan

## Overview

This document outlines the plan to update the color scheme of the golf tournament website to focus on golf green and yellow colors. The current design uses a mix of green, blue, and yellow colors, which will be simplified to primarily use golf green and yellow.

## Current Color Scheme Analysis

From the app.css file, the current color scheme includes:

### Primary Green Palette

- `--primary-green: #198038;` (Golf Green - Primary)
- `--light-green: #42be65;` (Light Green)
- `--dark-green: #0e6027;` (Dark Green)
- `--pale-green: #e8f5e8;` (Very Light Green for backgrounds)

### Secondary Blue Palette

- `--secondary-blue: #0f62fe;` (IBM Blue - Secondary)
- `--dark-blue: #0043ce;` (Darker IBM Blue)
- `--light-blue: #4589ff;` (Light IBM Blue)
- `--pale-blue: #e6f2ff;` (Very Light Blue for accents)

### Accent Yellow Palette

- `--accent-yellow: #f1c21b;` (Golf Yellow)
- `--dark-yellow: #d2a106;` (Darker Yellow)
- `--light-yellow: #fddc69;` (Light Yellow)
- `--pale-yellow: #fffacd;` (Very Light Yellow for highlights)

## Components Requiring Color Updates

1. **Buttons**
   - Primary buttons (currently green)
   - Secondary buttons (currently yellow)
   - Outline buttons (currently green outline)
   - Ghost buttons (currently green text)

2. **Headers and Navigation**
   - Header background (currently dark green)
   - Navigation active items (currently yellow)
   - Navigation hover states

3. **Sections and Cards**
   - Section backgrounds (alternating sections use pale green)
   - Card headers (currently green gradient)
   - Card borders and highlights
   - Featured/popular badges (currently yellow)

4. **Text Elements**
   - Headings (h1-h6, currently green)
   - Links (currently blue)
   - Accent text (yellow for highlights)

5. **Forms and Interactive Elements**
   - Form focus states (currently green)
   - Radio buttons and checkboxes (currently green accent)
   - Error states

## New Color Scheme Proposal

### Refined Green Palette

- `--primary-green: #198038;` (Golf Green - Primary, keep as is)
- `--light-green: #42be65;` (Light Green, keep as is)
- `--dark-green: #0e6027;` (Dark Green, keep as is)
- `--pale-green: #e8f5e8;` (Very Light Green for backgrounds, keep as is)

### Yellow Palette (Increased Prominence)

- `--accent-yellow: #f1c21b;` (Golf Yellow, keep as is)
- `--dark-yellow: #d2a106;` (Darker Yellow, keep as is)
- `--light-yellow: #fddc69;` (Light Yellow, keep as is)
- `--pale-yellow: #fffacd;` (Very Light Yellow for highlights, keep as is)

### Removing Blue Palette

We'll remove the blue palette and replace its uses with either green or yellow as appropriate:

- Primary actions and links: Green
- Secondary/supplementary actions: Yellow
- Accents and highlights: Yellow

## Specific Implementation Changes

### 1. CSS Variables Update

- Keep all green and yellow variables
- Remove all blue variables
- Update any components using blue variables to use green or yellow instead

### 2. Button Updates

- Primary buttons: Keep green
- Secondary buttons: Keep yellow
- Outline buttons: Keep green outline
- Ghost buttons: Keep green text
- Ensure consistent hover effects

### 3. Header and Navigation

- Keep dark green header background
- Keep yellow active indicators
- Update any blue accents to yellow

### 4. Text and Links

- Keep green headings
- Change link color from blue to dark green
- Update link hover states

### 5. Gradients and Effects

- Update any gradients using blue to use green/yellow instead
- Ensure shadows and effects use the green/yellow palette

### 6. Sections and Cards

- Keep alternating section backgrounds (pale green)
- Update card highlights that use blue to yellow
- Keep featured content with yellow accents

## Implementation Approach

The implementation will focus on the app.css file, Button.svelte component, and specific page styles in +page.svelte and register/+page.svelte files. We'll also ensure the layout component (+layout.svelte) uses the updated color scheme.

This focused approach will ensure a consistent color scheme throughout the application while maintaining the existing design structure.
