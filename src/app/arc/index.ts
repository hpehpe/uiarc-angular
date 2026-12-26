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

// Wave 3 — Advanced Charts (9)
export {
  ArcLineChartComponent,
  type ArcLineSeries,
} from './charts/line-chart.component';
export {
  ArcBrushChartComponent,
  type ArcBrushPoint,
  type ArcBrushWindow,
} from './charts/brush-chart.component';
export {
  ArcActivityHeatmapComponent,
  type ArcHeatmapDay,
} from './charts/activity-heatmap.component';
export { ArcGaugeComponent } from './charts/gauge.component';
export {
  ArcRidgelineComponent,
  type ArcRidgelineRow,
} from './charts/ridgeline.component';
export {
  ArcSlopeChartComponent,
  type ArcSlopeItem,
} from './charts/slope-chart.component';
export {
  ArcStreamgraphComponent,
  type ArcStreamSeries,
} from './charts/streamgraph.component';
export {
  ArcTreemapComponent,
  type ArcTreemapItem,
} from './charts/treemap.component';
export {
  ArcWaffleChartComponent,
  type ArcWaffleSegment,
} from './charts/waffle-chart.component';

// Wave 3 — Rich Actions & Sliders (14)
export {
  ArcActionButtonComponent,
  type ArcActionState,
} from './actions/action-button.component';
export { ArcActionSwapComponent } from './actions/action-swap.component';
export { ArcButtonGroupComponent } from './actions/button-group.component';
export { ArcFloatingButtonGroupComponent } from './actions/floating-button-group.component';
export { ArcHoldToConfirmComponent } from './actions/hold-to-confirm.component';
export { ArcSplitButtonComponent } from './actions/split-button.component';
export {
  ArcToggleGroupComponent,
  type ArcToggleOption,
} from './actions/toggle-group.component';
export { ArcMorphSelectComponent } from './inputs/morph-select.component';
export { ArcElasticSliderComponent } from './inputs/elastic-slider.component';
export {
  ArcRangeHistogramSliderComponent,
  type ArcNumericRange,
} from './inputs/range-histogram-slider.component';
export { ArcRulerSliderComponent } from './inputs/ruler-slider.component';
export { ArcScrubInputComponent } from './inputs/scrub-input.component';
export { ArcColorPickerComponent } from './inputs/color-picker.component';
export { ArcRatingComponent } from './inputs/rating.component';

// Wave 3 — Layout & Utilities (8)
export { ArcResizablePanelsComponent } from './layout/resizable-panels.component';
export {
  ArcReorderableListComponent,
  type ArcReorderItem,
} from './layout/reorderable-list.component';
export {
  ArcSwipeActionsComponent,
  type ArcSwipeAction,
} from './layout/swipe-actions.component';
export { ArcExpandableCardComponent } from './layout/expandable-card.component';
export { ArcExpandableTextComponent } from './layout/expandable-text.component';
export { ArcExpandingSearchComponent } from './layout/expanding-search.component';
export { ArcKbdComponent } from './layout/kbd.component';
export { ArcShortcutRecorderComponent } from './layout/shortcut-recorder.component';

// Wave 4 — Motion Typography (9)
export { ArcAnimatedCounterComponent } from './motion/animated-counter.component';
export { ArcCountdownComponent } from './motion/countdown.component';
export {
  ArcIconMorphComponent,
  type ArcMorphIconPair,
} from './motion/icon-morph.component';
export { ArcInViewTitleComponent } from './motion/in-view-title.component';
export { ArcSlotTextComponent } from './motion/slot-text.component';
export { ArcTextMorphComponent } from './motion/text-morph.component';
export { ArcTextRevealComponent } from './motion/text-reveal.component';
export { ArcTextShimmerComponent } from './motion/text-shimmer.component';
export { ArcWaveTextComponent } from './motion/wave-text.component';

// Wave 4 — Collaboration & Content (7)
export {
  ArcChatThreadComponent,
  type ArcChatMessage,
} from './content/chat-thread.component';
export {
  ArcMentionInputComponent,
  type ArcMentionCandidate,
} from './content/mention-input.component';
export {
  ArcReactionsComponent,
  type ArcReactionItem,
} from './content/reactions.component';
export { ArcRichTextEditorComponent } from './content/rich-text-editor.component';
export { ArcSignaturePadComponent } from './content/signature-pad.component';
export { ArcCodeBlockComponent } from './content/code-block.component';
export { ArcJsonViewerComponent } from './content/json-viewer.component';

// Wave 4 — Media, Pricing & Banners (6)
export { ArcAnnouncementBarComponent } from './media/announcement-bar.component';
export {
  ArcCardStackComponent,
  type ArcStackCard,
} from './media/card-stack.component';
export {
  ArcCarouselComponent,
  type ArcCarouselSlide,
} from './media/carousel.component';
export {
  ArcCookieConsentComponent,
  type ArcCookiePreferences,
} from './media/cookie-consent.component';
export { ArcImageCompareComponent } from './media/image-compare.component';
export {
  ArcPlanMatrixComponent,
  type ArcPlanFeatureRow,
  type ArcPlanTier,
} from './media/plan-matrix.component';

// High-Reuse Page Blocks (7)
export { ArcPageHeaderBlockComponent } from './blocks/page-header.component';
export {
  ArcStatsBandBlockComponent,
  type ArcStatBandItem,
} from './blocks/stats-band.component';
export {
  ArcComparisonTableBlockComponent,
  type ArcComparisonColumn,
  type ArcComparisonRow,
} from './blocks/comparison-table.component';
export { ArcFaqSectionBlockComponent } from './blocks/faq-section.component';
export { ArcCtaSectionBlockComponent } from './blocks/cta-section.component';
export {
  ArcContactSectionBlockComponent,
  type ArcContactDetail,
  type ArcContactSubmission,
} from './blocks/contact-section.component';
export {
  ArcSiteFooterBlockComponent,
  type ArcFooterColumn,
  type ArcFooterLink,
} from './blocks/site-footer.component';
