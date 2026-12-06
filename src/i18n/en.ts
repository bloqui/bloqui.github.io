import type { Dict } from './es';

const en: Dict = {
  lang: 'en',
  htmlLang: 'en',
  ogLocale: 'en_US',
  ogLocaleAlt: 'es_CO',
  home: '/en/',
  privacyPath: '/en/privacy/',
  meta: {
    title: 'bloqui · Spam call blocker for Android',
    description:
      'bloqui hangs up on spam calls before they ring and blocks ads, trackers and fraud on your Android phone. Free, no account, and your data never leaves.',
    ogAlt: 'bloqui, the mascot with headphones, next to the words "Your phone, spam-free"',
  },
  skip: 'Skip to content',
  nav: {
    services: 'Services',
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
    soonNote: 'The first version is on its way',
    meta: (v: string, mb: string) => `Version ${v} · ${mb} MB`,
    all: 'See all versions',
    requires: 'Android 10 or newer',
  },
  hero: {
    title: 'Your phone, spam-free.',
    lead: 'bloqui hangs up on spam calls before they ring and shuts the door on junk web traffic. Everything is decided on your phone.',
    secondary: 'See services',
    meta: 'Free · Android 10+ · No account',
    toast: { title: 'Call blocked', sub: "Didn't ring · 12 ms" },
    phoneAlt: 'bloqui home screen showing active status and the latest blocked calls',
  },
  statement: 'Everything happens on your phone. No accounts, no servers and no tracking.',
  services: {
    eyebrow: 'Services',
    title: 'A closed door for every kind of spam.',
    items: [
      {
        id: 'llamadas',
        name: 'Calls',
        title: 'Spam that never even rings.',
        body: 'Hangs up on or silences spam calls before they ring. Your contacts always get through.',
        points: ['Spots disguised VoIP calls', 'Rules by pattern, burst and schedule', 'History with the reason for every block'],
      },
      {
        id: 'web',
        name: 'Web',
        title: 'Less junk in every app.',
        body: 'Blocks ads, trackers, fraud and malware with a local VPN that only looks at DNS queries.',
        points: ["Your browsing isn't routed anywhere", 'Trusted lists, updated daily', 'Optional, with its own pause'],
      },
      {
        id: 'pronto',
        name: 'Coming soon',
        title: "And what's next.",
        body: 'bloqui will look after more corners of your phone. New services, very soon.',
        points: [],
      },
    ],
    callsAlt: 'Details of a call blocked by bloqui, with the reason and source IP (in Spanish)',
    blocked: 'blocked',
    allowed: 'allowed',
    dns: [
      { d: 'ads.example.net', kind: 'ads', blocked: true, danger: false },
      { d: 'cdn.example.org', kind: '', blocked: false, danger: false },
      { d: 'metrics.example.io', kind: 'tracker', blocked: true, danger: false },
      { d: 'login-verify.example.co', kind: 'fraud', blocked: true, danger: true },
    ],
  },
  privacy: {
    eyebrow: 'Privacy',
    title: 'Your data stays with you.',
    items: [
      { title: 'No servers', body: 'None of your data leaves your phone for bloqui.' },
      { title: 'No account', body: 'No sign-up, no email. Install and go.' },
      { title: 'No tracking', body: 'No analytics or ads, not even on this site.' },
    ],
    link: 'Read the privacy policy',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      { q: 'How much does bloqui cost?', a: 'Nothing. bloqui is free and has no ads.' },
      { q: 'Which phones does it work on?', a: "Any phone running Android 10 or newer. It's tested on Samsung with One UI. There's no iPhone version." },
      { q: 'Could it block someone important?', a: 'Your contacts and your allow list always get through. The riskier rules silence instead of hanging up, so you can still answer.' },
      { q: 'How do I install the APK?', a: 'Download it on your phone and open it. The first time, Android asks you to let your browser install apps; then you choose bloqui as your call screening app.' },
    ],
  },
  download: {
    title: 'Give your phone a doorkeeper.',
  },
  footer: {
    tagline: 'Blocks with care.',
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
          'This history deletes itself after 90 days (you can change that) and is excluded from cloud backups. You can clear it anytime from Settings.',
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
