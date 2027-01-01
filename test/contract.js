// The theme's contract: what a site may rely on, and the shared contract of
// the four blog themes. Renaming or removing any of it is a breaking
// release. The suite tests (contract, coupling, plugin-classes) and the
// theme's own tests read it.

export const VIEWS = [
    'layouts/layout.pug',
    'partials/head.pug',
    'partials/tokens.pug',
    'partials/helpers.pug',
    'partials/header.pug',
    'partials/lang-switch.pug',
    'partials/footer.pug',
    'partials/scripts.pug',
    // extra partials the theme adds, contract too (README)
    'partials/page-header.pug',
    'partials/post-card.pug',
    // the home blocks of §S11.5, shared with Stack, Ansitz and Umwege
    'partials/home-series.pug',
    'partials/home-highlight.pug',
    'partials/home-about.pug',
]

// Withdrawn by the revision of 2026-11-23 (§S10); hero-media is Ansitz's own.
export const WITHDRAWN_SEAMS = ['partials/thumb-media.pug', 'partials/hero-media.pug']

export const SEAMS = [
    'partials/head-extra.pug',
    'partials/nav-main.pug',
    'partials/footer-extra.pug',
    'partials/scripts-extra.pug',
    'partials/post-media.pug',
    'partials/card-media.pug',
    'partials/post-tags.pug',
    'partials/post-pagination.pug',
    'partials/tag-overview.pug',
    'partials/tag-cloud.pug',
    'partials/feed-link.pug',
]

export const PAGE_TYPES = ['default', 'home', 'post', 'archive', 'tag']

export const BLOCKS = ['head', 'header', 'main', 'footer', 'scripts']

export const HELPERS = ['pageLang', 'sameLang', 'homeHref', 'formatDate', 'isoDate', 'hrefFor']

export const TOKENS = {
    color: ['bg', 'surface', 'text', 'muted', 'accent', 'accent_text', 'border', 'focus'],
    font: ['body', 'heading', 'mono'],
    size: ['base', 'measure', 'width', 'radius', 'space'],
}

// §S13-style defaults of the look "Plain" (§S4.4); size.base is the body
// text size, so width and measure are 800 px and 612 px (§S11.3).
export const TOKEN_DEFAULTS = {
    color: {
        bg: '#fff',
        surface: '#f5f5f4',
        text: '#141414',
        muted: '#676767',
        accent: '#000',
        accent_text: '#fff',
        border: '#e4e4e2',
        focus: '#141414',
    },
    size: { base: '1.0625rem', measure: '38.25rem', width: '50rem', radius: '0.375rem', space: '1.5rem' },
}

export const THEME_KEYS = ['label', 'tokens', 'extra_css', 'footer_links', 'blog', 'author']

export const T_KEYS = [
    // shared (§S2.6)
    'Skip to content',
    'Main navigation',
    'Language',
    'Legal',
    // blog (§S4.3)
    'Recent posts',
    'All posts',
    'Published',
    'Updated',
    'By',
    // §S11.6 (Plain renders no heading over the tag cloud, so no `Tags`)
    'Latest post',
    'Series',
    'Part',
    'About the author',
    'Read more',
    'posts',
]

export const SHELL_CLASSES = [
    'skip-link',
    'site-header',
    'site-header__inner',
    'site-header__brand',
    'site-header__nav',
    'lang-switch',
    'lang-switch__list',
    'lang-switch__item',
    'lang-switch__link',
    'site-main',
    'page__header',
    'page__title',
    'page__lead',
    'page__body',
    'site-footer',
    'site-footer__inner',
    'site-footer__legal',
    'site-footer__copy',
]

export const BLOG_CLASSES = [
    'post',
    'post__header',
    'post__title',
    'post__meta',
    'post__date',
    'post__updated',
    'post__author',
    'post__lead',
    'post__media',
    'post__image',
    'post__body',
    'post__footer',
    'post__tags',
    'post__pagination',
    'post-list',
    'post-list__title',
    'post-list__items',
    'post-list__item',
    'post-list__more',
    'post-card',
    'post-card__media',
    'post-card__image',
    'post-card__title',
    'post-card__link',
    'post-card__date',
    'post-card__excerpt',
    'post-archive__year',
    'post-archive__list',
    'post-archive__item',
    'tag-page',
]

// §S12: the classes the four blog themes share, as far as Plain renders
// their element.
export const SHARED_CLASSES = [
    'button',
    'post-card--featured',
    'post-card__body',
    'post-card__meta',
    'post__series',
    'post-author',
    'post-author__mark',
    'post-author__name',
    'post-facts',
    'post-facts__item',
    'post-facts__label',
    'post-facts__value',
    'post-series',
    'post-series__title',
    'post-series__list',
    'post-series__item',
    'post-series__item--current',
    'home-series',
    'home-highlight',
    'home-about',
    'home-about__mark',
    'home-about__links',
    'post-archive__count',
]

// Classes of §S12 whose element Plain does not render: its home opens with
// the page header of §S4.1, not a hero (so no hero and no primary button),
// and it shows no location, place, exposure, cover or pass.
export const NOT_RENDERED = [
    'home-hero',
    'home-hero__inner',
    'home-hero__title',
    'home-hero__lead',
    'home-hero__actions',
    'home-hero__aside',
    'button--primary',
    'post-card__location',
    'post-card__facts',
    'post__location',
    'home-pass',
    'home-pass__facts',
    'home-statement',
    'home-hero__image',
    'post__image-note',
    'post-card__cover',
]

// Withdrawn by the revision of 2026-11-23 (§S12).
export const WITHDRAWN_CLASSES = ['callout', 'duo', 'bw', 'post-nav', 'post-card__reading-time', 'post__reading-time', 'post-thumb__image', 'post-facts__note', 'post-route', 'home-pass__route']

export const PUBLIC_CLASSES = [...SHELL_CLASSES, ...BLOG_CLASSES, ...SHARED_CLASSES]

// The plugin data a view must never read (it reaches a page through a seam
// the site fills).
export const PLUGIN_DATA = ['tagLinks', 'tagCloud', 'taggedPages', 'pagePagination', 'images', 'socialMediaLinks', 'feeds', 'nav']

// §S4.5 with the peer floors decided for 1.0.0 (§S8, last paragraph).
export const PLUGIN_CLASSES = {
    '@nera-static/plugin-tags': {
        range: '^3.4.1',
        classes: [
            'tag-cloud',
            'tag-cloud__item',
            'tag-links',
            'tag-links__item',
            'tag-overview',
            'tag-overview__header',
            'tag-overview__title',
            'tag-overview__image',
            'tag-overview__content',
            'tag-overview__item',
            'tag-overview__item-title',
            'tag-overview__item-date',
            'tag-overview__item-description',
            'tag-overview__item-link',
        ],
    },
    '@nera-static/plugin-page-pagination': {
        range: '^2.4.0',
        classes: [
            'page-pagination',
            'page-pagination__link',
            'page-pagination__link--previous',
            'page-pagination__link--next',
        ],
    },
    '@nera-static/plugin-code-blocks': {
        range: '^2.0.0',
        classes: ['nera-code', 'nera-code-scope'],
    },
    '@nera-static/plugin-images': {
        range: '^1.1.1',
        classes: ['nera-image', 'nera-image__caption'],
    },
    '@nera-static/plugin-navigation': {
        range: '^3.1.0',
        classes: ['nav', 'nav--list', 'nav__item', 'nav__link', 'nav__link--active', 'nav__link--active-path'],
    },
    '@nera-static/plugin-social-media-links': {
        range: '^3.0.0',
        classes: [
            'social-media-links',
            'social-media-links__list',
            'social-media-links__item',
            'social-media-links__link',
            'social-media-links__icon',
            'social-media-links__label',
        ],
    },
    '@nera-static/plugin-search': {
        range: '^3.0.0',
        // search__title is not styled: the fixture's search page brings its
        // own page header and sets show_title: false. search__item, __link,
        // __description, __highlight and __empty are created by search.js.
        classes: [
            'search',
            'search__input',
            'search__results',
            'search__item',
            'search__link',
            'search__description',
            'search__highlight',
            'search__empty',
        ],
    },
}

// Plugins whose classes the theme styles without declaring them as peers.
// plugin-link-attributes: the rule only keeps the new-tab arrow out of a
// link's name, and an optional peer ^3.2.0 would make npm refuse the theme
// (ERESOLVE) in a site that still has an older version.
export const NON_PEER_PLUGIN_CLASSES = {
    '@nera-static/plugin-link-attributes': {
        range: '^3.2.0',
        classes: ['nera-new-tab-hint'],
    },
}

// The peers, in the order of PLUGIN_CLASSES.
export const PLUGINS = Object.keys(PLUGIN_CLASSES)

// Classes plugin-navigation builds at render time, matched by the source
// that builds them.
export const COMPUTED = {
    nav: /navBlock = \(app\.nav && app\.nav\.navClass\) \|\| 'nav'/,
    'nav--list': /`\$\{navBlock\}--list`/,
    'nav__item': /`\$\{navBlock\}__item`/,
    'nav__link': /`\$\{navBlock\}__link`/,
    'nav__link--active': /'nav__link--active'/,
    'nav__link--active-path': /'nav__link--active-path'/,
}

// plugin-code-blocks' custom properties, mapped onto the theme's tokens (§S4.4).
export const CODE_MAPPING = {
    '--nera-code-bg': 'var(--theme-color-bg',
    '--nera-code-ink': 'var(--theme-color-text',
    '--nera-code-muted': 'var(--theme-color-muted',
    '--nera-code-accent': 'var(--theme-color-accent',
    '--nera-code-line': 'var(--theme-color-border',
    '--nera-code-font': 'var(--theme-font-mono',
    '--nera-code-radius': 'var(--theme-size-radius',
}

// The other theme's values, for "Distinct" (§S3.4, §S3.1).
export const BUSINESS_FONT_BODY =
    'system-ui, -apple-system, \'Segoe UI\', Roboto, \'Helvetica Neue\', Arial, sans-serif'
export const BUSINESS_PAGE_TYPES = ['default', 'home', 'contact', 'list', 'gallery']

// The options of contractSuite (@nera-static/test-utils/theme).
export const CONTRACT = {
    views: VIEWS,
    seams: SEAMS,
    // tag-overview renders a plugin-free default list of the tag's posts
    filledSeams: ['partials/tag-overview.pug'],
    withdrawnSeams: WITHDRAWN_SEAMS,
    pageTypes: PAGE_TYPES.map((type) => `pages/${type}.pug`),
    blocks: BLOCKS,
    helpers: HELPERS,
    globals: ['neraTheme'],
    keys: THEME_KEYS,
    tokens: TOKENS,
    values: {
        'label': 'Blog',
        'extra_css': [],
        'footer_links': [],
        // home_posts counts the posts after the newest, which opens the
        // home: 9, so the home lists ten posts, as 1.x did
        'blog': { post_layouts: ['pages/post.pug'], home_posts: 9, featured_series: '', highlight_tag: '' },
        'author': { name: '', bio: '', href: '' },
        'tokens.color': TOKEN_DEFAULTS.color,
        'tokens.size': TOKEN_DEFAULTS.size,
        // system stacks only, no webfont
        'tokens.font.body': /^ui-sans-serif, .*sans-serif$/,
        'tokens.font.mono': /^ui-monospace, .*monospace$/,
    },
    tKeys: T_KEYS,
    classes: PUBLIC_CLASSES,
    absentClasses: [...NOT_RENDERED, ...WITHDRAWN_CLASSES],
    pluginData: PLUGIN_DATA,
    contentOutputOnly: true,
}
