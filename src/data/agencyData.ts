export type ServiceIconKey =
  | 'search'
  | 'share'
  | 'fileText'
  | 'mail'
  | 'megaphone'
  | 'compass';

export interface ServiceItem {
  id: string;
  number: string;
  kicker: string;
  title: string;
  shortDescription: string;
  keyFeatures: string[];
  fullOverview: string;
  deliverables: string[];
  idealFor: string;
  cadence: string;
  icon: ServiceIconKey;
}

export interface CaseStudyPersona {
  label: string;
  profile: string;
  goals: string;
  painPoints: string;
  buyingTriggers: string;
}

export interface ContentCalendarRow {
  day: string;
  format: string;
  topic: string;
  objective: string;
}

export interface CaseStudySection {
  id: string;
  title: string;
  type: 'text' | 'persona' | 'list' | 'calendar';
  text?: string;
  persona?: CaseStudyPersona;
  items?: string[];
  calendar?: ContentCalendarRow[];
}

export interface CaseStudyItem {
  id: string;
  label: string;
  brandName: string;
  industry: string;
  title: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
  channels: string[];
  blueprintTags: string[];
  sections: CaseStudySection[];
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  monthlyInr: number;
  quarterlyMonthlyInr: number;
  featured: boolean;
  features: string[];
  ctaLabel: string;
}

export const HERO_PILLARS = [
  {
    id: 'attract',
    step: '01',
    label: 'Attract',
    headline: 'High-Intent Visibility Across Search & Paid Channels',
    summary:
      'Combine technical SEO foundations with structured Google and Meta campaigns to capture demand where buyers actively search and compare.',
    channels: ['Technical SEO', 'Google Search Ads', 'Meta Prospecting'],
  },
  {
    id: 'engage',
    step: '02',
    label: 'Engage',
    headline: 'Cohesive Storytelling Built for Modern Feeds',
    summary:
      'Align brand voice, editorial content, and platform-native social series so prospective customers understand your value before clicking.',
    channels: ['Editorial Content', 'Social Media Systems', 'Brand Positioning'],
  },
  {
    id: 'convert',
    step: '03',
    label: 'Convert',
    headline: 'Lifecycle Nurturing & Measurable Funnel Optimization',
    summary:
      'Turn initial interest into qualified inquiries and repeat revenue through automated email journeys, landing page testing, and attribution.',
    channels: ['Email Automation', 'Retargeting Funnels', 'Conversion Tracking'],
  },
] as const;

export const ABOUT_MISSION = {
  title: 'Our Mission',
  headline: 'Help businesses build a strong digital presence.',
  description:
    'We partner with growing organizations to turn fragmented marketing efforts into clear, resilient digital ecosystems—strengthening search discoverability, brand messaging, and customer trust across every touchpoint.',
} as const;

export const ABOUT_VISION = {
  title: 'Our Vision',
  headline: 'Make digital growth accessible to businesses.',
  description:
    'Thoughtful strategy and high-craft creative execution should not be reserved for massive enterprises. We aim to make disciplined, transparent digital marketing practical and attainable for ambitious teams at every stage.',
} as const;

export const ABOUT_APPROACH = [
  {
    step: '01',
    title: 'Research',
    summary:
      'We audit your current funnel, search demand, and competitor positioning so decisions rest on real audience behavior rather than guesswork.',
  },
  {
    step: '02',
    title: 'Strategy',
    summary:
      'We prioritize the right channels, define clear messaging angles, and map realistic milestones aligned to your commercial objectives.',
  },
  {
    step: '03',
    title: 'Creativity',
    summary:
      'We craft sharp copy, editorial content, and distinctive campaign visuals built to earn attention across search and social feeds.',
  },
  {
    step: '04',
    title: 'Performance',
    summary:
      'We monitor conversion signals, test creative variations systematically, and refine budgets toward sustainable, measurable outcomes.',
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    id: 'strategic-thinking',
    title: 'Strategic Thinking',
    description:
      'Every campaign starts with positioning clarity and commercial intent, ensuring channels reinforce each other instead of operating in silos.',
  },
  {
    id: 'creative-campaigns',
    title: 'Creative Campaigns',
    description:
      'We pair clean visual art direction with persuasive messaging so your brand communicates value clearly and stands apart from generic templates.',
  },
  {
    id: 'data-driven-decisions',
    title: 'Data-Driven Decisions',
    description:
      'From keyword architecture to paid creative testing, we use concrete conversion and engagement signals to guide what scales next.',
  },
  {
    id: 'transparent-communication',
    title: 'Transparent Communication',
    description:
      'Expect plain-language reporting, realistic timelines, and open collaboration—with zero vanity metrics or hidden guesswork.',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'seo',
    number: '01',
    kicker: 'Organic Visibility',
    title: 'SEO & Search Engine Optimization',
    shortDescription:
      'Technical site architecture, search-intent keyword mapping, and on-page optimization engineered to grow qualified organic traffic.',
    keyFeatures: [
      'Technical crawl & Core Web Vitals audits',
      'High-intent keyword & topic cluster mapping',
      'On-page metadata & structured schema setup',
    ],
    fullOverview:
      'We structure your website around how buyers actually research solutions. From resolving crawl bottlenecks and Core Web Vitals to building topic clusters and authority pages, our SEO program focuses on commercial and high-intent organic discovery.',
    deliverables: [
      'Full technical site audit and crawl-health remediation roadmap',
      'Commercial & informational keyword mapping by funnel stage',
      'On-page metadata, schema markup, and internal linking architecture',
      'Monthly search console & ranking movement reporting',
    ],
    idealFor: 'Businesses seeking compounding inbound leads without relying solely on ad spend.',
    cadence: '90-day foundational sprint followed by ongoing monthly optimization',
    icon: 'search',
  },
  {
    id: 'social-media',
    number: '02',
    kicker: 'Audience & Community',
    title: 'Social Media Marketing',
    shortDescription:
      'Platform-native content calendars, short-form creative direction, and active community management that build lasting brand affinity.',
    keyFeatures: [
      'Monthly multi-platform content calendars',
      'Short-form reels & carousel creative direction',
      'Community engagement & audience diagnostics',
    ],
    fullOverview:
      'Effective social channels do more than fill a grid. We craft recurring content pillars, editorial visual templates, and conversational community workflows tailored to Instagram, LinkedIn, and YouTube Shorts.',
    deliverables: [
      'Channel-specific content strategy and monthly editorial calendar',
      'Carousel, reel scripting, and visual art-direction guidelines',
      'Active community engagement and creator collaboration briefs',
      'Audience retention and engagement-rate diagnostics',
    ],
    idealFor: 'Consumer and B2B brands building organic awareness and cultural relevance.',
    cadence: 'Monthly editorial cycles with weekly publishing schedules',
    icon: 'share',
  },
  {
    id: 'content-marketing',
    number: '03',
    kicker: 'Editorial Authority',
    title: 'Content Marketing',
    shortDescription:
      'Research-backed articles, buyer guides, and conversion landing copy crafted to educate prospects and shorten decision cycles.',
    keyFeatures: [
      'SEO-aligned long-form editorial articles',
      'High-converting landing page copywriting',
      'Multi-channel content repurposing workflows',
    ],
    fullOverview:
      'Every touchpoint in your funnel relies on clear writing. We produce authoritative long-form guides, product comparison pages, and conversion copy rooted in real customer questions and subject-matter depth.',
    deliverables: [
      'Editorial style guide and brand messaging framework',
      'SEO-aligned long-form blog posts and cornerstone guides',
      'High-converting landing page and lead-magnet copywriting',
      'Content repurposing workflows across email and social',
    ],
    idealFor: 'Teams needing credible educational assets that convert readers into inquiries.',
    cadence: 'Bi-weekly production sprints with editorial review checkpoints',
    icon: 'fileText',
  },
  {
    id: 'email-marketing',
    number: '04',
    kicker: 'Owned Retention',
    title: 'Email Marketing',
    shortDescription:
      'Segmented lifecycle flows, onboarding sequences, and retention campaigns designed to turn subscribers into repeat customers.',
    keyFeatures: [
      'Automated welcome, nurture & win-back flows',
      'Audience segmentation & list hygiene',
      'A/B tested subject lines & click attribution',
    ],
    fullOverview:
      'Your owned audience is one of your most resilient growth assets. We design clean, mobile-first email templates and automated behavioral journeys—from welcome series and cart recovery to product education.',
    deliverables: [
      'Audience segmentation strategy and list-hygiene setup',
      'Automated welcome, nurture, and win-back email flows',
      'A/B tested subject lines, layouts, and call-to-action hierarchy',
      'Deliverability monitoring and click-through attribution',
    ],
    idealFor: 'D2C brands, SaaS products, and service businesses improving repeat conversion.',
    cadence: 'Initial flow architecture in 3–4 weeks plus weekly campaign dispatches',
    icon: 'mail',
  },
  {
    id: 'paid-advertising',
    number: '05',
    kicker: 'Paid Acquisition',
    title: 'Google & Meta Advertising',
    shortDescription:
      'Disciplined paid search and social acquisition campaigns focused on creative testing, landing relevance, and return on ad spend.',
    keyFeatures: [
      'Full-funnel Google Search & Meta ad setup',
      'Structured ad hook & creative testing matrix',
      'Server-side tracking & CPA optimization',
    ],
    fullOverview:
      'Paid media works best when creative variation meets tight audience segmentation. We structure full-funnel campaigns across Google Search, Shopping, and Meta Ads with continuous creative testing and transparent budget pacing.',
    deliverables: [
      'Account structure overhaul across Google Ads and Meta Business Suite',
      'Server-side conversion tracking and UTM taxonomy setup',
      'Structured ad creative testing matrix (hooks, formats, offers)',
      'Weekly budget pacing and cost-per-acquisition analysis',
    ],
    idealFor: 'Growth-stage brands ready to scale customer acquisition predictably.',
    cadence: 'Continuous weekly optimization and bi-weekly creative refreshes',
    icon: 'megaphone',
  },
  {
    id: 'brand-strategy',
    number: '06',
    kicker: 'Brand Architecture',
    title: 'Branding & Marketing Strategy',
    shortDescription:
      'Sharp market positioning, verbal identity, and cohesive visual systems that differentiate your business in crowded categories.',
    keyFeatures: [
      'Category audit & audience persona mapping',
      'Positioning statement & tone-of-voice system',
      'Visual identity toolkit & GTM launch playbook',
    ],
    fullOverview:
      'Performance marketing stalls when a brand blends into the noise. We define your competitive whitespace, refine your value proposition, and establish a consistent visual and verbal system across every digital touchpoint.',
    deliverables: [
      'Competitive category audit and audience persona synthesis',
      'Positioning statement, tagline architecture, and tone of voice',
      'Visual identity toolkit (typography, color hierarchy, social kits)',
      'Go-to-market launch playbook for new products or rebrands',
    ],
    idealFor: 'Founders and growing companies preparing for market expansion or repositioning.',
    cadence: '4–6 week strategic discovery and identity sprint',
    icon: 'compass',
  },
];

export const PORTFOLIO_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'glowskin',
    label: 'DEMO PROJECT',
    brandName: 'GlowSkin',
    industry: 'Beauty and Skincare',
    title: 'GlowSkin — Skincare Brand Marketing Blueprint',
    summary:
      'An illustrative D2C skincare launch blueprint featuring target audience definition, a detailed buyer persona, Instagram Reels strategy, search keyword mapping, campaign creatives, and a sample weekly content calendar.',
    imagePath: '/src/assets/images/work_skincare_demo_1796925150805.jpg',
    imageAlt:
      'Minimalist frosted glass skincare serum bottles and cream jar on pale stone representing the GlowSkin demo project',
    channels: ['Instagram', 'Technical SEO', 'Meta Ads', 'Content Calendar'],
    blueprintTags: ['Buyer Persona', 'SEO Keywords', 'Campaign Creatives', 'Content Calendar'],
    sections: [
      {
        id: 'target-audience',
        title: 'Target Audience',
        type: 'text',
        text: 'Ingredient-conscious urban shoppers aged 22–38 seeking gentle, dermatologist-informed daily routines (hydrating serums, barrier-repair moisturizers, and non-greasy sun protection) without complicated 10-step regimens.',
      },
      {
        id: 'buyer-persona',
        title: 'Buyer Persona (Illustrative)',
        type: 'persona',
        persona: {
          label: 'Riya Sharma · 26 · Urban Skincare Minimalist',
          profile: 'Product designer in a metro city; shops online and researches active ingredients before buying.',
          goals: 'Build a reliable 3-step morning and evening skincare routine that supports skin barrier hydration.',
          painPoints: 'Overwhelmed by conflicting skincare trends and hesitant to try brands lacking clear ingredient percentages.',
          buyingTriggers: 'Transparent ingredient explainers, texture close-ups, and realistic 4-week routine breakdowns.',
        },
      },
      {
        id: 'instagram-strategy',
        title: 'Instagram Marketing Strategy',
        type: 'list',
        items: [
          'Content Pillars: 40% Ingredient Education Carousels, 35% Texture & Routine Reels, 25% Community Q&A Stories.',
          'Profile Funnel: Link-in-bio routed to a guided 60-second Skin Type Match quiz rather than a generic homepage.',
          'Engagement Loop: Weekly "Ask Our Formulator" story stickers saved into permanent product-layering Highlights.',
        ],
      },
      {
        id: 'seo-keywords',
        title: 'SEO Keyword Ideas',
        type: 'list',
        items: [
          'Informational: "how to layer hyaluronic acid and niacinamide", "ceramide moisturizer for sensitive skin"',
          'Commercial: "lightweight barrier repair cream", "fragrance free hydrating serum India"',
          'Comparison: "niacinamide vs vitamin c morning routine", "best gentle cleanser for combination skin"',
        ],
      },
      {
        id: 'campaign-creatives',
        title: 'Social Media Campaign Creatives',
        type: 'list',
        items: [
          'Creative 01 — "30 Seconds to Calm Skin": Macro drop-and-blend texture reel paired with a 3-step routine overlay.',
          'Creative 02 — "Myth vs. Formulation": Split-screen static carousel breaking down common barrier-care misconceptions.',
          'Creative 03 — "Shelf Audit": Minimalist unboxing + morning vanity setup shot in natural window daylight.',
        ],
      },
      {
        id: 'content-calendar',
        title: 'Sample Weekly Content Calendar',
        type: 'calendar',
        calendar: [
          {
            day: 'Mon',
            format: 'Carousel',
            topic: 'How Niacinamide & Ceramides Support Barrier Health',
            objective: 'Saves & Education',
          },
          {
            day: 'Tue',
            format: 'Reel (20s)',
            topic: 'Morning 3-Step Hydration Routine Under 60 Seconds',
            objective: 'Discovery Reach',
          },
          {
            day: 'Thu',
            format: 'Stories',
            topic: 'Interactive Skin-Type Poll + Product Layering Guide',
            objective: 'Community Replies',
          },
          {
            day: 'Fri',
            format: 'Static Post',
            topic: 'Inside the Bottle: Full Ingredient Glossary Breakdown',
            objective: 'Trust & Clarity',
          },
          {
            day: 'Sun',
            format: 'Reel (15s)',
            topic: 'Sunday Reset: Gentle Double-Cleanse & Overnight Cream',
            objective: 'Routine Recall',
          },
        ],
      },
    ],
  },
  {
    id: 'urban-aura',
    label: 'DEMO PROJECT',
    brandName: 'Urban Aura',
    industry: 'Fashion and Lifestyle',
    title: 'Urban Aura — Fashion & Lifestyle Strategy',
    summary:
      'A conceptual brand-building and social media blueprint for a modern apparel label, covering brand positioning, editorial Instagram content pillars, micro-influencer collaborations, and seasonal campaign concepts.',
    imagePath: '/src/assets/images/work_fashion_demo_1796925149589.jpg',
    imageAlt:
      'Tailored contemporary garments hanging on a matte rack in sunlit studio space representing the Urban Aura demo project',
    channels: ['Instagram & Reels', 'Brand Positioning', 'Influencer Marketing', 'Capsule Drops'],
    blueprintTags: ['Brand Positioning', 'Instagram Ideas', 'Influencer Plan', 'Campaign Concepts'],
    sections: [
      {
        id: 'brand-positioning',
        title: 'Brand Positioning',
        type: 'text',
        text: 'Effortless architectural tailoring designed for modern hybrid workdays—bridging crisp office silhouettes with breathable weekend comfort. Positioned around "Quiet Confidence, Built to Re-Wear" rather than disposable fast-fashion micro-trends.',
      },
      {
        id: 'social-strategy',
        title: 'Social Media Strategy',
        type: 'list',
        items: [
          'Visual Identity: Clean natural-light editorial photography paired with muted neutral tones and crisp serif/sans typography.',
          'Drop Cadence: Build pre-launch anticipation 10 days before every capsule release using Countdown stickers and Close Friends previews.',
          'Retention Loop: Encourage style-focused UGC ("How I Styled It") featured in curated seasonal lookbook highlights.',
        ],
      },
      {
        id: 'instagram-content',
        title: 'Instagram Content Ideas',
        type: 'list',
        items: [
          '"One Blazer, Three Occasions": Fast-cut outfit transition reel from studio desk to evening dinner.',
          '"Fabric First": Close-up macro carousel showcasing linen weave, stitching details, and garment care tips.',
          '"Studio Fittings": Behind-the-scenes look at pattern sketching, tailoring adjustments, and color palette selection.',
        ],
      },
      {
        id: 'influencer-plan',
        title: 'Influencer Marketing Plan',
        type: 'list',
        items: [
          'Tier 1 — Seeded Micro-Stylists (15k–60k followers): Gifting capsule pieces to minimalist wardrobe creators for honest styling reels.',
          'Tier 2 — Co-Created Lookbooks: Partnering with 3–4 niche lifestyle photographers for city-walk editorial series.',
          'Tracking Structure: Dedicated UTM links and unique creator collection landing pages to evaluate organic referral quality.',
        ],
      },
      {
        id: 'campaign-concepts',
        title: 'Campaign Concepts',
        type: 'list',
        items: [
          'Concept A — "The 7-Piece Workweek": Capsule wardrobe challenge showing a full week of outfits from seven core garments.',
          'Concept B — "City Light Editorial": Golden-hour street portraiture contrasting structured navy tailoring with concrete architecture.',
          'Concept C — "Early Access Atelier": Private waitlist campaign offering first lookbook access 48 hours before public release.',
        ],
      },
    ],
  },
  {
    id: 'learnsphere',
    label: 'DEMO PROJECT',
    brandName: 'LearnSphere',
    industry: 'Education and E-learning',
    title: 'LearnSphere — E-Learning Growth Strategy',
    summary:
      'An illustrative digital acquisition framework for an online upskilling platform, uniting learner audience research, topic-cluster SEO architecture, educational content marketing, email nurturing, and webinar lead generation.',
    imagePath: '/src/assets/images/work_edtech_demo_1796925151295.jpg',
    imageAlt:
      'Minimalist study desk with laptop and structured notebook representing the LearnSphere demo e-learning project',
    channels: ['SEO Architecture', 'Content Marketing', 'Email Nurture', 'Lead Generation'],
    blueprintTags: ['Audience Research', 'SEO Strategy', 'Email Ideas', 'Lead Generation'],
    sections: [
      {
        id: 'audience-research',
        title: 'Audience Research',
        type: 'text',
        text: 'Focuses on early-to-mid-career professionals (ages 21–34) and final-year university students seeking structured, project-led skill tracks in design, product analytics, and digital marketing—who value practical portfolio outcomes over passive video lectures.',
      },
      {
        id: 'seo-strategy',
        title: 'SEO Strategy',
        type: 'list',
        items: [
          'Pillar & Cluster Model: Build deep career-roadmap hub pages linked to granular skill guides, salary/role primers, and tool tutorials.',
          'High-Intent Landing Pages: Dedicated syllabus pages optimized for "certificate course + [discipline]" and "beginner roadmap" queries.',
          'Structured FAQ Schema: Capture rich search snippets by answering cohort duration, prerequisites, and project evaluation questions.',
        ],
      },
      {
        id: 'content-marketing',
        title: 'Content Marketing',
        type: 'list',
        items: [
          'Interactive Career Roadmaps: Downloadable PDF skill checklists embedded inside top-performing editorial guides.',
          'Breakdown Articles: Step-by-step project teardowns explaining how industry practitioners solve real workflow problems.',
          'Video Snippets: 90-second mentor micro-lessons repurposed across YouTube Shorts, LinkedIn, and course landing pages.',
        ],
      },
      {
        id: 'email-ideas',
        title: 'Email Marketing Ideas',
        type: 'list',
        items: [
          'Day 0–7 Syllabus Nurture: Automated welcome sequence delivering a sample lesson, curriculum overview, and realistic weekly study planner.',
          'Weekly "Skill Digest": Bite-sized Friday newsletter featuring one actionable framework and one curated practice exercise.',
          'Cohort Reminder Flow: Clear deadline notifications pairing open-house Q&A invites with transparent admissions FAQs.',
        ],
      },
      {
        id: 'lead-generation',
        title: 'Lead Generation Strategy',
        type: 'list',
        items: [
          'Lead Magnet Funnel: Free live 45-minute skill workshop paired with an instant syllabus preview download.',
          'Google Search Capture: Tightly themed search ad groups bidding on career-transition intent leading to frictionless 3-field inquiry forms.',
          'Retargeting Loop: Sequential social retargeting showing curriculum highlights and open-house invitations to syllabus downloaders.',
        ],
      },
    ],
  },
];

export interface PricingComparisonRow {
  feature: string;
  starter: string | boolean;
  growth: string | boolean;
  premium: string | boolean;
}

export const PRICING_PACKAGES: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    subtitle:
      'Foundational social and search structure for early-stage brands building consistent visibility.',
    monthlyInr: 4999,
    quarterlyMonthlyInr: 4999,
    featured: false,
    features: [
      'Basic social media strategy',
      '8 social media post concepts',
      'Basic SEO recommendations',
      'Monthly content calendar',
    ],
    ctaLabel: 'Get Started',
  },
  {
    id: 'growth',
    name: 'Growth',
    subtitle:
      'Structured content, keyword research, and monthly reporting for expanding digital brands.',
    monthlyInr: 9999,
    quarterlyMonthlyInr: 9999,
    featured: true,
    features: [
      'Social media strategy',
      '12 social media post concepts',
      'SEO keyword research',
      'Content marketing plan',
      'Monthly performance report',
    ],
    ctaLabel: 'Get Started',
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle:
      'Complete multi-channel strategy spanning SEO, email, social campaigns, and paid acquisition.',
    monthlyInr: 19999,
    quarterlyMonthlyInr: 19999,
    featured: false,
    features: [
      'Complete digital marketing strategy',
      'Social media campaign planning',
      'SEO strategy',
      'Email marketing plan',
      'Paid advertising strategy',
      'Monthly reporting',
    ],
    ctaLabel: 'Get Started',
  },
];

export const PRICING_COMPARISON_ROWS: PricingComparisonRow[] = [
  {
    feature: 'Digital & Social Strategy',
    starter: 'Basic Social Strategy',
    growth: 'Full Social Strategy',
    premium: 'Complete Digital Strategy',
  },
  {
    feature: 'Social Media Post Concepts',
    starter: '8 / month',
    growth: '12 / month',
    premium: 'Campaign-Wide',
  },
  {
    feature: 'SEO Scope',
    starter: 'Basic Recommendations',
    growth: 'Keyword Research',
    premium: 'Full SEO Strategy',
  },
  {
    feature: 'Monthly Content Calendar',
    starter: true,
    growth: true,
    premium: true,
  },
  {
    feature: 'Content Marketing Plan',
    starter: false,
    growth: true,
    premium: true,
  },
  {
    feature: 'Email Marketing Plan',
    starter: false,
    growth: false,
    premium: true,
  },
  {
    feature: 'Paid Advertising Strategy',
    starter: false,
    growth: false,
    premium: true,
  },
  {
    feature: 'Performance Reporting',
    starter: false,
    growth: 'Monthly Report',
    premium: 'Monthly Reporting',
  },
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
