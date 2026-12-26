# Arc UI (`kuratlielia/uiarc`) → Angular 22 Porting Roadmap

Upstream reference snapshot: `/Users/petereriksson/Dev/reusable/uiarc` (123 components + 12 page blocks).

---

## Wave 1 — Core SaaS Pack (Complete: 43 / 43)

### Foundation & Services
- [x] `foundation.css` (OKLCH light/dark tokens, 8 accent presets, comfortable density, `--series-1..4`, `--ease-spring`)
- [x] `ArcThemeService` (`theme.service.ts`) — SSR-safe light/dark, accent, and density manager
- [x] `ARC_MOTION` (`motion-tokens.ts`) — spring & timing constants + `prefersReducedMotion()`

### Actions (6)
- [x] `button` → `ArcButtonComponent`
- [x] `copy-button` → `ArcCopyButtonComponent`
- [x] `confirm-morph` → `ArcConfirmMorphComponent`
- [x] `segmented-control` → `ArcSegmentedControlComponent`
- [x] `dropdown-menu` → `ArcDropdownMenuComponent`
- [x] `theme-switch` → `ArcThemeSwitchComponent`

### Inputs & Forms (15)
- [x] `input` → `ArcInputComponent`
- [x] `textarea` → `ArcTextareaComponent`
- [x] `password-field` (incl. `password-strength`) → `ArcPasswordFieldComponent`
- [x] `search-field` → `ArcSearchFieldComponent`
- [x] `number-field` → `ArcNumberFieldComponent`
- [x] `money-input` → `ArcMoneyInputComponent`
- [x] `checkbox` → `ArcCheckboxComponent`
- [x] `switch` → `ArcSwitchComponent`
- [x] `select` → `ArcSelectComponent`
- [x] `combobox` → `ArcComboboxComponent`
- [x] `radio-cards` → `ArcRadioCardsComponent`
- [x] `billing-toggle` → `ArcBillingToggleComponent`
- [x] `slider` → `ArcSliderComponent`
- [x] `tag-input` → `ArcTagInputComponent`
- [x] `file-dropzone` → `ArcFileDropzoneComponent`

### Disclosure & Overlays (8)
- [x] `tabs` → `ArcTabsComponent`
- [x] `accordion` → `ArcAccordionComponent`
- [x] `dialog` → `ArcDialogComponent`
- [x] `drawer` → `ArcDrawerComponent`
- [x] `popover` → `ArcPopoverComponent`
- [x] `tooltip` → `ArcTooltipDirective`
- [x] `breadcrumb` → `ArcBreadcrumbComponent`
- [x] `pagination` → `ArcPaginationComponent`

### Feedback & Progress (5 + Service)
- [x] `alert` → `ArcAlertComponent`
- [x] `toast` / `toast-stack` → `ArcToastService` + `ArcToastStackComponent`
- [x] `progress` → `ArcProgressComponent`
- [x] `skeleton` → `ArcSkeletonComponent`
- [x] `stepper` → `ArcStepperComponent`

### Data & Charts (9)
- [x] `badge` → `ArcBadgeComponent`
- [x] `status-dot` → `ArcStatusDotComponent`
- [x] `card` → `ArcCardComponent`
- [x] `sparkline` → `ArcSparklineComponent`
- [x] `metric-card` → `ArcMetricCardComponent`
- [x] `empty-state` → `ArcEmptyStateComponent`
- [x] `sortable-data-table` → `ArcSortableDataTableComponent`
- [x] `bar-chart` → `ArcBarChartComponent`
- [x] `donut-chart` → `ArcDonutChartComponent`

---

## Wave 2 — High-Value SaaS Operations & Scheduling (Planned: 26)
Ideal next batch for CaribPay, StaffLog, and Hospitality PMS:
- [ ] `calendar`, `date-picker`, `date-range-picker`, `time-picker`
- [ ] `command-palette`, `filter-toolbar`, `multi-select`, `chip-group`
- [ ] `avatar`, `avatar-group`, `user-menu`, `notification-center`
- [ ] `inline-edit`, `otp-input`, `phone-input`, `radio-group`, `form-field`
- [ ] `context-menu`, `hover-card`, `bottom-sheet`, `scroll-area`
- [ ] `tree-table`, `tree-view`, `timeline`, `usage-meter`, `onboarding-checklist`

---

## Wave 3 — Advanced Data Visualization & Rich Interactions (Planned: 30)
- [ ] Charts: `line-chart`, `brush-chart`, `activity-heatmap`, `gauge`, `ridgeline`, `slope-chart`, `streamgraph`, `treemap`, `waffle-chart`
- [ ] Controls & Actions: `action-button`, `action-swap`, `button-group`, `floating-button-group`, `hold-to-confirm`, `split-button`, `toggle-group`, `morph-select`, `elastic-slider`, `range-histogram-slider`, `ruler-slider`, `scrub-input`, `color-picker`, `rating`
- [ ] Layout & Utilities: `resizable-panels`, `reorderable-list`, `swipe-actions`, `expandable-card`, `expandable-text`, `expanding-search`, `kbd`, `shortcut-recorder`

---

## Wave 4 — Editorial, Marketing, Chat & Specialty Primitives (Planned: 23)
- [ ] Motion typography: `animated-counter`, `countdown`, `icon-morph`, `in-view-title`, `slot-text`, `text-morph`, `text-reveal`, `text-shimmer`, `wave-text`
- [ ] Collaboration & content: `chat-thread`, `mention-input`, `reactions`, `rich-text-editor`, `signature-pad`, `code-block`, `json-viewer`
- [ ] Media & banners: `announcement-bar`, `card-stack`, `carousel`, `cookie-consent`, `image-compare`, `plan-matrix`

---

## Page Blocks (Planned: 12)
- [ ] `page-header`, `stats-band`, `comparison-table`, `plan-comparison`
- [ ] `login-centered`, `signup-form`, `empty-states`
- [ ] `faq-section`, `cta-section`, `contact-section`, `logo-marquee`, `site-footer`
