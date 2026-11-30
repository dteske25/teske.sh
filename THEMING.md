# Theming guidelines

Use [theme.css](src/theme.css) for branded consulting and personal projects. The shared dark theme pairs charcoal surfaces with deep red (`#990909`) for filled actions and bright red (`#ED5146`) for links, labels, and keyboard focus. Use a project's established theme or client brand when one applies.

| Role                  | Token                                                  | Guidance                                           |
| --------------------- | ------------------------------------------------------ | -------------------------------------------------- |
| Page background       | `--color-background`                                   | Default canvas                                     |
| Raised surface        | `--color-surface`                                      | Cards, forms, and grouped controls                 |
| Primary text          | `--color-text`                                         | Headings and body copy                             |
| Secondary text        | `--color-text-muted`                                   | Supporting copy and metadata                       |
| Brand and button text | `--color-brand`, `--color-on-brand`                    | Deep red fill and white labels for primary actions |
| Accent                | `--color-accent`                                       | Links, labels, and keyboard focus                  |
| Borders               | `--color-border`, `--color-control-border`             | Subtle dividers and stronger control boundaries    |
| Feedback              | `--color-success`, `--color-warning`, `--color-danger` | Pair feedback with a clear label or icon           |

- Load Inter or Inter Variable for headings, body copy, and controls. Use the monospace stack for code and occasional technical details.
- Use a 4px spacing base. Start with 12–16px gaps within groups and 24–48px between sections. Use a consistent radius for controls and a slightly larger one for panels. Keep layouts responsive and cap long prose at about 65 characters per line.
- Keep consulting pages focused on the problem, the outcome, and one primary action. Personal sites can use small terminal-inspired details. In tools and dashboards, prioritize scanning, predictable controls, and clear feedback.
- Use one global token source. When using a component library, map tokens to its theme overrides after its base CSS. Set the page's background, text and font from these tokens. Verify the theme across the layouts the project supports.
- Aim for WCAG AA. Verify text contrast, control boundaries, visible keyboard focus and mobile touch targets. Use semantic controls, labels, and readable state messages. Respect reduced-motion preferences.
