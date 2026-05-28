# UI Coding Standards

## Component Library

**All UI components must use [shadcn/ui](https://ui.shadcn.com/) exclusively.**

- ONLY shadcn/ui components are permitted in this project
- Creating custom UI components is strictly prohibited
- If a shadcn/ui component does not exist for a use case, install the closest available component and compose with it
- Install components via: `npx shadcn@latest add <component-name>`

## Date Formatting

All date formatting must use [date-fns](https://date-fns.org/).

Dates must be displayed in the following format: `do MMM yyyy`

Examples:
- 1st Sep 2025
- 2nd Aug 2025
- 3rd Jan 2026
- 4th Jun 2024

```ts
import { format } from "date-fns";

format(date, "do MMM yyyy"); // "1st Sep 2025"
```
