import type { Dict } from './es';

const en: Dict = {
  lang: 'en',
  htmlLang: 'en',
  ogLocale: 'en_US',
  home: '/en/',
  privacyPath: '/en/privacy/',
  meta: {
    title: 'bloqui · Spam calls that never ring',
    description:
      'bloqui is a free Android app that hangs up on or silences spam calls before they ring. Your contacts always get through, and every decision happens on your phone.',
  },
  skip: 'Skip to content',
  nav: {
    how: 'How it works',
    rules: 'Rules',
    web: 'Web filter',
    privacy: 'Privacy',
    faq: 'FAQ',
    download: 'Download',
    menu: 'Menu',
    switchLang: 'Español',
    switchLangShort: 'ES',
  },
  release: {
    download: 'Download APK',
    soon: 'Coming soon',
    soonNote: 'The first version is on its way.',
    meta: (v: string, mb: string) => `version ${v} · ${mb} MB`,
    all: 'See all versions',
    requires: 'Android 10 or newer',
  },
  hero: {
    eyebrow: 'Call blocker for Android',
    title: 'Spam that never even rings.',
    lead: 'bloqui screens every call before it rings and hangs up on spam. Your contacts always get through, and everything is decided on your phone.',
    secondary: 'See how it works',
    facts: ['Free', 'Android 10+', 'No account', 'No ads'],
    toast: { title: 'Call blocked', sub: "didn't ring · 12 ms" },
    phoneAlt: 'bloqui home screen showing active status and the latest blocked calls',
  },
  problem: {
    eyebrow: 'The problem',
    title: 'Fake numbers that change on every attempt.',
    body: "Internet (VoIP) calls arrive disguised as Colombian numbers, and the number changes every time. Your phone's built-in blocking only handles one number at a time, so the spam keeps ringing.",
    caption: 'What a real one looks like',
    rows: [
      ['Caller ID', '++573272554767@198.96.222.158'],
      ['Visible number', '327 255 4767'],
      ['Type', 'SIP URI leaked from VoIP'],
      ['Source IP', '198.96.222.158'],
    ],
    verdictLabel: 'Why',
    verdict: 'It has an @ and an IP: a VoIP call with a disguised number.',
    verdictMeta: "BLOCK_SIP · hung up · didn't ring",
  },
  how: {
    eyebrow: 'How it works',
    title: 'A doorkeeper that answers for you.',
    steps: [
      { title: 'A call comes in', body: 'Android hands it to bloqui before your phone rings.' },
      { title: 'bloqui checks it', body: 'Your rules run in order, in memory and offline. The decision takes less than half a second.' },
      { title: 'Hang up or silence', body: "Spam is hung up without ringing or vibrating; doubtful calls come in silently so you can decide. Everything lands in your history." },
    ],
    note: 'Your contacts and your allow list always win over any rule.',
  },
  rules: {
    eyebrow: 'Rules',
    title: 'Built for the spam that hits Colombia.',
    lead: 'Turn each rule on separately and choose whether it hangs up or silences.',
    items: [
      { code: 'BLOCK_SIP', title: 'VoIP calls with an IP', body: 'Spots the @ and IP in the caller ID, the most reliable sign of a disguised call.' },
      { code: 'BLOCK_FORMAT', title: "Formats that don't add up", body: "Numbers that don't look like a Colombian number, foreign numbers and private callers." },
      { code: '327XXXXXXX', title: 'Patterns', body: 'Type ten characters using digits and X. bloqui shows live how many numbers it covers.' },
      { code: 'BLOCK_NEIGHBOR', title: 'Lookalikes of your number', body: 'Stops calls that copy your first digits to get you to pick up.' },
      { code: 'BLOCK_BURST', title: 'Bursts', body: 'If a number or prefix keeps calling within a few minutes, it gets blocked for 24 hours.' },
      { code: 'BLOCK_SCHEDULE', title: 'Contacts-only hours', body: 'Pick hours and days when only your contacts ring. At night, for example.' },
      { code: 'BLOCK_COMMERCIAL', title: 'Carrier labels', body: 'Blocks calls your carrier flags as marketing or suspicious (CRC Resolution 8308 of 2026).' },
      { code: 'BLOCK_BLACKLIST', title: 'Allow and block lists', body: 'By exact number, prefix or pattern. Unblocking someone takes two taps.' },
      { code: 'test mode', title: 'Test mode', body: 'Blocks nothing: it only notes which rule would have acted, so you can fine-tune calmly.' },
    ],
  },
  screens: {
    eyebrow: 'The app',
    title: 'Calm on the outside, precise on the inside.',
    items: [
      { src: '/screens/1-onboarding.webp', caption: 'Welcome', alt: 'bloqui welcome screen (in Spanish)' },
      { src: '/screens/2-inicio.webp', caption: 'Home', alt: 'Home screen with bloqui active and blocked call counters (in Spanish)' },
      { src: '/screens/3-historial.webp', caption: 'History', alt: 'History of blocked calls with search and rule filters (in Spanish)' },
      { src: '/screens/4-detalle.webp', caption: 'Details', alt: 'Details of a blocked call with the reason, IP and technical data (in Spanish)' },
      { src: '/screens/6-ajustes.webp', caption: 'Settings', alt: 'Settings with each rule toggled separately (in Spanish)' },
    ],
  },
  web: {
    eyebrow: 'Optional · Web filter',
    title: 'It shuts the door on junk web traffic too.',
    lead: 'Turn on the web filter and bloqui blocks ads, trackers, fraud and malware across all your apps, using a local VPN that only looks at DNS queries.',
    categories: [
      { name: 'ads', danger: false },
      { name: 'trackers', danger: false },
      { name: 'fraud & phishing', danger: true },
      { name: 'malware', danger: true },
    ],
    points: [
      { title: 'Your traffic stays put', body: "The VPN doesn't route your browsing anywhere: it only answers DNS queries and lets everything else go out directly." },
      { title: 'Trusted lists', body: 'AdGuard DNS filter, EasyPrivacy, Phishing Army and URLhaus, updated daily on Wi-Fi.' },
      { title: 'You pick the DNS', body: "Quad9 by default, or Cloudflare, AdGuard DNS or your carrier's." },
      { title: 'One-tap fixes', body: 'If a site stops loading, allow the domain or exclude that app from the filter.' },
    ],
    footnote: 'It turns on separately from call blocking and pauses on its own.',
  },
  privacy: {
    eyebrow: 'Everything stays on your phone',
    title: "Your calls are nobody else's business.",
    items: [
      { title: 'No bloqui servers', body: 'None of your data leaves your phone for bloqui. No accounts, no sign-up.' },
      { title: 'No internet for calls', body: 'Call blocking works even in airplane mode. Only the web filter uses the network, for DNS and its lists.' },
      { title: 'Private history', body: "It lives only on your phone, outside cloud backups, and deletes itself after 90 days or whenever you say." },
      { title: 'Few permissions', body: "It doesn't read your call log or phone state. Contacts access is optional." },
    ],
    link: 'Read the privacy policy',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Common questions.',
    items: [
      { q: 'How much does it cost?', a: 'Nothing. bloqui is free and has no ads.' },
      { q: 'Why an APK instead of Google Play?', a: "For now bloqui is published here, on GitHub. The first time, Android will ask you to let your browser install apps; you can turn that permission off again afterwards." },
      { q: 'Will it work on my phone?', a: "Yes, if it runs Android 10 or newer. It's tested on Samsung phones with One UI. There's no iPhone version." },
      { q: 'Could it block someone important?', a: 'Your contacts and your allow list always get through. The riskier rules silence instead of hanging up, so the call comes in without ringing and you can still answer. Test mode shows what bloqui would do before you turn it on.' },
      { q: "Do I lose my phone's spam filter?", a: "Android allows only one call screening app at a time. If you pick bloqui, it replaces your phone's filter; bloqui tells you this when you start." },
      { q: 'Can I use it with another VPN?', a: "Call blocking, yes. The web filter, no: Android allows only one VPN at a time, so if you turn on another one, the web filter pauses and bloqui shows it." },
    ],
  },
  download: {
    eyebrow: 'Download',
    title: 'Give your phone a doorkeeper.',
    steps: ['Download the APK on your phone.', 'Open it and allow the install.', 'Choose bloqui as your call screening app.'],
  },
  footer: {
    tagline: 'Blocks with care.',
    product: 'Product',
    project: 'Project',
    releases: 'Releases',
    github: 'GitHub',
    made: 'Made for Colombia.',
    rights: 'bloqui',
  },
  privacyPage: {
    title: 'Privacy policy',
    updated: 'Last updated: December 5, 2026',
    back: 'Back to home',
    intro: 'bloqui is built so your data stays on your phone. This page explains what the app stores, what uses the network and what happens on this website.',
    sections: [
      {
        h: 'What the app stores',
        p: [
          'Each blocked or silenced call is saved on your phone with the number, the caller ID your carrier sent, the IP if present, the rule that acted and the time. If you turn on the web filter, it also saves blocked domains with the time, app and list; for allowed domains it only keeps daily counts.',
          "This history deletes itself after 90 days (you can change that) and is excluded from cloud backups. You can clear it anytime from Settings.",
        ],
      },
      {
        h: 'What leaves your phone',
        p: [
          "Nothing goes to a bloqui server: there isn't one. No accounts, analytics or ads.",
          "Call blocking doesn't use the internet. The web filter, only if you turn it on, uses the network for two things: forwarding allowed DNS queries to the DNS you choose (Quad9 by default, Cloudflare, AdGuard DNS or your carrier's) and downloading its filter lists from each list's public address. Those services see your IP like any internet connection and follow their own policies.",
          'If you turn on advanced content filtering, the local proxy opens the same connections your browser requested, on its behalf, without storing the content. It never decrypts banking, payments, health or government sites.',
        ],
      },
      {
        h: 'Permissions',
        p: [
          "bloqui asks for the call screening role to decide on each call. Contacts access is optional and is used to always let your contacts through; your address book never leaves the phone. VPN, notification and internet permissions are only requested if you turn on the web filter. It doesn't ask to read your call log or phone state.",
        ],
      },
      {
        h: 'This website',
        p: [
          "bloqui.github.io uses no cookies, analytics or trackers, and fonts are served from the site itself. It's hosted on GitHub Pages, and GitHub may log technical visit data such as your IP under its own privacy statement. The APK is downloaded from GitHub Releases.",
        ],
      },
      {
        h: 'Contact',
        p: ['If you have questions about this policy, reach us by opening an issue at github.com/bloqui.'],
      },
    ],
  },
  notFound: {
    title: "This page doesn't exist.",
    body: "bloqui looked everywhere and couldn't find it.",
    back: 'Back to home',
  },
};

export default en;
