type HeroData = {
  title: string;
  bodyHtml: string;
  ctaLabel: string;
  ctaUrl: string;
  ctaAltLabel: string;
  ctaAltUrl: string;
  cvLabel: string;
  cvUrl: string;
  ctaNote: string;
};

type SectionIntro = {
  title: string;
  subtitle: string;
};

type ImpactMetric = {
  value: string;
  label: string;
  context: string;
};

type FocusItem = {
  eyebrow: string;
  title: string;
  bodyHtml: string;
};

type ContactData = SectionIntro & {
  email: string;
  address: {
    city: string;
    region: string;
    country: string;
  };
};

type ExperienceItem = {
  title: string;
  company: string;
  companyUrl?: string;
  location?: string;
  dateStart: string;
  dateEnd?: string;
  dateLabel: string;
  descriptionHtml: string;
};

type SiteData = {
  home: {
    hero: HeroData;
    impact: ImpactMetric[];
    focus: SectionIntro & {
      items: FocusItem[];
    };
    projects: SectionIntro;
    publications: SectionIntro & {
      count: number;
    };
    contact: ContactData;
    experience: SectionIntro & {
      items: ExperienceItem[];
    };
  };
};

export const siteData: SiteData = {
  home: {
    hero: {
      title: "Security and privacy research, built for real systems.",
      bodyHtml:
        "<p>I’m <strong>Dilawer Ahmed</strong>, a software engineer at <strong>Microsoft AI</strong> with a PhD focused on <strong>security and privacy</strong>. I build production systems that help AI models use the web, and I study what encrypted traffic reveals about people through their IoT devices and voice assistants, and how to defend against it.</p>",
      ctaLabel: "Explore Publications",
      ctaUrl: "/publications/",
      ctaAltLabel: "View Resume",
      ctaAltUrl: "/uploads/resume.pdf",
      cvLabel: "View CV",
      cvUrl: "/uploads/cv.pdf",
      ctaNote: "PhD in Computer Science · Security, Privacy, IoT, and Systems",
    },
    impact: [
      {
        value: "188",
        label: "IoT devices identified with over 97% accuracy",
        context: "Research · PETS ’22",
      },
      {
        value: "89% → 13%",
        label: "Attacker accuracy under my voice assistant defense",
        context: "Research · PETS ’26",
      },
      {
        value: "87%",
        label: "Less compute for ad location processing",
        context: "Engineering · Microsoft internship",
      },
      {
        value: "Up to 50%",
        label: "Higher recall in the offline location pipeline",
        context: "Engineering · Microsoft internship",
      },
    ],
    focus: {
      title: "What I work on",
      subtitle:
        "Applied AI systems, plus security and privacy research across voice assistants, IoT, and the web.",
      items: [
        {
          eyebrow: "Current work",
          title: "Applied AI web systems",
          bodyHtml:
            "<p>At <strong>Microsoft AI</strong>, I build the web document systems that help AI models <strong>ground their answers</strong> in the open web.</p>",
        },
        {
          eyebrow: "Research",
          title: "Security, privacy, and the web",
          bodyHtml:
            "<p>I measure what <strong>encrypted traffic</strong> gives away about <strong>IoT devices</strong> and <strong>voice assistants</strong>, and build defenses against it. I also study ad practices and policy compliance on the web and in Alexa skills.</p>",
        },
        {
          eyebrow: "Background",
          title: "Engineering with a research lens",
          bodyHtml:
            "<p>I hold a <strong>PhD in Computer Science</strong> from <strong>NC State</strong> and a <strong>BS in Computer Science</strong> from <strong>LUMS</strong>, with engineering work at Microsoft, Google and a fintech startup I co-founded.</p>",
        },
      ],
    },
    projects: {
      title: "Selected Projects",
      subtitle:
        "A mix of research programs and production systems work across voice assistants, IoT, web privacy, ads, infrastructure, and applied ML.",
    },
    publications: {
      title: "Selected Publications",
      subtitle: "Papers at USENIX Security, IEEE S&P, and PETS.",
      count: 4,
    },
    contact: {
      title: "Contact",
      subtitle:
        "Based in Mountain View and open to conversations about security, privacy, applied research, and engineering leadership.",
      email: "dilawer11@gmail.com",
      address: {
        city: "Mountain View",
        region: "CA",
        country: "United States",
      },
    },
    experience: {
      title: "Experience",
      subtitle:
        "Research, product, and engineering work across industry and academia.",
      items: [
        {
          title: "Software Engineer II",
          company: "Microsoft AI",
          companyUrl: "https://microsoft.com",
          location: "Mountain View, CA",
          dateStart: "2025-08-18",
          dateLabel: "Aug 2025 – Present",
          descriptionHtml:
            "<p>At <strong>Microsoft AI</strong>, I build <strong>enhanced page features</strong> and <strong>web document features</strong> that improve how models ground on the open web. I also work on <strong>URL normalization</strong> and related platform capabilities that reduce duplication, improve resource efficiency, and strengthen product quality.</p>",
        },
        {
          title: "Graduate Research Assistant",
          company: "North Carolina State University",
          companyUrl: "https://www.ncsu.edu",
          location: "Raleigh, NC",
          dateStart: "2021-01-01",
          dateEnd: "2025-08-01",
          dateLabel: "Jan 2021 – Aug 2025",
          descriptionHtml:
            "<p>I completed my PhD in the <strong>Wolfpack Security and Privacy Research (WSPR) Lab</strong>, advised by <strong>Dr. Anupam Das</strong>. I led work on fingerprinting <strong>IoT devices</strong> and <strong>voice commands</strong> from encrypted traffic, and built <strong>PriVA-C</strong>, a defense with a working prototype on the Alexa SDK that was a runner-up for the <strong>Andreas Pfitzmann Best Student Paper Award</strong> at PETS 2026. This work appeared at <strong>USENIX Security</strong> and <strong>PETS</strong>, alongside collaborations published at IEEE S&amp;P, ASIA CCS, and ICCCN.</p>",
        },
        {
          title: "Software Engineer Intern",
          company: "Microsoft",
          companyUrl: "https://microsoft.com",
          location: "Redmond, WA",
          dateStart: "2024-05-14",
          dateEnd: "2024-08-19",
          dateLabel: "May 2024 – Aug 2024",
          descriptionHtml:
            "<p>At <strong>Microsoft</strong>, I worked on <strong>location intelligence systems</strong> for advertising, redesigning an offline pipeline in <strong>Azure Data Lake</strong> to improve recall by up to <strong>50%</strong> and increase downstream impact. I also shipped a <strong>C++ online serving path</strong> and partnered with the Bing Maps team on <strong>reverse geocoding</strong>, reducing compute cost by <strong>87%</strong> while increasing coverage by <strong>25%</strong>.</p>",
        },
        {
          title: "Software Engineer Intern",
          company: "Google",
          companyUrl: "https://google.com",
          location: "Sunnyvale, CA",
          dateStart: "2022-05-14",
          dateEnd: "2022-08-19",
          dateLabel: "May 2022 – Aug 2022",
          descriptionHtml:
            "<p>At <strong>Google Cloud</strong>, I explored <strong>GPU virtualization</strong> strategies for machine learning acceleration and built a <strong>C++ performance projection tool</strong> to estimate remote GPU latency and bandwidth with lower simulator overhead. I also helped drive a <strong>protocol buffer dependency migration</strong> that reduced maintenance friction and improved internal developer workflows.</p>",
        },
        {
          title: "Co-founder & CTO",
          company: "KalPay Technologies",
          companyUrl: "https://kalpayfinancials.com",
          location: "Lahore, Pakistan",
          dateStart: "2020-05-01",
          dateEnd: "2020-12-31",
          dateLabel: "May 2020 – Dec 2020",
          descriptionHtml:
            "<p>At <strong>KalPay</strong>, I led engineering for a <strong>BNPL platform</strong>, defining the product architecture and guiding execution across the <strong>merchant</strong>, <strong>consumer</strong>, and <strong>admin</strong> applications. The role combined early-stage product thinking with hands-on delivery across the company’s core fintech stack.</p>",
        },
        {
          title: "Software Engineer",
          company: "Technology for People Initiative Lab",
          companyUrl: "https://tpi.lums.edu.pk",
          location: "Lahore, Pakistan",
          dateStart: "2020-06-01",
          dateEnd: "2020-12-31",
          dateLabel: "Jun 2020 – Dec 2020",
          descriptionHtml:
            "<p>At the <strong>Technology for People Initiative Lab</strong>, I built <strong>research prototypes</strong> and <strong>data systems</strong> for applied computing projects, translating exploratory ideas into usable systems. My work spanned <strong>full-stack implementation</strong>, experimentation, and technical support for the lab’s broader research agenda.</p>",
        },
      ],
    },
  },
};
