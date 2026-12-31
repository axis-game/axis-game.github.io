/* THE LAUNCH SWITCH for / and /join. Turn a store on once Axis can really be downloaded there; until then its button says "Coming soon". */
var STORES = {
  ios:     { live: false, url: "https://apps.apple.com/app/id6792217886" },
  android: { live: false, url: "https://play.google.com/store/apps/details?id=com.dfogel.flipdeck" }
};
/* iPads call themselves Macs, so a Mac with a touch screen counts as one */
var PHONE = /android/i.test(navigator.userAgent) ? "android"
  : (/iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) ? "ios" : null;
