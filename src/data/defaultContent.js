export const DEFAULT_SITE_CONTENT = {
  brand: {
    name: 'CONWEST',
    tagline: 'Real Estate Development in Metro Vancouver',
    logoUrl: '',
    accentOrange: '#FF8200',
    accentOlive: '#787860',
    sageBg: '#D4DDD9',
    darkBg: '#1A1A1A'
  },
  navigation: {
    headerLinks: [
      { id: 'nav-about', label: 'About', path: '/about' },
      { id: 'nav-projects', label: 'Projects', path: '/projects' },
      { id: 'nav-gallery', label: 'Gallery', path: '/gallery' },
      { id: 'nav-contact', label: 'Contact', path: '/contact' }
    ],
    overlayLinks: [
      { id: 'ov-home', label: 'Home', path: '/' },
      { id: 'ov-about', label: 'About', path: '/about' },
      { id: 'ov-projects', label: 'Projects', path: '/projects' },
      { id: 'ov-gallery', label: 'Gallery', path: '/gallery' },
      { id: 'ov-contact', label: 'Contact', path: '/contact' },
      { id: 'ov-cares', label: 'Conwest Cares', path: '/conwest-cares' }
    ],
    socialLinks: [
      { id: 'soc-li', label: 'LinkedIn', url: 'https://www.linkedin.com/company/conwest-developments/' },
      { id: 'soc-ig', label: 'Instagram', url: 'https://www.instagram.com/conwestdevelopments/' },
      { id: 'soc-fb', label: 'Facebook', url: 'https://www.facebook.com/conwestdevelopments/' },
      { id: 'soc-yt', label: 'YouTube', url: 'https://www.youtube.com/@ConwestDevelopments' }
    ]
  },
  contactInfo: {
    companyName: 'Conwest Developments',
    officeLabel: 'Head Office',
    addressLine1: 'Unit 401',
    addressLine2: '1930 Pandora Street',
    cityPostal: 'Vancouver, BC V5L 0C7',
    phone: '604-293-3477',
    email: 'info@conwest.com',
    mapUrl: 'https://maps.google.com/?q=1930+Pandora+Street,+Vancouver,+BC+V5L+0C7',
    copyright: '© 2026 Conwest Developments',
    termsLabel: 'Terms & Privacy'
  },
  home: {
    heroImage: './assets/hero-dusk.jpg',
    heroLines: ['Real People.', 'Real Projects.', 'Real Solutions.'],
    heroPrimaryBtn: { label: 'View Projects', path: '/projects' },
    heroSecondaryBtn: { label: 'About', path: '/about' },
    pinnedStatement: 'Real People. Real Projects. Real Solutions.',
    staggeredGallery: [
      { id: 'sg-1', image: './assets/team-studio.jpg', caption: 'Built on long-term relationships' },
      { id: 'sg-2', image: './assets/project-fortitude.jpg', caption: 'Purpose-built industrial excellence' },
      { id: 'sg-3', image: './assets/project-riverworks.jpg', caption: 'Spaces designed to endure' }
    ],
    fortyYearStatement:
      'For 40 years, we have been a constant in Metro Vancouver’s industrial development landscape. That longevity reflects work grounded in long-term thinking and a deep commitment to the businesses and communities we serve. We build with the future in mind, creating spaces that will continue to matter years from now.',
    teamSection: {
      eyebrow: 'Industry-Leading Team',
      body: 'People have always powered who we are. Built on determination, grit, and a willingness to roll up our sleeves, our team creates industrial spaces that leave a lasting mark on communities, businesses, and the people who use our spaces every day.',
      image: './assets/team-studio.jpg',
      ctaLabel: 'Meet Our Team',
      ctaPath: '/about'
    },
    portfolioHeading: 'Project Portfolio',
    portfolioCtaLabel: 'View all projects',
    gallerySection: {
      eyebrow: 'Visual Archive',
      heading: 'Gallery',
      subheading: 'Architectural photography, aerial perspectives, and moments from our spaces across Metro Vancouver.',
      ctaLabel: 'Explore Full Gallery'
    },
    spotlightProjectId: 'nordel-point',
    workTogether: {
      eyebrow: "Let's Work Together.",
      body: 'Whether you are exploring industrial, commercial, or mixed-use opportunities with Conwest, we would be glad to hear from you.',
      primaryBtn: { label: 'Contact Us', path: '/contact' },
      secondaryBtn: { label: 'Explore Gallery', path: '/gallery' },
      image: './assets/project-nordel.jpg'
    }
  },
  about: {
    badge: 'About',
    heroImage: './assets/team-studio.jpg',
    heroHeadline:
      'Conwest is built around long-term relationships, decades of development experience, and a people-first approach to crafting spaces that support business, community, and growth.',
    storySlides: [
      {
        id: 'story-1',
        number: '01',
        label: 'Meaningful Legacy',
        period: '1985–Present',
        heading: '40+ Years of Meaningful Legacy',
        body: 'Founded in Metro Vancouver in 1985, Conwest has grown from a civil contracting and land development foundation into one of the Lower Mainland’s most trusted industrial, commercial, and residential developers.',
        image: './assets/project-fortitude.jpg'
      },
      {
        id: 'story-2',
        number: '02',
        label: 'Shared Success',
        period: 'Creating lasting impact',
        heading: '40+ Years of Shared Success',
        body: 'Conwest remains rooted in its community, surrounded by valued relationships and driven by a belief in shared success. Today, we continue to deliver high-quality industrial spaces designed for long-term functionality and lasting value for the businesses and communities we serve.',
        image: './assets/project-riverworks.jpg'
      }
    ],
    recognitionEyebrow: 'Recognition',
    recognitionHeading: 'Industry Awards & Honours',
    teamHeading: 'Team',
    teamBody:
      'Conwest is led by people who bring decades of experience, a hands-on approach and a shared commitment to delivering excellence and creating lasting value.',
    teamGallery: [
      './assets/team-studio.jpg',
      './assets/community-cares.jpg',
      './assets/hero-dusk.jpg',
      './assets/project-riverworks.jpg'
    ],
    valuesHeading: 'The Values We Work By',
    values: [
      {
        id: 'val-1',
        number: '01.',
        title: 'Win Win Win',
        description:
          'Every project succeeds when our customers, our partners, and our communities all come out ahead. We structure decisions for enduring mutual value rather than short-term gains.'
      },
      {
        id: 'val-2',
        number: '02.',
        title: 'Teamwork',
        description:
          'We roll up our sleeves together across development, construction, finance, and customer care—bringing diverse expertise to every table with zero ego.'
      },
      {
        id: 'val-3',
        number: '03.',
        title: 'Entrepreneurship',
        description:
          'We think like owners, move decisively on complex urban land challenges, and pioneer innovative industrial and mixed-use typologies across Metro Vancouver.'
      },
      {
        id: 'val-4',
        number: '04.',
        title: 'Growth Mindset',
        description:
          'After four decades, we still learn from every site, every tenant, and every detail—continuously raising the bar for architectural quality and operational performance.'
      }
    ],
    valuesBannerTitle: 'Values in Practice',
    valuesBannerImage: './assets/project-nordel.jpg'
  },
  projectsPage: {
    badge: 'Projects',
    heroImage: './assets/hero-dusk.jpg',
    heroHeadline: 'Every space is shaped by how it will be used and built with quality in mind.',
    listHeading: 'Explore Our Projects'
  },
  galleryPage: {
    badge: 'Gallery',
    heroImage: './assets/project-nordel.jpg',
    heroHeadline: 'Architecture, craft, and people captured across Metro Vancouver.',
    sectionHeading: 'Featured Photography'
  },
  contactPage: {
    badge: 'Contact',
    heroImage: './assets/hero-dusk.jpg',
    heroHeadline: 'Get in touch with our Vancouver head office for project inquiries and support.',
    heroCtaLabel: 'Customer Care',
    formHeading: 'General Inquiries',
    formSubheading: 'Send us a message.',
    newsletterEyebrow: 'Updates',
    newsletterHeading: 'Receive Conwest Updates.'
  },
  customerCare: {
    badge: 'Customer Care',
    heroImage: './assets/project-riverworks.jpg',
    heroHeadline: 'Resources and support for homeowners and tenants.',
    homeownerHeading: 'Homeowner Service Requests',
    homeownerBody:
      'Our Homeowner Care Program guides your move-in process and ongoing warranty support. Submit a request below with photos or documents up to 5 MB each.',
    tenantHeading: 'Tenant Services',
    tenantBody:
      'We partner with property and strata management companies to offer responsive commercial care services. Commercial and industrial tenants should contact their dedicated property manager at Transpacific Realty Advisors for day-to-day building operations, access, and maintenance.',
    tenantPartnerName: 'Transpacific Realty Advisors',
    tenantPartnerUrl: 'https://www.transpacificrealty.com/',
    tenantGallery: [
      './assets/project-fortitude.jpg',
      './assets/project-riverworks.jpg',
      './assets/project-nordel.jpg'
    ],
    supportBannerHeading: 'Need additional support?',
    supportBannerBody: 'Our Vancouver head office team is ready to connect you with the right specialist.',
    supportBannerCta: 'Contact Us',
    supportBannerImage: './assets/team-studio.jpg'
  },
  conwestCares: {
    badge: 'Conwest Cares',
    heroImage: './assets/community-cares.jpg',
    heroHeadline: 'Conwest Cares turns community commitment into practical action.',
    commitmentHeadline: 'We believe development carries responsibility beyond the property line.',
    commitmentBody:
      'Conwest Cares was established out of our desire to give back to the communities where we develop. We support numerous philanthropic and charitable initiatives across Greater Vancouver, fostering corporate, employee, and social engagement.',
    commitmentImage: './assets/team-studio.jpg',
    initiativesEyebrow: 'Where Conwest Cares Shows Up.',
    initiativesHeading: 'Conwest Cares comes to life through three areas',
    initiatives: [
      {
        id: 'care-1',
        number: '01',
        title: 'Charities',
        description:
          'Direct financial contributions and hands-on volunteer drives supporting food security, youth programs, and local healthcare foundations across Metro Vancouver.',
        theme: 'olive',
        image: './assets/community-cares.jpg'
      },
      {
        id: 'care-2',
        number: '02',
        title: 'Industry Associations',
        description:
          'Active leadership with UDI, NAIOP, and ULI to advance sustainable industrial intensification, housing innovation, and regional infrastructure.',
        theme: 'orange',
        image: './assets/project-riverworks.jpg'
      },
      {
        id: 'care-3',
        number: '03',
        title: 'Partnerships',
        description:
          'Long-term collaborations with local non-profits, trade schools, and civic groups to build inclusive, resilient neighbourhoods.',
        theme: 'dark',
        image: './assets/project-nordel.jpg'
      }
    ],
    impactEyebrow: 'Impact Snapshot',
    impactHeading: 'A measurable reflection of our commitment.',
    impactStats: [
      { id: 'stat-1', value: '3,000+', label: 'community service hours' },
      { id: 'stat-2', value: '50+', label: 'supported initiatives' },
      { id: 'stat-3', value: '40+', label: 'years building local relationships' }
    ]
  }
};

export const DEFAULT_PROJECTS = [
  {
    id: 'fortitude',
    name: 'Fortitude',
    location: 'Surrey',
    type: 'Industrial',
    statuses: ['Now Selling', 'Under Construction'],
    size: '14,377 – 171,000 sq. ft.',
    clearHeight: "32' Clear",
    image: './assets/project-fortitude.jpg',
    summary:
      'Purpose-built Port Kells industrial strata and freestanding opportunities engineered for modern logistics, distribution, and light manufacturing.',
    featured: true,
    order: 1
  },
  {
    id: 'vulcan',
    name: 'Vulcan',
    location: 'Richmond',
    type: 'Industrial',
    statuses: ['Now Selling'],
    size: '4,200 – 48,000 sq. ft.',
    clearHeight: "28' Clear",
    image: './assets/hero-dusk.jpg',
    summary:
      'Prime North Richmond industrial strata units with rapid access to YVR, Highway 91, and Downtown Vancouver.',
    featured: true,
    order: 2
  },
  {
    id: 'telegraph',
    name: 'Telegraph',
    location: 'Surrey',
    type: 'Industrial',
    statuses: ['Now Leasing', 'Under Construction'],
    size: '25,000 – 120,000 sq. ft.',
    clearHeight: "32' Clear",
    image: './assets/project-nordel.jpg',
    summary:
      'Tier-1 industrial leasing facility in Port Kells featuring 32-foot clear ceiling heights, three dock doors and one grade-level door per bay.',
    featured: true,
    order: 3
  },
  {
    id: 'the-grid',
    name: 'The Grid',
    location: 'Langley',
    type: 'Industrial',
    statuses: ['Fully Leased', 'Under Construction'],
    size: '92,000 sq. ft.',
    clearHeight: "32' Clear",
    image: './assets/project-fortitude.jpg',
    summary:
      'High-efficiency industrial business park positioned along the Highway 1 and 200th Street corridor in Langley.',
    featured: true,
    order: 4
  },
  {
    id: 'riverworks',
    name: 'Riverworks',
    location: 'Vancouver',
    type: 'Commercial',
    secondaryType: 'Industrial',
    statuses: ['Sold Out', 'Award Winning', 'Complete'],
    size: '119,296 sq. ft.',
    clearHeight: "22' Ground / Office Upper",
    image: './assets/project-riverworks.jpg',
    summary:
      'Award-winning stacked industrial and office development along the Fraser River featuring a public pedestrian riverfront path and 100% local business ownership.',
    featured: true,
    order: 5
  },
  {
    id: 'nordel-point',
    name: 'Nordel Point',
    location: 'Delta',
    type: 'Industrial',
    statuses: ['Complete', 'Fully Leased'],
    size: '215,000 sq. ft.',
    clearHeight: "32' Clear",
    image: './assets/project-nordel.jpg',
    summary:
      'Flagship master-planned industrial logistics hub in North Delta with seamless access to Highway 91, Alex Fraser Bridge, and Deltaport.',
    featured: true,
    order: 6
  },
  {
    id: 'latitude',
    name: 'Latitude',
    location: 'Surrey',
    type: 'Industrial',
    statuses: ['Now Leasing'],
    size: '18,500 – 84,000 sq. ft.',
    clearHeight: "32' Clear",
    image: './assets/hero-dusk.jpg',
    summary:
      'Contemporary large-bay distribution centre in Campbell Heights offering generous marshalling aprons and ESFR sprinklers.',
    featured: false,
    order: 7
  },
  {
    id: 'pivotal-2',
    name: 'Pivotal 2',
    location: 'Port Coquitlam',
    type: 'Industrial',
    statuses: ['Future'],
    size: '65,000 sq. ft.',
    clearHeight: "28' Clear",
    image: './assets/project-fortitude.jpg',
    summary:
      'Next-generation small- and mid-bay industrial strata community serving the Tri-Cities business corridor.',
    featured: false,
    order: 8
  },
  {
    id: 'houss',
    name: 'Houss',
    location: 'Vancouver',
    type: 'Commercial',
    statuses: ['Complete', 'Award Winning'],
    size: '54,000 sq. ft.',
    clearHeight: 'Mixed Commercial & Studio',
    image: './assets/project-riverworks.jpg',
    summary:
      'Mount Pleasant architectural landmark combining creative production studios, ground-level retail, and commercial office space.',
    featured: false,
    order: 9
  }
];

export const DEFAULT_GALLERY = [
  {
    id: 'gal-1',
    title: 'Twilight Architectural Forecourt',
    location: 'Metro Vancouver, BC',
    caption: 'Warm interior mezzanine lighting set against coastal dusk skies.',
    image: './assets/hero-dusk.jpg',
    span: 'wide',
    order: 1
  },
  {
    id: 'gal-2',
    title: 'Fortitude Precast & Cedar Facade',
    location: 'Surrey, BC',
    caption: 'Charcoal architectural concrete paired with warm Pacific Northwest cedar soffits.',
    image: './assets/project-fortitude.jpg',
    span: 'normal',
    order: 2
  },
  {
    id: 'gal-3',
    title: 'Riverworks Waterfront Promenade',
    location: 'Vancouver, BC',
    caption: 'Golden hour along the Fraser River public pedestrian pathway.',
    image: './assets/project-riverworks.jpg',
    span: 'normal',
    order: 3
  },
  {
    id: 'gal-4',
    title: 'Nordel Point Aerial Masterplan',
    location: 'Delta, BC',
    caption: 'Large-scale logistics infrastructure seamlessly integrated with riverfront corridors.',
    image: './assets/project-nordel.jpg',
    span: 'wide',
    order: 4
  },
  {
    id: 'gal-5',
    title: 'Pandora Street Design Studio',
    location: 'Vancouver, BC',
    caption: 'Collaborative blueprint reviews at Conwest’s East Vancouver headquarters.',
    image: './assets/team-studio.jpg',
    span: 'normal',
    order: 5
  },
  {
    id: 'gal-6',
    title: 'Conwest Cares Community Build',
    location: 'Greater Vancouver, BC',
    caption: 'Hands-on team volunteer days creating lasting neighbourhood green spaces.',
    image: './assets/community-cares.jpg',
    span: 'normal',
    order: 6
  }
];

export const DEFAULT_AWARDS = [
  { id: 'aw-1', year: '2023', org: 'ULI Americas Award for Excellence', category: 'Industrial & Urban Innovation', project: 'Ironworks' },
  { id: 'aw-2', year: '2022', org: 'UDI Awards for Excellence', category: 'Innovation in Urban Development', project: 'Ironworks' },
  { id: 'aw-3', year: '2022', org: 'UDI Awards for Excellence', category: 'Commercial / Retail / Office', project: 'Houss' },
  { id: 'aw-4', year: '2024', org: 'NAIOP Commercial Real Estate Awards', category: 'Industrial Development of the Year', project: 'Riverworks' },
  { id: 'aw-5', year: '2021', org: 'BC Business Community Impact', category: 'Corporate Philanthropy', project: 'Conwest Cares' }
];
