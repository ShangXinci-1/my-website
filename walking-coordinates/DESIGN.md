# Design System

## 1. Visual Theme

### 1.1 Direction

The site uses the “Walking Coordinates” direction: documentary photography, deep crimson surfaces, near-black structure, white typography, and mineral-cyan route markers. The visual language should feel like a youth fieldwork map crossed with a restrained film title sequence.

### 1.2 Composition

Pages use asymmetric image fields, directional coordinate lines, strong section pacing, and high-contrast transitions between white, black, and crimson surfaces. Content remains legible on large presentation screens and collapses into a single narrative column on mobile.

## 2. Color System

### 2.1 Core Palette

- Primary crimson: `oklch(0.36 0.135 24)`
- Deep crimson: `oklch(0.245 0.082 22)`
- Bright red marker: `oklch(0.59 0.205 25)`
- Near-black: `oklch(0.115 0 0)`
- Pure white: `oklch(1 0 0)`
- Soft surface: `oklch(0.94 0.012 22)`
- Coordinate cyan: `oklch(0.72 0.074 200)`

### 2.2 Usage

Crimson carries the project identity, near-black establishes archival depth, and coordinate cyan marks routes, actions, and important transitions. White is reserved for reading surfaces and high-contrast type.

## 3. Typography

### 3.1 Font Stack

Use the installed Chinese system sans-serif stack defined by `--font-sans`. Heavy weights carry the documentary headline; regular weights support long-form reading. English archive labels remain short and functional.

### 3.2 Scale

Display headings use fluid `clamp()` sizing with a maximum of 96px. Body copy remains between 15px and 18px with generous line height. Long text stays within a readable line length.

## 4. Components

### 4.1 Navigation

Navigation uses simple text links with an animated underline and visible keyboard focus.

### 4.2 Route Explorer

Three tab controls switch the route narrative, locations, dates, coordinates, and documentary image. Active routes use a full crimson surface with white text and cyan metadata.

### 4.3 Outcome Sections

The digital exhibition is the dominant outcome. Supporting outcomes appear as one connected list rather than repeated floating cards.

### 4.4 Image Gallery

Documentary images use irregular editorial spans and open in an accessible modal. Every image carries meaningful Chinese alternative text.

## 5. Motion and Accessibility

### 5.1 Motion

Motion is limited to route-image transitions, coordinate-node pulses, image scale, and directional arrows. Easing uses `cubic-bezier(.16, 1, .3, 1)`.

### 5.2 Reduced Motion

All animations and transitions collapse to near-instant behavior when `prefers-reduced-motion: reduce` is active. Keyboard focus remains visible, and the image modal closes with Escape.

## 6. Responsive Behavior

### 6.1 Tablet

The hero becomes a vertical story, route controls move above the route panel, and outcome imagery stacks below its description.

### 6.2 Mobile

Navigation is simplified, grids become single-column, the gallery becomes a vertical sequence, and timeline descriptions remain aligned with their day markers.
