/**
 * Centralized registry of testIDs for E2E automated testing (Maestro / harness).
 *
 * Naming convention (values):
 * - tab_*      -> Navigation tabs / bottom bar buttons
 * - screen_*   -> Screen root views or major containers
 * - header_*   -> Top header bars
 * - scroll_*   -> Scrollable containers (ScrollView, List)
 * - sheet_*    -> Bottom sheets / modal overlays
 * - card_*     -> Informational / banner cards
 * - btn_*      -> Buttons and clickable items
 * - switch_*   -> Toggle switches
 * - switcher_* -> Segmented switchers
 * - txt_*      -> Text labels, titles and headers
 * - input_*    -> Text inputs and form fields
 * - search_*   -> Search headers / inputs
 * - icon_*     -> Icons (non-clickable or status indicators)
 * - avatar_*   -> Avatar components
 * - empty_*    -> Empty state containers
 * - snackbar_* -> Snackbar notifications
 */
export const testIds = {
  // Navigation & Tabs
  tabs: {
    home: "tab_home",
    explore: "tab_explore",
    profile: "tab_profile",
  },

  // Login Screen
  login: {
    screen: "screen_login",
    scroll: "scroll_login",
    title: "txt_login_title",
    subtitle: "txt_login_subtitle",
    emailInput: "input_login_email",
    passwordInput: "input_login_password",
    signInButton: "btn_login_sign_in",
    createAccountButton: "btn_login_create_account",
  },

  // Home Screen
  home: {
    screen: "screen_home",
    header: "header_home",
    notificationsButton: "btn_home_notifications",
    scroll: "scroll_home",
    welcomeBanner: "card_home_welcome",
    exploreCard: "btn_home_explore",
    profileCard: "btn_home_profile",
    githubCard: "btn_home_github",
  },

  // Explore Screen
  explore: {
    screen: "screen_explore",
    header: "header_explore",
    scroll: "scroll_explore",
    filledButton: "btn_explore_filled",
    tonalButton: "btn_explore_tonal",
    outlinedButton: "btn_explore_outlined",
    textButton: "btn_explore_text",
    leftIconButton: "btn_explore_left_icon",
    rightIconButton: "btn_explore_right_icon",
    disabledButton: "btn_explore_disabled",
    loadingButton: "btn_explore_loading",
    fullWidthButton: "btn_explore_full_width",
    searchHeader: "search_explore",
    searchQueryText: "txt_explore_search_query",
    themeCard: "btn_explore_list_card",
    notificationsCard: "btn_explore_notifications_card",
    notificationsSwitch: "switch_explore_notifications",
    featuredBanner: "card_explore_featured",
    bannerActionButton: "btn_explore_banner_action",
    emptyState: "empty_explore",
    emptyStateActionButton: "btn_explore_empty_action",
    usernameInput: "input_explore_username",
    passwordInput: "input_explore_password",
    datePickerInput: "input_explore_date",
    selectedDateText: "txt_explore_selected_date",
    openBottomSheetButton: "btn_explore_open_sheet",
    quickActionsSheet: "sheet_explore_quick_actions",
    sheetShareCard: "btn_explore_sheet_share",
    sheetBookmarkCard: "btn_explore_sheet_bookmark",
    carlosAvatar: "avatar_explore_carlos",
    adaAvatar: "avatar_explore_ada",
    anonymousAvatar: "avatar_explore_anonymous",
    viewSwitcher: "switcher_explore_view",
    selectedViewText: "txt_explore_selected_view",
    layoutSwitcher: "switcher_explore_layout",
    selectedLayoutText: "txt_explore_selected_layout",
  },

  // Profile Screen
  profile: {
    screen: "screen_profile",
    header: "header_profile",
    scroll: "scroll_profile",
    avatar: "avatar_profile",
    title: "txt_profile_title",
    description: "txt_profile_description",
    editProfileCard: "btn_profile_edit",
    notificationsCard: "btn_profile_notifications_card",
    notificationsSwitch: "switch_profile_notifications",
    privacyCard: "btn_profile_privacy",
    appearanceCard: "btn_profile_appearance",
    appearanceSheet: "sheet_profile_appearance",
    themeModeSwitcher: "switcher_theme_mode",
    themePresetSwitcher: "switcher_theme_preset",
    signOutButton: "btn_profile_sign_out",
    signOutSheet: "sheet_profile_sign_out",
    signOutCancelButton: "btn_profile_sign_out_cancel",
    signOutConfirmButton: "btn_profile_sign_out_confirm",
  },

  // Global Snackbar
  snackbar: {
    container: "snackbar_container",
    text: "txt_snackbar_message",
  },
} as const;

export interface ComponentTestProps {
  testID?: string;
  accessibilityLabel?: string;
}

/**
 * Helper for core interactive components (`AppButton`, `AppIcon`, `AppSwitch`).
 * NitroUI host primitives (`View`, `Text`, `Image`) do not accept `collapsable`
 * or native `testID` in SDK 0.7.0, so `collapsable` is omitted here.
 */
export function testProps(
  id?: string,
  accessibilityLabel?: string,
): ComponentTestProps {
  if (!id) {
    return accessibilityLabel ? { accessibilityLabel } : {};
  }
  return {
    testID: id,
    accessibilityLabel: accessibilityLabel ?? id,
  };
}

/**
 * Helper for non-interactive leaf components (`AppAvatar`, etc.).
 */
export function leafTestProps(
  id?: string,
  accessibilityLabel?: string,
): ComponentTestProps {
  return testProps(id, accessibilityLabel);
}

/**
 * Helper for container `View`s. Returns an empty object on NitroUI 0.7.0 since
 * native `View` props do not expose `testID` or `collapsable`.
 */
export function viewTestProps(_id?: string): Record<string, never> {
  return {};
}
