---
name: Daily Tasks PWA
colors:
  primary: "#4F46E5"
  secondary: "#10B981"
  surface: "#FFFFFF"
  background: "#F3F4F6"
  text-primary: "#111827"
  text-secondary: "#6B7280"
  error: "#EF4444"
typography:
  headline:
    fontFamily: "Inter, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
  body-md:
    fontFamily: "Inter, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "8px"
  lg: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: "{spacing.sm} {spacing.md}"
---

# Daily Tasks PWA

## Overview
A clean, minimal, and highly functional Daily Tasks application designed as a Progressive Web App (PWA). It aims to provide a frictionless experience for users to track their daily recurring habits and scheduled tasks. The tone is encouraging, clear, and focused.

## Colors
- **Primary (#4F46E5):** Indigo. Used for main actions, active states, and brand highlights.
- **Secondary (#10B981):** Emerald Green. Used to indicate successful task completion.
- **Surface (#FFFFFF):** White for cards and task items to ensure they pop against the background.
- **Background (#F3F4F6):** Light gray to reduce eye strain and provide contrast for surface elements.

## Typography
Using Inter for a modern, highly legible interface, especially critical on mobile devices where the app will mostly be used.

## Layout & Spacing
- Spacing is based on an 8px grid system.
- Content should generally have a max-width for desktop, but span full width (with `spacing.md` padding) on mobile.

## Elevation & Depth
- Soft shadows on cards (`box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)`) to separate task items from the background.

## Shapes
- Generous border radii (`16px` for cards) to make the app feel friendly and approachable.

## Components
- **Task Card:** The primary interactive element. Must clearly show task title, status (checkbox), and optional metadata (date).
- **Primary Button:** Used for adding new tasks or subscribing to push notifications.

## Do's and Don'ts
- **Do** make tap targets large enough for comfortable mobile use (minimum 44x44px).
- **Don't** use generic colors for success states; always rely on the semantic emerald green.
- **Do** provide immediate visual feedback when a task is toggled.
- **Don't** clutter the view; keep the daily list minimal and focused on today's goals.
