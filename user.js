// Firefox user.js - Privacy and Performance Hardening
// Repository: https://github.com/veryveryjunior/firefox-config
// Description: Maximum privacy configuration with disabled telemetry, tracking and bloatware

/*** [1] TELEMETRY & DATA COLLECTION ***/
user_pref("toolkit.telemetry.enabled", false);
user_pref("toolkit.telemetry.unified", false);
user_pref("toolkit.telemetry.archive.enabled", false);
user_pref("toolkit.telemetry.newProfilePing.enabled", false);
user_pref("toolkit.telemetry.shutdownPingSender.enabled", false);
user_pref("toolkit.telemetry.updatePing.enabled", false);
user_pref("toolkit.telemetry.bhrPing.enabled", false);
user_pref("toolkit.telemetry.firstShutdownPing.enabled", false);
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("breakpad.reportURL", "");
user_pref("browser.tabs.crashReporting.sendReport", false);

/*** [2] PRIVACY & TRACKING PROTECTION ***/
user_pref("privacy.resistFingerprinting", true); // Anti-fingerprinting
user_pref("geo.enabled", false); // Geolocation
user_pref("beacon.enabled", false); // Beacon API
user_pref("places.history.enabled", false); // Browsing history
user_pref("network.http.referer.XOriginPolicy", 2); // Referer control
user_pref("network.http.referer.XOriginTrimmingPolicy", 2);

/*** [3] PERFORMANCE & NETWORK ***/
user_pref("network.dns.disablePrefetch", true); // DNS prefetch
user_pref("network.prefetch-next", false);
user_pref("media.peerconnection.enabled", true); // WebRTC enabled

/*** [4] UI & FEATURES ***/
user_pref("browser.newtabpage.enabled", false); // New tab page
user_pref("browser.newtabpage.activity-stream.feeds.section.topstories", false);
user_pref("browser.newtabpage.activity-stream.feeds.topsites", false);
user_pref("browser.newtabpage.activity-stream.showSponsored", false);
user_pref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);
user_pref("extensions.pocket.enabled", false); // Pocket
user_pref("pdfjs.disabled", true); // Built-in PDF viewer

/*** [5] RECOMMENDATIONS & ADS ***/
user_pref("browser.urlbar.suggest.quicksuggest.sponsored", false);
user_pref("browser.urlbar.suggest.quicksuggest.nonsponsored", false);
user_pref("browser.urlbar.suggest.topsites", false);
user_pref("extensions.getAddons.showPane", false);
user_pref("extensions.htmlaboutaddons.recommendations.enabled", false);
user_pref("browser.discovery.enabled", false);
user_pref("dom.push.enabled", false); // Push notifications

/*** [6] SECURITY ***/
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);

// End of configuration
