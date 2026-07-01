# DIY Design System

A high-performance, minimalist React design system inspired by Apple's design language. 374 components built with Tailwind CSS v4 and TypeScript.

## Installation

```bash
npm install diy-design-system
```

React and lucide-react are peer dependencies:

```bash
npm install react react-dom lucide-react
```

## Setup

### 1. Import the stylesheet

In your app root (e.g. `main.tsx` or `layout.tsx`):

```ts
import 'diy-design-system/style.css';
```

### 2. (Optional) Tailwind CSS v4

If you use Tailwind CSS v4 in your project and want to extend or override styles, add the library source to your content scan:

```css
/* your globals.css */
@import "tailwindcss";
@source "../node_modules/diy-design-system/src";
```

## Usage

```tsx
import { DiyButton, DiyBadge, DiyCard, DiyCardContent } from 'diy-design-system';

export default function Example() {
  return (
    <DiyCard>
      <DiyCardContent>
        <DiyBadge variant="success">New</DiyBadge>
        <DiyButton variant="primary" onClick={() => alert('clicked')}>
          Get started
        </DiyButton>
      </DiyCardContent>
    </DiyCard>
  );
}
```

## Available components

374 components across all categories:

| Category | Components |
|---|---|
| Layout | `DiyBox`, `DiyFlex`, `DiyGrid`, `DiyStack`, `DiyVStack`, `DiyHStack`, `DiyCenter`, `DiyContainer`, `DiySpacer`, `DiyDivider`, `DiySection` |
| Typography | `DiyHeading`, `DiyText`, `DiyLink`, `DiyCode`, `DiyBlockquote`, `DiyHighlight`, `DiyGradientText` |
| Buttons | `DiyButton`, `DiyIconButton`, `DiyButtonGroup`, `DiyDownloadButton`, `DiyShareButton` |
| Forms | `DiyInput`, `DiyTextArea`, `DiySelect`, `DiyCheckbox`, `DiyRadio`, `DiySwitch`, `DiySlider`, `DiyForm`, `DiyFormControl`, `DiyFormLabel`, `DiyFormErrorMessage` |
| Inputs | `DiySearchInput`, `DiyPasswordInput`, `DiyNumberInput`, `DiyEmailInput`, `DiyPhoneInput`, `DiyDateInput`, `DiyAmountInput`, `DiyCurrencyInput` |
| Feedback | `DiyAlert`, `DiyBadge`, `DiySpinner`, `DiySkeleton`, `DiyProgressBar`, `DiyTooltip`, `DiyCallout`, `DiyBanner` |
| Overlays | `DiyModal`, `DiyDialog`, `DiyDrawer`, `DiyPopover` |
| Navigation | `DiyTabs`, `DiyBreadcrumbs`, `DiyPagination`, `DiyMenu`, `DiyCommandPalette` |
| Data | `DiyTable`, `DiyDataGrid`, `DiyVirtualTable`, `DiyVirtualList` |
| Charts | `DiyLineChart`, `DiyBarChart`, `DiyAreaChart`, `DiyPieChart`, `DiyDonutChart`, `DiyScatterPlot` |
| Cards | `DiyCard`, `DiyMetricCard`, `DiyPricingCard`, `DiyImageCard` |
| Timeline & Steps | `DiyTimeline`, `DiyStepIndicator` (+ sub-components) |
| Stats | `DiyStat`, `DiyStatGroup`, `DiyKpiGrid` |
| Media | `DiyAvatar`, `DiyCarousel`, `DiyLightbox`, `DiyVideoPlayer`, `DiyAudioPlayer` |
| Utilities | `cn` (class name merger) |

## Bundle sizes

| File | Size | Gzip |
|---|---|---|
| `dist/index.js` (ESM) | 148 kB | 29 kB |
| `dist/index.cjs` (CJS) | 119 kB | 27 kB |
| `dist/style.css` | 65 kB | 11 kB |

## Requirements

- React ≥ 18
- react-dom ≥ 18
- lucide-react ≥ 0.400
- Tailwind CSS ≥ 4 (optional — styles are pre-bundled in `dist/style.css`)

## License

MIT
