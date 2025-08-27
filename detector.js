/* Use with your existing CSS above. Shows the same overlay when ads are blocked,
          and removes it when not blocked. Replace 'xxxx' with your pub ID. */

var adTitle = 'يبدو أنك تستخدم برنامج حظر الإعلانات';
var adText = 'يرجى تعطيل برنامج حظر الإعلانات لدعم موقعنا وشكرا لك';
var adPub = 'xxxx';

(function () {
    const ADS_URL = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-' + adPub;

    function showOverlay() {
        if (document.querySelector('.ignielAdBlock')) return;
        var a = document.createElement('div');
        a.className = 'ignielAdBlock';
        a.innerHTML =
            '<div class="adblock-outer"><div class="adblock-inner">' +
            '<div class="adblock-icon"><svg viewBox="0 0 24 24"><path d="M3 10.5V15.5C3 20.19 6.81 24 11.5 24S20 20.19 20 15.5V7C20 5.62 18.88 4.5 17.5 4.5C17.33 4.5 17.16 4.5 17 4.55V4C17 2.62 15.88 1.5 14.5 1.5C14.27 1.5 14.04 1.53 13.83 1.59C13.46 .66 12.56 0 11.5 0C10.27 0 9.25 .89 9.04 2.06C8.87 2 8.69 2 8.5 2C7.12 2 6 3.12 6 4.5V8.05C5.84 8 5.67 8 5.5 8C4.12 8 3 9.12 3 10.5M5 10.5C5 10.22 5.22 10 5.5 10S6 10.22 6 10.5V15C7.66 15 9 16.34 9 18H11C11 15.95 9.77 14.19 8 13.42V4.5C8 4.22 8.22 4 8.5 4S9 4.22 9 4.5V11H11V2.5C11 2.22 11.22 2 11.5 2S12 2.22 12 2.5V11H14V4C14 3.72 14.22 3.5 14.5 3.5S15 3.72 15 4V12H17V7C17 6.72 17.22 6.5 17.5 6.5S18 6.72 18 7V15.5C18 19.09 15.09 22 11.5 22S5 19.09 5 15.5V10.5Z"></path></svg></div>' +
            '<div class="adblock-wrapper"><div class="adblock-title">' + adTitle + '</div><div class="adblock-text">' + adText + '</div></div>' +
            '</div></div>';
        document.body.appendChild(a);
        document.body.style.overflow = 'hidden';
    }

    function hideOverlay() {
        var a = document.querySelector('.ignielAdBlock');
        if (a) a.remove();
        document.body.style.overflow = '';
    }

    async function isBrave() {
        try { return !!(navigator.brave && await navigator.brave.isBrave()); }
        catch { return false; }
    }

    async function braveNeuteredPayload() {
        // Only run this deeper check on Brave
        if (!(await isBrave())) return false;
        try {
            // Try CORS first; fall back to no-cors if needed
            let res = await fetch(ADS_URL, { cache: 'no-store', mode: 'cors' });
            if (!res.ok) return true; // suspicious
            let text = await res.text();
            // Markers from the stub Brave serves when Shields is ON
            if (
                text.includes('uBlock Origin') ||
                text.includes('gorhill') ||
                text.includes('GNU General Public License') ||
                (text.includes('window.adsbygoogle = {') && text.includes('loaded: true'))
            ) return true;

            return false;
        } catch (e) {
            // If Brave blocks readable text, count as neutered
            return true;
        }
    }

    // Create the AdSense bootstrap <script>
    var ad = document.createElement('script');
    ad.src = ADS_URL;
    ad.async = true;
    ad.setAttribute('crossorigin', 'anonymous');

    // 1) Generic hard-block (Chrome/Opera extensions, etc.)
    ad.onerror = function () {
        showOverlay();
    };

    // 2) Loaded: check Brave’s “red 200” swapped payload
    ad.onload = function () {
        // Small delay to let any stub execute
        setTimeout(async function () {
            const neutered = await braveNeuteredPayload();
            if (neutered) {
                showOverlay();
            } else {
                hideOverlay();
            }
        }, 50);
    };

    document.head.appendChild(ad);
})();