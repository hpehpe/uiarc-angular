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

// Inputs & Forms (23)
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
export {
  ArcFilterToolbarComponent,
  type ArcFilterFacet,
} from './inputs/filter-toolbar.component';
export { ArcMultiSelectComponent } from './inputs/multi-select.component';
export {
  ArcChipGroupComponent,
  type ArcChipOption,
} from './inputs/chip-group.component';
export { ArcInlineEditComponent } from './inputs/inline-edit.component';
export { ArcOtpInputComponent } from './inputs/otp-input.component';
export {
  ArcPhoneInputComponent,
  type ArcDialCountry,
} from './inputs/phone-input.component';
export {
  ArcRadioGroupComponent,
  type ArcRadioOption,
} from './inputs/radio-group.component';
export { ArcFormFieldComponent } from './inputs/form-field.component';

// Date & Time (4)
export {
  ArcCalendarComponent,
  parseIsoDate,
  toIsoDate,
  type ArcCalendarCell,
  type ArcDateMatcher,
} from './datetime/calendar.component';
export { ArcDatePickerComponent } from './datetime/date-picker.component';
export {
  ArcDateRangePickerComponent,
  type ArcDateRange,
  type ArcDateRangePreset,
} from './datetime/date-range-picker.component';
export { ArcTimePickerComponent } from './datetime/time-picker.component';

// Disclosure & Overlays (13)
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
export {
  ArcCommandPaletteComponent,
  type ArcCommandItem,
} from './disclosure/command-palette.component';
export { ArcContextMenuComponent } from './disclosure/context-menu.component';
export { ArcHoverCardComponent } from './disclosure/hover-card.component';
export { ArcBottomSheetComponent } from './disclosure/bottom-sheet.component';
export { ArcScrollAreaComponent } from './disclosure/scroll-area.component';

// Identity & Notifications (4)
export {
  ArcAvatarComponent,
  type ArcAvatarSize,
} from './identity/avatar.component';
export {
  ArcAvatarGroupComponent,
  type ArcAvatarItem,
} from './identity/avatar-group.component';
export { ArcUserMenuComponent } from './identity/user-menu.component';
export {
  ArcNotificationCenterComponent,
  type ArcNotificationItem,
} from './identity/notification-center.component';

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

// Data, Hierarchy & Operations (14)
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
export {
  ArcTreeViewComponent,
  type ArcTreeNode,
} from './data/tree-view.component';
export {
  ArcTreeTableComponent,
  type ArcTreeTableColumn,
  type ArcTreeTableNode,
} from './data/tree-table.component';
export {
  ArcTimelineComponent,
  type ArcTimelineEvent,
} from './data/timeline.component';
export {
  ArcUsageMeterComponent,
  type ArcUsageSegment,
} from './data/usage-meter.component';
export {
  ArcOnboardingChecklistComponent,
  type ArcOnboardingStep,
} from './data/onboarding-checklist.component';
