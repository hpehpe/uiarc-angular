// Arc UI v2 — Angular 22 Standalone Component Library
// Ported from kuratlielia/uiarc (MIT License)

// Core foundation
export {
  ARC_ACCENT_PRESETS,
  ArcThemeService,
  type ArcAccentPreset,
  type ArcDensity,
  type ArcThemeMode,
} from './theme.service';
export { ARC_MOTION, prefersReducedMotion } from './motion-tokens';

// Actions (6)
export {
  ArcButtonComponent,
  type ArcButtonSize,
  type ArcButtonVariant,
} from './actions/button.component';
export { ArcCopyButtonComponent } from './actions/copy-button.component';
export {
  ArcConfirmMorphComponent,
  type ArcConfirmPhase,
} from './actions/confirm-morph.component';
export {
  ArcSegmentedControlComponent,
  type ArcSegmentOption,
} from './actions/segmented-control.component';
export {
  ArcDropdownMenuComponent,
  type ArcMenuItem,
} from './actions/dropdown-menu.component';
export { ArcThemeSwitchComponent } from './actions/theme-switch.component';

// Inputs (15)
export { ArcInputComponent } from './inputs/input.component';
export { ArcTextareaComponent } from './inputs/textarea.component';
export { ArcPasswordFieldComponent } from './inputs/password-field.component';
export { ArcSearchFieldComponent } from './inputs/search-field.component';
export { ArcNumberFieldComponent } from './inputs/number-field.component';
export { ArcMoneyInputComponent } from './inputs/money-input.component';
export { ArcCheckboxComponent } from './inputs/checkbox.component';
export { ArcSwitchComponent } from './inputs/switch.component';
export { ArcSelectComponent, type ArcSelectOption } from './inputs/select.component';
export { ArcComboboxComponent } from './inputs/combobox.component';
export {
  ArcRadioCardsComponent,
  type ArcRadioCardOption,
} from './inputs/radio-cards.component';
export {
  ArcBillingToggleComponent,
  type ArcBillingCycle,
} from './inputs/billing-toggle.component';
export { ArcSliderComponent } from './inputs/slider.component';
export { ArcTagInputComponent } from './inputs/tag-input.component';
export { ArcFileDropzoneComponent } from './inputs/file-dropzone.component';

// Disclosure & Overlays (8)
export { ArcTabsComponent, type ArcTabItem } from './disclosure/tabs.component';
export {
  ArcAccordionComponent,
  type ArcAccordionItem,
} from './disclosure/accordion.component';
export { ArcDialogComponent } from './disclosure/dialog.component';
export { ArcDrawerComponent } from './disclosure/drawer.component';
export { ArcPopoverComponent } from './disclosure/popover.component';
export { ArcTooltipDirective } from './disclosure/tooltip.directive';
export {
  ArcBreadcrumbComponent,
  type ArcBreadcrumbItem,
} from './disclosure/breadcrumb.component';
export { ArcPaginationComponent } from './disclosure/pagination.component';

// Feedback (5 + service)
export { ArcAlertComponent, type ArcAlertTone } from './feedback/alert.component';
export {
  ArcToastService,
  type ArcToastItem,
  type ArcToastTone,
} from './feedback/toast.service';
export { ArcToastStackComponent } from './feedback/toast-stack.component';
export { ArcProgressComponent } from './feedback/progress.component';
export { ArcSkeletonComponent } from './feedback/skeleton.component';
export { ArcStepperComponent, type ArcStepItem } from './feedback/stepper.component';

// Data & Charts (9)
export {
  ArcBadgeComponent,
  type ArcBadgeTone,
  type ArcBadgeVariant,
} from './data/badge.component';
export {
  ArcStatusDotComponent,
  type ArcStatusState,
} from './data/status-dot.component';
export { ArcCardComponent } from './data/card.component';
export { ArcSparklineComponent } from './data/sparkline.component';
export { ArcMetricCardComponent } from './data/metric-card.component';
export { ArcEmptyStateComponent } from './data/empty-state.component';
export {
  ArcSortableDataTableComponent,
  type ArcSortDirection,
  type ArcTableColumn,
} from './data/sortable-data-table.component';
export {
  ArcBarChartComponent,
  type ArcBarChartDatum,
} from './data/bar-chart.component';
export {
  ArcDonutChartComponent,
  type ArcDonutDatum,
} from './data/donut-chart.component';
