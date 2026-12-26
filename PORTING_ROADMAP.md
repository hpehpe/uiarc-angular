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

## Wave 2 — High-Value SaaS Operations & Scheduling (Complete: 26 / 26)
- [x] `calendar` → `ArcCalendarComponent`
- [x] `date-picker` → `ArcDatePickerComponent`
- [x] `date-range-picker` → `ArcDateRangePickerComponent`
- [x] `time-picker` → `ArcTimePickerComponent`
- [x] `command-palette` → `ArcCommandPaletteComponent`
- [x] `filter-toolbar` → `ArcFilterToolbarComponent`
- [x] `multi-select` → `ArcMultiSelectComponent`
- [x] `chip-group` → `ArcChipGroupComponent`
- [x] `avatar` → `ArcAvatarComponent`
- [x] `avatar-group` → `ArcAvatarGroupComponent`
- [x] `user-menu` → `ArcUserMenuComponent`
- [x] `notification-center` → `ArcNotificationCenterComponent`
- [x] `inline-edit` → `ArcInlineEditComponent`
- [x] `otp-input` → `ArcOtpInputComponent`
- [x] `phone-input` → `ArcPhoneInputComponent`
- [x] `radio-group` → `ArcRadioGroupComponent`
- [x] `form-field` → `ArcFormFieldComponent`
- [x] `context-menu` → `ArcContextMenuComponent`
- [x] `hover-card` → `ArcHoverCardComponent`
- [x] `bottom-sheet` → `ArcBottomSheetComponent`
- [x] `scroll-area` → `ArcScrollAreaComponent`
- [x] `tree-table` → `ArcTreeTableComponent`
- [x] `tree-view` → `ArcTreeViewComponent`
- [x] `timeline` → `ArcTimelineComponent`
- [x] `usage-meter` → `ArcUsageMeterComponent`
- [x] `onboarding-checklist` → `ArcOnboardingChecklistComponent`

---

## Wave 3 — Advanced Data Visualization & Rich Interactions (Complete: 31 / 31)
- [x] Charts (9): `line-chart`, `brush-chart`, `activity-heatmap`, `gauge`, `ridgeline`, `slope-chart`, `streamgraph`, `treemap`, `waffle-chart`
- [x] Controls & Actions (14): `action-button`, `action-swap`, `button-group`, `floating-button-group`, `hold-to-confirm`, `split-button`, `toggle-group`, `morph-select`, `elastic-slider`, `range-histogram-slider`, `ruler-slider`, `scrub-input`, `color-picker`, `rating`
- [x] Layout & Utilities (8): `resizable-panels`, `reorderable-list`, `swipe-actions`, `expandable-card`, `expandable-text`, `expanding-search`, `kbd`, `shortcut-recorder`

---

## Wave 4 — Editorial, Marketing, Chat & Specialty Primitives (Complete: 22 / 22)
- [x] Motion typography (9): `animated-counter`, `countdown`, `icon-morph`, `in-view-title`, `slot-text`, `text-morph`, `text-reveal`, `text-shimmer`, `wave-text`
- [x] Collaboration & content (7): `chat-thread`, `mention-input`, `reactions`, `rich-text-editor`, `signature-pad`, `code-block`, `json-viewer`
- [x] Media, pricing & banners (6): `announcement-bar`, `card-stack`, `carousel`, `cookie-consent`, `image-compare`, `plan-matrix`

> **Component Registry Parity:** **122 standalone Angular 22 component files covering 100% of all 123 upstream React components** (`password-strength` integrated into `ArcPasswordFieldComponent`, `toast` + `toast-stack` integrated into `ArcToastService` + `ArcToastStackComponent`).

---

## Page Blocks (7 High-Reuse Blocks Complete; 5 Intentionally Skipped)
- [x] `page-header` → `ArcPageHeaderBlockComponent`
- [x] `stats-band` → `ArcStatsBandBlockComponent`
- [x] `comparison-table` → `ArcComparisonTableBlockComponent`
- [x] `faq-section` → `ArcFaqSectionBlockComponent`
- [x] `cta-section` → `ArcCtaSectionBlockComponent`
- [x] `contact-section` → `ArcContactSectionBlockComponent`
- [x] `site-footer` → `ArcSiteFooterBlockComponent`
- [ ] Skipped as redundant with WorkOS / existing components: `login-centered`, `signup-form`, `plan-comparison` (covered by `ArcPlanMatrixComponent`), `empty-states` (covered by `ArcEmptyStateComponent`), `logo-marquee`
