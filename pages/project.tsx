import { AnimatePresence } from 'framer-motion';

import Container from 'components/Container';
import Projects from 'components/Projects';
import AnimatedDiv from 'components/FramerMotion/AnimatedDiv';
import { FadeContainer } from 'components/FramerMotion/FramerMotionVariants';

const selectedProjects = [
  {
    id: 'ai-trading-silkroute',
    coverURL: '',
    githubURL: '',
    previewURL: '',
    name: 'AI Trading Silkroute',
    description:
      'Private knowledge-assistant pilot - AI automation. Developed Drive, Gmail and WhatsApp text ingestion with local document extraction and English/Bangla retrieval backed by source citations. Implemented access checks, durable jobs and retries. Added labelled forms and named workspace navigation; used local AI services for cited answers within an operator-restricted pilot.',
    tools: [
      'Next.js',
      'TypeScript',
      'Python',
      'Django/DRF',
      'n8n',
      'PostgreSQL/pgvector',
      'Ollama',
      'Docker'
    ]
  },
  {
    id: 'nomadiccare',
    name: 'Nomadiccare',
    coverURL: '/assets/ncare.png',
    description:
      'Australia - Connected healthcare web and mobile platform. Developed the care-team portal and patient workflows for care plans, health tracking, telehealth, Stripe billing, HealthEngine, SMS/OTP and Google Drive. Contributed Swift iOS, Kotlin Android and Firebase/Node.js services; built Playwright/Maestro coverage and release workflows.',
    githubURL: '',
    previewURL: 'https://nomadiccare.com.au/',
    tools: [
      'React',
      'TypeScript',
      'Swift',
      'Kotlin',
      'Firebase',
      'Node.js',
      'Playwright',
      'Maestro'
    ]
  },
  {
    id: 'epharma',
    name: 'epharma',
    coverURL: '/assets/epharma.png',
    description:
      'Pharmacy and healthcare commerce platform. Developed medicine ordering, catalog/search, customer address management, Pathao courier integration, and bKash/Nagad/UCB payment workflows. Implemented refunds, account protection and exports with PHPUnit regression coverage for application and data-ownership behavior.',
    githubURL: '',
    previewURL: 'https://www.epharma.com.bd/',
    tools: ['Laravel/PHP', 'React', 'MySQL', 'Meilisearch', 'PHPUnit']
  },
  {
    id: 'talent-hunt-marketplace',
    coverURL: '',
    githubURL: '',
    previewURL: 'https://marketplace.techsupporta.com/',
    name: 'Talent Hunt Marketplace',
    description:
      'NBR-related talent directory and hiring platform. Developed searchable talent profiles, responsive filters and ordering, grid/list views, progressive loading, account/profile management and hiring workflows in the Laravel marketplace branch. Implemented named ARIA dialogs, keyboard Escape/Tab behavior, focus restoration and live loading announcements; added JavaScript regression coverage for navigation, mobile dialogs and filters. Worked with scoped source-data projections, privacy controls and administration workflows.',
    tools: [
      'Laravel 13',
      'PHP',
      'Blade',
      'Tailwind CSS',
      'JavaScript',
      'React/react-select',
      'MySQL',
      'PHPUnit',
      'Node tests'
    ]
  },
  {
    id: 'field-monitor',
    name: 'Field Monitor — NBR Operator Attendance',
    coverURL: '/assets/nbr-operator-attendance-cover.png',
    description:
      'NBR-related workforce monitoring - Android and administration platform. Implemented GPS attendance, HMAC-signed device requests, offline queues and reconnect synchronization with scoped RBAC. Added daily-progress synchronization, vendor administration, reporting, backups and mobile version enforcement; maintained API documentation and automated tests.',
    githubURL: '',
    previewURL: '',
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.ferix.operatorattendance'
      },
      {
        label: 'Admin Site',
        url: 'https://fieldmonitor.ferixinfotech.com/'
      }
    ],
    tools: [
      'Expo/React Native',
      'Laravel 13',
      'MySQL',
      'OpenAPI',
      'PHPUnit',
      'Node tests'
    ]
  },
  {
    id: 'palli-daridro-bimochon-foundation-pdbf-',
    coverURL: '',
    githubURL: '',
    previewURL: '',
    name: 'Palli Daridro Bimochon Foundation (PDBF)',
    description:
      '2026 - Developer, legacy HR/payroll and CPF loan enhancements. Integrated salary-increment, allowance, arrear and PF processing into the existing payroll system; prepared and validated increment data for 2,748 employees on a restored Oracle environment. Implemented configurable declining-balance CPF/PF loan interest with separate principal/interest recovery, payroll posting and existing report integration. Supported system audit and application/database assessment, legacy dependency resolution, data reconciliation, Crystal Reports updates, and deployment, verification and rollback documentation.',
    tools: [
      'ASP.NET Web Forms',
      'C#',
      '.NET 3.5',
      'Oracle 11g/XE',
      'SQL/PL/SQL',
      'Crystal Reports',
      'Python',
      'Excel',
      'Toad'
    ]
  },
  {
    id: 'twtor',
    name: 'Twtor',
    coverURL: '/assets/twtor.png',
    description:
      'Online learning and administration platform. Developed study groups, learning-material uploads, live sessions and administration interfaces. Integrated Zoom SDK, Algolia and Stripe; supported Docker-based delivery on Google Cloud Run.',
    githubURL: '',
    previewURL: 'https://twtor.xyz/',
    tools: ['Laravel', 'Next.js', 'React', 'Tailwind CSS', 'MySQL', 'Docker']
  },
  {
    id: 'jobready',
    name: 'CodersTrust JobReady / JR-Ops',
    coverURL: '/assets/jobready.png',
    description:
      'Cloud migration, operational readiness and performance investigation. Led AWS EKS-to-Vultr Kubernetes migration using Terraform and FluxCD, substantially reducing cloud costs. Implemented GitOps, observability, security checks and backup workflows; built authenticated k6 tests with fixture validation and telemetry gates.',
    githubURL: '',
    previewURL: 'https://www.jobready.global/',
    tools: [
      'Kubernetes',
      'Terraform',
      'FluxCD',
      'Cloudflare',
      'Prometheus',
      'Grafana',
      'k6'
    ]
  },
  {
    id: 'rickshaw-hunt',
    name: 'Great American Rickshaw Hunt',
    coverURL: '/assets/great-american-rickshaw-hunt-cover.png',
    description:
      'US Embassy Dhaka - Bilingual QR scavenger-hunt PWA. Developed an English/Bangla QR scavenger-hunt PWA covering 54 rickshaws, with leaderboards and configurable coupon/prize awards. Implemented moderated chat, RBAC and audit logging with Playwright coverage; added labelled controls, image text alternatives and named dialogs.',
    githubURL: '',
    previewURL: 'https://freedom250treasurehunt.com/',
    tools: [
      'React',
      'TypeScript',
      'PostgreSQL/RLS',
      'Edge Functions',
      'Supabase Realtime'
    ]
  },
  {
    id: 'master-data-management-mdm-',
    coverURL: '',
    githubURL: '',
    previewURL: '',
    name: 'Master Data Management (MDM)',
    description:
      'Full-stack master-data application. Developed dataset upload validation, record comparison, reviewer dashboards and API integration for master-data workflows.',
    tools: [
      'Next.js',
      'React',
      'Node.js/Express',
      'TypeScript',
      'Hyperledger Fabric',
      'MongoDB',
      'MySQL/Prisma',
      'Redis'
    ]
  }
];

const additionalProjects = [
  {
    id: 'orsfx',
    name: 'ORSFX',
    coverURL: '/assets/orsfx.png',
    description:
      'Trading CRM, fund/profit reporting and agent commissions with MetaTrader 5 integration; React, ASP.NET Core, MSSQL, AWS.',
    githubURL: '',
    previewURL: 'https://www.orsfx.com/',
    tools: ['React', 'ASP.NET Core', 'MSSQL']
  },
  {
    id: 'ifii',
    coverURL: '',
    githubURL: '',
    previewURL: '',
    name: 'IFII',
    description:
      'Canadian CRM/CMS website; NestJS microservices, Next.js, MongoDB, Docker and AWS EC2.',
    tools: ['NestJS microservices', 'Next.js', 'MongoDB', 'Docker', 'AWS EC2']
  },
  {
    id: 'file-my-visa',
    name: 'FileMyVisa',
    coverURL: '/assets/filemyvisa.png',
    description:
      'Guided immigration filing and administration; Next.js, React, Node.js, MSSQL, Docker, Authorize.net and Square.',
    githubURL: '',
    previewURL: 'https://www.filemyvisa.com/',
    tools: ['Next.js', 'React', 'Node.js', 'MSSQL', 'Docker']
  },
  {
    id: 'loopstar',
    coverURL: '/assets/loopstar.png',
    githubURL: '',
    previewURL: 'https://loopstar.netlify.app/signin',
    name: 'LoopStar',
    description:
      'Slack-integrated employee recognition and attendance; Angular, Spring Boot, PostgreSQL, Redis, Kafka and Docker.',
    tools: ['Angular', 'Spring Boot', 'PostgreSQL', 'Redis', 'Kafka', 'Docker']
  },
  {
    id: 'truehealthbooster',
    coverURL: '',
    githubURL: '',
    previewURL: '',
    name: 'TrueHealthBooster',
    description:
      'Supplements eCommerce; Laravel, React, Blade, MySQL and NMI payments.',
    tools: ['Laravel', 'React', 'Blade', 'MySQL', 'NMI payments']
  },
  {
    id: 'wcis-school-management',
    coverURL: '',
    githubURL: '',
    previewURL: '',
    name: 'WCIS School Management',
    description:
      'Accounting, inventory, appraisal, leave management and student results; Laravel, React, MySQL and Bootstrap (2025).',
    tools: ['Laravel', 'React', 'MySQL', 'Bootstrap']
  },
  {
    id: 'tender-inventory-management',
    coverURL: '',
    githubURL: '',
    previewURL: '',
    name: 'Tender & Inventory Management',
    description:
      'Business operations and inventory workflows; Laravel, React, MySQL and Bootstrap (2024).',
    tools: ['Laravel', 'React', 'MySQL', 'Bootstrap']
  },
  {
    id: 'global-technologies',
    coverURL: '',
    githubURL: '',
    previewURL: '',
    name: 'Global Technologies',
    description:
      'Responsive corporate website for a Japanese client; HTML, Tailwind CSS and JavaScript.',
    tools: ['HTML', 'Tailwind CSS', 'JavaScript']
  },
  {
    id: 'peakfund',
    coverURL: '',
    githubURL: '',
    previewURL: '',
    name: 'Peakfund',
    description:
      'Fundraising campaigns and donation platform; WordPress and MySQL.',
    tools: ['WordPress', 'MySQL']
  },
  {
    id: 'asp-net-inventory-system',
    coverURL: '',
    githubURL: '',
    previewURL: '',
    name: 'ASP.NET Inventory System',
    description:
      'ASP.NET Web API 2, Entity Framework, REST/HATEOAS, jQuery/Ajax, Bootstrap and MSSQL.',
    tools: [
      'ASP.NET Web API 2',
      'Entity Framework',
      'REST/HATEOAS',
      'jQuery/Ajax',
      'Bootstrap',
      'MSSQL'
    ]
  },
  {
    id: 'project-tracker',
    name: 'Project Management Application',
    coverURL: '/assets/projectmanagement.png',
    description:
      'Drag-and-drop task/status interface; React, Redux Toolkit, RTK Query and Tailwind CSS.',
    githubURL: 'https://github.com/mdraihan34988/project-manager-redux',
    previewURL: 'https://project-tracker-app.netlify.app/',
    tools: ['React', 'Redux Toolkit', 'RTK Query', 'Tailwind CSS']
  }
];

function ProjectCollection({ title, intro, projects, category }) {
  return (
    <section className="mt-8 w-full first:mt-0">
      <h2 className="text-xl font-bold tracking-tight text-black dark:text-white md:text-2xl">
        {title}
      </h2>
      <p className="py-3 leading-7 text-gray-600 dark:text-gray-300">{intro}</p>
      <AnimatedDiv
        variants={FadeContainer}
        className="grid w-full grid-cols-1 gap-6"
        style=""
        infinity=""
      >
        <AnimatePresence>
          {projects.map((project) => (
            <Projects key={project.id} project={{ ...project, category }} />
          ))}
        </AnimatePresence>
      </AnimatedDiv>
    </section>
  );
}

export default function Project() {
  return (
    <Container
      title="Projects – Md. Raihanul Islam | Lead Software Engineer"
      description="Selected Lead Software Engineer projects across Laravel/PHP, React/TypeScript, React Native, healthcare, workforce systems, automated testing, Kubernetes, and production delivery."
    >
      <div className="mx-auto mb-16 flex w-full max-w-2xl flex-col items-start justify-center pt-4">
        <h1 className="mb-2 text-2xl font-bold tracking-tight text-black dark:text-white md:text-3xl">
          Projects
        </h1>
        <p className="mb-6 leading-7 text-gray-600 dark:text-gray-300">
          Product work selected to show architecture, implementation, quality,
          integration, and production ownership—not just technology breadth.
        </p>

        <ProjectCollection
          title="Selected Projects"
          intro="The strongest examples for discussing end-to-end technical decisions and measurable business outcomes."
          projects={selectedProjects}
          category="Selected project"
        />
        <ProjectCollection
          title="Additional Projects"
          intro="Further commercial and personal work across SaaS, CRM, learning, finance, and operational platforms."
          projects={additionalProjects}
          category="Additional project"
        />
      </div>
    </Container>
  );
}
