export const content = {
  meta: {
    title: 'Zakir Hossen — solo founder building software in the open',
    description:
      'Zakir Hossen (devzakir) is a Bangladeshi solo founder. He builds JuggleHire and Schedule & Chill under Lomeyo, LLC, in the open, with real numbers.',
    url: 'https://zakirhossen.com',
    ogImage: '/og-v1.png',
    // The homepage's <lastmod> in the sitemap. Bump it when the homepage copy
    // changes. New posts bump it on their own (the newest post date wins).
    updated: '2026-12-22',
  },

  // Machine-readable identity. Feeds the Person JSON-LD — the thing Google's
  // entity graph and AI search engines actually read. Keep sameAs exhaustive:
  // every profile listed here is one more link in the "this is the same human"
  // chain. Order matters little; completeness does.
  identity: {
    name: 'Zakir Hossen',
    // Both handles are declared: the English/founder lane is `devzakir`, the
    // Bangla/life lane is `devzakirbhai`. Listing both tells search engines
    // they are one person, not two.
    handle: ['devzakir', 'devzakirbhai'],
    jobTitle: 'Founder & Software Engineer',
    // Many people share the name. This one sentence says which Zakir Hossen
    // this is. It feeds Person.disambiguatingDescription. The visible "Quick
    // facts" block on the homepage shows the same facts from the same fields.
    disambiguation:
      'Bangladeshi software founder known online as devzakir. Founder of Lomeyo, LLC, the company behind JuggleHire and Schedule & Chill.',
    birthPlace: 'Tarakanda, Mymensingh, Bangladesh',
    country: 'Bangladesh',
    knowsAbout: [
      'Bootstrapped SaaS',
      'Solo founder',
      'Recruitment software',
      'Applicant tracking systems',
      'Laravel',
      'Building in public',
      'Product-led growth',
      'Software engineering',
      'Model Context Protocol (MCP)',
      'Claude Code',
      'AI coding agents',
    ],
    sameAs: [
      'https://www.linkedin.com/in/devzakir',
      'https://x.com/devzakir',
      'https://github.com/devzakir',
      'https://youtube.com/@devzakir',
      'https://youtube.com/@devzakirbhai',
      'https://facebook.com/devzakirbhai',
      'https://instagram.com/devzakirbhai',
      'https://tiktok.com/@devzakirbhai',
      // Checked 2026-11-19: each page shows "Zakir Hossen" with the devzakir
      // handle and links one of his products or this site. Product Hunt and
      // G2 were left out because their pages could not be opened to check.
      'https://www.indiehackers.com/devzakir',
      'https://peerlist.io/devzakir',
      'https://bio.link/devzakir',
    ],
  },

  // Trailing slashes are deliberate: Astro builds directory-style output and
  // Cloudflare Pages 308-redirects "/now" → "/now/". Linking to the slashed
  // form keeps every internal link a single hop and matches the sitemap.
  // /about has no trailing slash on purpose: it is the Person's `url` in every
  // Lomeyo site's JSON-LD and the target of every blog byline, so it must
  // answer 200 at exactly that address. astro.config.mjs builds it as
  // about.html, which Cloudflare Pages serves at /about.
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Writing', href: '/writing/' },
    { label: 'Reviews', href: '/reviews/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Now', href: '/now/' },
  ],
  hero: {
    name: 'Zakir Hossen',
    headlineEn: 'Bangladeshi solo founder building software products in the open.',
    // The visible half of Person.alternateName. Searching "devzakir" should land
    // here, so the handle has to be on the page as text, not only in hrefs and
    // JSON-LD. Every profile named here is in identity.sameAs.
    handleEn: 'I go by devzakir on LinkedIn, X, GitHub and YouTube.',
    accentBn: 'গ্রাম থেকে, শূন্য থেকে — ধীরে, সৎভাবে, ধৈর্য ধরে।',
  },
  fights: [
    { en: 'Married young. Never let go of the dream.', bn: 'অল্প বয়সে বিয়ে করেছি — তবু স্বপ্ন ছাড়িনি।' },
    { en: 'Learning every day. For life.', bn: 'প্রতিদিন শিখি, সারাজীবন শিখব।' },
    { en: 'Character is built slowly, never rushed.', bn: 'চরিত্র গড়ে ধীরে, তাড়াহুড়ো করে নয়।' },
    { en: 'From zero to wealth — no degree, no funding.', bn: 'শূন্য থেকে সম্পদ — কোনো ডিগ্রি নেই, কোনো ফান্ডিং নেই।' },
    { en: 'Everything in the open — real numbers, real failures.', bn: 'সবকিছু খোলাখুলি — আসল সংখ্যা, আসল ব্যর্থতা।' },
  ],
  building: {
    primary: [
      {
        name: 'JuggleHire',
        descEn: 'Simple recruitment software for small teams and startups. My main product — grown in the open, real numbers shared.',
        href: 'https://jugglehire.com',
      },
      {
        name: 'Schedule & Chill',
        descEn: 'A free social media scheduler your AI tools can post through, by MCP server or REST API.',
        href: 'https://schedulenchill.com',
      },
    ],
    parent: {
      name: 'Lomeyo, LLC',
      descEn: 'The company behind them all. 100% bootstrapped — no funding, no shortcuts.',
      href: 'https://lomeyo.com',
    },
    also: [
      { name: 'AgencyCalm', href: 'https://agencycalm.com' },
      { name: 'RemoteCalm', href: 'https://remotecalm.com' },
      { name: 'LomeyoLabs', href: 'https://lomeyolabs.com' },
      { name: 'Sohoj Biye', href: 'https://sohojbiyebd.com' },
    ],
  },
  story: {
    en: "From Tarakanda, a village in Mymensingh, Bangladesh. SSC pass, dropped out of a diploma — then 10+ years teaching myself to build software. Married at 22, two sons, a paralyzed father to care for. In 2024 I was 450,000 BDT in debt. I climbed out. Today I'm the solo founder of Lomeyo, LLC — building software products in the open, working toward a million by the end of 2027.",
    accentBn: 'ধীরে, সৎভাবে, ধৈর্য ধরে — এটাই আমার পথ।',
  },
  // Homepage block that tells this Zakir Hossen apart from the others with the
  // same name. Rows are built in QuickFacts.astro from identity and projects,
  // so no fact is typed twice.
  quickFacts: {
    heading: 'Quick facts',
    introEn: 'Many people are named Zakir Hossen. This site belongs to Zakir Hossen (devzakir).',
    handlesEn: 'devzakir (English), devzakirbhai (Bangla)',
  },
  follow: {
    founder: {
      label: 'Building in public — English',
      channels: [
        { label: 'LinkedIn', note: 'Founder journey, build updates, real numbers.', href: 'https://www.linkedin.com/in/devzakir' },
        { label: 'X', note: 'Daily build updates and screenshots.', href: 'https://x.com/devzakir' },
        { label: 'YouTube', note: 'English videos — building software, solo.', href: 'https://youtube.com/@devzakir' },
      ],
    },
    bhai: {
      label: 'বাংলায় — জীবন ও কাজ',
      channels: [
        { label: 'YouTube', note: 'বাংলা ভিডিও — শৃঙ্খলা, দ্বীন, উদ্যোক্তা জীবন।', href: 'https://youtube.com/@devzakirbhai' },
        { label: 'Facebook', note: 'প্রতিদিনের জীবন ও কাজের গল্প।', href: 'https://facebook.com/devzakirbhai' },
        { label: 'Instagram', note: 'ছোট ভিডিও, রিলস।', href: 'https://instagram.com/devzakirbhai' },
        { label: 'TikTok', note: 'ছোট ক্লিপ — খোলাখুলি বিল্ডিং।', href: 'https://tiktok.com/@devzakirbhai' },
      ],
    },
  },
  // ---- /projects ----------------------------------------------------------
  // Each entry becomes a SoftwareApplication node in the page's JSON-LD, so
  // `category` and `status` are not decoration — they end up in the markup.
  projects: {
    meta: {
      title: 'Projects by Zakir Hossen: JuggleHire, Schedule & Chill',
      description:
        'Software I build and run alone under Lomeyo, LLC: JuggleHire, Schedule & Chill, LomeyoLabs, AgencyCalm and RemoteCalm, plus Sohoj Biye.',
    },
    // The page's <lastmod> in the sitemap. Bump it when this section changes.
    updated: '2026-12-22',
    heading: 'Projects',
    // Every fact below comes from the product's own facts file in the shared
    // context repo (jugglehire.md, snchill.md, lomeyo.md,
    // agencycalm/marketing/facts.md, remotecalm/README.md) or from the live
    // product site. Order follows the live-products list in
    // lomeyo/seo-network.md; the footer lists the Lomeyo ones in this order. No prices here: they change, and they belong on
    // the product sites.
    intro:
      'Everything here is built, shipped and supported by me. No team, no funding, no outside investors. Each one is live in production, and I write about what works and what does not as I go.',
    items: [
      {
        name: 'JuggleHire',
        href: 'https://jugglehire.com',
        category: 'Recruitment software',
        status: 'Live — main product',
        descEn:
          'Recruitment software for small hiring teams. Post jobs, run a branded career page, move candidates through a pipeline, schedule interviews and send offer letters for e-signature. This is where most of my working hours go, and the product I share the most numbers about.',
        role: 'Founder. Development started in July 2023; I have run it alone since November 2025.',
        stack: 'Laravel 13, PHP 8.4, Inertia and React 19, Mantine UI, Tailwind CSS. Hosted on Laravel Cloud.',
        facts: [
          'First public launch on Product Hunt in February 2024, with two more launches in 2026.',
          'A public jobs board at jugglehire.com/jobs, shipped September 2026.',
          'A small internal MCP server, built with Laravel MCP, that AI agents use to look up customers (read-only).',
        ],
      },
      {
        name: 'Schedule & Chill',
        href: 'https://schedulenchill.com',
        category: 'Social media scheduling',
        status: 'Live — free',
        descEn:
          'A free social media scheduler your AI tools can post through. Write a post, add media, then schedule it or publish it now, from the dashboard or from Claude, Cursor or any other MCP client. LinkedIn, YouTube, TikTok, Bluesky and Mastodon are live.',
        role: 'Founder. I built it and run it alone.',
        stack: 'Laravel 13, PHP 8.4, Inertia and React 19, Mantine UI, Tailwind CSS v4.',
        facts: [
          'An MCP server with 22 tools, 4 resources and 2 prompts, reachable with an API token or over OAuth 2.1.',
          'Listed on the official MCP Registry since September 2026.',
          'A full REST API with the same capabilities as the dashboard, and a media library for images, PDFs and video.',
        ],
        // My own review on this site, linked under the card.
        review: { label: 'My review of Schedule & Chill, as the person who built it', href: '/reviews/schedule-and-chill-review/' },
      },
      {
        name: 'LomeyoLabs',
        href: 'https://lomeyolabs.com',
        category: 'Templates & self-hosted software',
        status: 'Live — maintenance mode',
        descEn:
          'Web templates, tools and self-hosted software sold as one-time purchases. It used to be called Templatecookie. The oldest thing I run, and the business that funded everything after it.',
        role: 'Founder.',
        stack: '',
        facts: ['40+ products and 1,300+ sales on Envato\'s CodeCanyon marketplace.'],
      },
      {
        name: 'AgencyCalm',
        href: 'https://agencycalm.com',
        category: 'Invoicing & client portal for agencies',
        status: 'Live — free plan',
        descEn:
          'Helps owners of small web, design and marketing agencies get paid without chasing clients. It writes a polite reminder for every late invoice, and the owner reads it and taps Send. Proposals, projects, time and invoices live in one place, and each client sees it all in one private portal.',
        role: 'Founder. I built it and run it alone. The full release went live in December 2026.',
        stack: 'Laravel, Inertia and React with TypeScript, Tailwind CSS. Hosted on Hetzner.',
        facts: [
          'The AI writes only the kind words in a reminder. The amount, invoice number, due date and days late come from the invoice itself.',
          'No reminder reaches a client until the owner taps Send, or turns on Autopilot for that client.',
        ],
      },
      {
        name: 'RemoteCalm',
        href: 'https://remotecalm.com',
        category: 'Time tracking software',
        status: 'Early access',
        // Shown next to the name in the footer.
        footerNote: 'early access',
        descEn:
          'Time tracking for staffing and outsourcing firms that bill clients by the hour. Workers track time in a Mac and Windows app. Autopilot checks the hours, pays the workers and sends each client an invoice with proof.',
        role: 'Founder. I built it and run it alone. The web app opened for early access on 13 December 2026.',
        stack: 'TypeScript on Cloudflare Workers, with Durable Objects and D1. The desktop app is Tauri 2 with a Rust core.',
        facts: [
          'Early access: the web app is live on a free plan. The Mac and Windows app is not released yet, and payouts and paid plans are off for now.',
        ],
      },
      {
        // Not a Lomeyo, LLC product: `independent` keeps the parentOrganization
        // edge to lomeyo.com out of the JSON-LD for this entry.
        name: 'Sohoj Biye',
        href: 'https://sohojbiyebd.com',
        category: 'Bangla biodata maker & matrimony listing',
        status: 'Live — free',
        independent: true,
        descEn:
          'A free Bangla marriage-biodata maker and matrimony listing for families in Bangladesh. Fill in a form, see a live A4 preview, and download it as a PDF or an image. No sign-up and no fees. Every biodata is read before it is listed, and families get in touch only through the guardian.',
        role: 'Founder. I built it and run it alone. Live since November 2026.',
        stack: 'React Router 8, React 19 and TypeScript on Cloudflare Workers, with Cloudflare D1.',
        facts: [
          'The PDF is made on the phone. Photos are never uploaded to the server.',
          'Every page is in Bangla.',
        ],
      },
    ],
    parent: {
      name: 'Lomeyo, LLC',
      href: 'https://lomeyo.com',
      descEn:
        'The US company (a Delaware LLC) behind JuggleHire, Schedule & Chill, LomeyoLabs, AgencyCalm and RemoteCalm, run from Bangladesh. 100% bootstrapped: no funding, no co-founder, no shortcuts.',
    },
    howIBuild:
      'JuggleHire and Schedule & Chill run on the same stack, Laravel with Inertia and React, and both have MCP servers. I build every product with AI coding agents every day. What I learn doing that ends up in the writing:',
  },

  // ---- /now ---------------------------------------------------------------
  // A "now page" (nownownow.com convention): what I am focused on at this point
  // in time, not a resume. Update `updated` whenever the items change — a stale
  // now page is worse than none.
  now: {
    meta: {
      title: 'What Zakir Hossen Is Working On Now',
      description:
        'A current snapshot of what I am focused on as a solo founder — the products I am building, what I am learning, and what I am deliberately ignoring.',
    },
    heading: 'What I am doing now',
    updated: '2026-11-19',
    intro:
      'This is a now page — a snapshot of what actually has my attention today, not a list of everything I have ever done. I update it when the focus genuinely changes.',
    sections: [
      {
        title: 'Building',
        items: [
          'Growing JuggleHire, my recruitment software for small teams. Talking to customers every week and shipping what they ask for, not what I find interesting.',
          'Running Schedule & Chill as a free product: a social media scheduler your AI tools can post through. Its MCP server has been on the official MCP Registry since September 2026.',
        ],
      },
      {
        title: 'Writing',
        items: [
          'Writing up what I learn shipping MCP servers and working with AI coding agents every day: what broke, what I changed, and what the docs leave out.',
          // An item can be a list of parts, so a sentence can carry a link.
          // /now/ is one of the few pages Google has indexed, so a link from
          // here is how a post gets found.
          [
            'Recent: ',
            { label: 'Claude Code vs Codex', href: '/writing/claude-code-vs-codex/' },
            ', after six months of using both every day, and ',
            { label: 'Claude Code review', href: '/writing/claude-code-review/' },
            ', how I check the code an AI agent writes before it ships.',
          ],
          [
            'Reviews of tools I use in real work, with my own usage numbers. The first is my ',
            { label: 'Wispr Flow review', href: '/writing/wispr-flow-review/' },
            ': 147,000 words dictated since January 2025, most of them into Claude Code.',
          ],
        ],
      },
      {
        title: 'Distribution',
        items: [
          'SEO and content as the primary channel, on every one of my sites, every week. Ranking in Google and in AI search engines like ChatGPT, Perplexity and Claude.',
          'Building in public on LinkedIn and X in English, and on YouTube and Facebook in Bangla.',
          'One channel at a time. Time is the constraint, so focus beats breadth.',
        ],
      },
      {
        title: 'Life',
        items: [
          'Family first — my wife, my two sons, and caring for my father.',
          'Learning every day and staying consistent with training and routine. Slow, honest, patient.',
        ],
      },
    ],
    accentBn: 'ধীরে, সৎভাবে, ধৈর্য ধরে — এটাই আমার পথ।',
  },

  // ---- /about -------------------------------------------------------------
  // The author page. Every blog byline on every Lomeyo site links here, and it
  // is the `url` of the Person node in the JSON-LD (spec: context
  // lomeyo/seo-network.md, 2026-12-18). Products come from `projects`, the
  // story from `story`, so no fact is typed twice.
  about: {
    meta: {
      title: 'About Zakir Hossen, Founder of Lomeyo, LLC',
      description:
        'Zakir Hossen (devzakir) is a Bangladeshi software founder. He runs Lomeyo, LLC and builds JuggleHire, Schedule & Chill, AgencyCalm and RemoteCalm.',
    },
    // The page's <lastmod> in the sitemap. Bump it when this section changes.
    updated: '2026-12-18',
    heading: 'About Zakir Hossen',
    lead:
      "I'm Zakir Hossen, a software founder from Bangladesh. Online I go by devzakir. I started Lomeyo, LLC, and I build and run its products myself, with AI coding agents at my side every day.",
    buildHeading: 'What I build',
    buildIntro:
      'Every product here is live, and I build and support each one myself. No team, no investors.',
    storyHeading: 'My story',
    writeHeading: 'What I write',
    write:
      'I write about building software alone: MCP servers, AI coding agents, and what broke on the way. I also review software I use in real work, including my own. The numbers are real, and so are the failures.',
    findHeading: 'Where to find me',
    // Each href is also in identity.sameAs.
    channels: [
      { label: 'LinkedIn', note: 'Founder journey and build updates, in English', href: 'https://www.linkedin.com/in/devzakir' },
      { label: 'X', note: 'Daily build notes, in English', href: 'https://x.com/devzakir' },
      { label: 'GitHub', note: 'Code', href: 'https://github.com/devzakir' },
      { label: 'YouTube', note: 'Building software solo, in English', href: 'https://youtube.com/@devzakir' },
      { label: 'YouTube', note: 'বাংলায় — জীবন ও কাজ', href: 'https://youtube.com/@devzakirbhai' },
      { label: 'Facebook', note: 'বাংলায় — প্রতিদিনের গল্প', href: 'https://facebook.com/devzakirbhai' },
    ],
  },

  // ---- /reviews ------------------------------------------------------------
  // Rules: context lomeyo/seo-network.md, "Reviews on zakirhossen.com"
  // (Zakir 2026-12-18: "my own products + other popular and growing products,
  // sometimes AppSumo products"). The per-review schema rules live in
  // src/content.config.ts.
  reviews: {
    meta: {
      title: 'Software Reviews by Zakir Hossen',
      description:
        'Honest reviews of software I use to run my business: products I built, tools I pay for, some AppSumo deals. My own numbers, the good and the bad.',
    },
    // The page's <lastmod> in the sitemap. Bump it when this section changes.
    // A new review bumps it on its own (the newest review date wins).
    updated: '2026-12-18',
    heading: 'Reviews',
    intro:
      'Reviews of software I use to run my business: products I built, popular and growing tools I pay for, and sometimes an AppSumo deal I bought. Each review uses my own numbers, says what did not work, and says who should skip the tool.',
    policyHeading: 'How I review',
    policy: [
      'I only review software I have used in real work, with my own numbers.',
      'If I built the product, the first line says “I built this”, and there is no star rating. I cannot rate my own work fairly.',
      'Nobody pays me for a review.',
      'There are no affiliate links on this site today. If a link ever earns me money, the page says so next to the link.',
    ],
    emptyHeading: 'No reviews published yet',
    empty:
      'The first reviews are being written now, from my own usage data. Until they are out, my writing covers the tools I use and the products I build.',
    ownLabel: 'I built this',
    toolLabel: 'Tool I use',
  },

  // Every page's footer lists every live product (context
  // lomeyo/seo-network.md, "Footers"). The list is built in Footer.astro from
  // `projects`: each Lomeyo product, then the company itself.
  footer: {
    email: 'zakir@lomeyo.com',
    productsLabel: 'Products',
    companyLabel: 'Lomeyo',
  },
} as const;

export type Content = typeof content;
