/**
 * Published project slugs, importable by vite.config.js at config time
 * (keep this file dependency-free!). Used for sitemap generation and
 * prerendering; nginx only serves prerendered /project/<slug> pages, any
 * other slug is a 404.
 *
 * When a draft project in data/projects.js is published (draft: false),
 * add its slug here as well, or its page will 404 in production.
 */
export const publishedSlugs = [
    'shooting-stars',
    'player0.0',
    'soundzam',
    'internship-io',
    'dpg-motm',
    'accessibility',
    'nh-samen-veilig',
    'internship-livewall',
    'tegelogy',
    'city-life-game',
    'jet-cache',
    'wehkamp',
    'marathon-planner',
    'espressions',
    'drinking-games',
    'proximus-monopoly',
    'racepilot',
];

// Drafts, waiting for banner images + final copy:
// 'rituals-launches', 'heineken-fhmf'
