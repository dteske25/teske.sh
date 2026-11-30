# Theming guidelines

Use [theme.css](src/theme.css) for branded `teske.sh` and `dteske.dev` interfaces. Both themes use deep red for filled actions through `--color-brand` and `--color-on-brand`. The dark theme uses bright red for links, labels, and focus. Use a project's established theme or client brand when one applies.

| Theme        | Projects                        | Palette                                 | Document root                      |
| ------------ | ------------------------------- | --------------------------------------- | ---------------------------------- |
| Professional | Consulting and `teske.sh`       | Warm white canvas with deep red accents | `<html data-theme="professional">` |
| Personal     | Personal tools and `dteske.dev` | Charcoal with deep red and bright red   | `<html data-theme="personal">`     |

Set the attribute in the document or layout so the chosen theme applies on first render. The stylesheet defaults to the professional theme when the attribute is omitted.

| Role            | Token                                                  | Guidance                                                                                           |
| --------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Page background | `--color-background`                                   | Default canvas                                                                                     |
| Raised surface  | `--color-surface`                                      | Cards, forms, and grouped controls                                                                 |
| Primary text    | `--color-text`                                         | Headings and body copy                                                                             |
| Secondary text  | `--color-text-muted`                                   | Supporting copy and metadata                                                                       |
| Accent          | `--color-accent`                                       | Primary actions, links, and keyboard focus                                                         |
| Text on accent  | `--color-on-accent`                                    | Labels on filled accent controls                                                                   |
| Borders         | `--color-border`, `--color-control-border`             | Subtle outlines for grouping, stronger outlines for controls                                       |
| Feedback        | `--color-success`, `--color-warning`, `--color-danger` | Pair feedback with a clear label or icon, especially where the brand and error colors are both red |

- Load Inter or Inter Variable for headings, body copy, and controls. Use the monospace stack for code and occasional technical details.
- Use a 4px spacing base. Start with 12–16px gaps within groups and 24–48px between sections. Use a consistent radius for controls and a slightly larger one for panels. Keep layouts responsive and cap long prose at about 65 characters per line.
- Keep consulting pages focused on the problem, the outcome, and one primary action. Personal sites can use small terminal-inspired details. In tools and dashboards, prioritize scanning, predictable controls, and clear feedback.
- Use one global token source. When using a component library, map tokens to its theme overrides after its base CSS. Set the page's background, text and font from these tokens. Use the theme assigned to the project so the brand is consistent across devices. Verify each theme the project supports.
- Aim for WCAG AA. Verify text contrast, control boundaries, visible keyboard focus and mobile touch targets. Use semantic controls, labels, and readable state messages. Respect reduced-motion preferences.
