// Manual Hyprland frosted-glass setup.
// Required for userChrome.css.
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);
// In Firefox 161+ this only affects sidebar/webext panels, not the main chrome.
user_pref("browser.tabs.allow_transparent_browser", false);
