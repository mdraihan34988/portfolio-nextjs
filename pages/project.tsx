import { AnimatePresence } from 'framer-motion';

import Container from 'components/Container';
import Projects from 'components/Projects';
import AnimatedDiv from 'components/FramerMotion/AnimatedDiv';
import { FadeContainer } from 'components/FramerMotion/FramerMotionVariants';

const selectedProjects = [
  {
    id: 'field-monitor',
    name: 'Field Monitor — NBR Operator Attendance',
    coverURL: '/assets/nbr-operator-attendance-cover.png',
    description:
      'A paired workforce-monitoring product comprising an Expo/React Native Android app and a Laravel 13/MySQL backend and administration site. I worked across GPS attendance, device registration, secure local storage, HMAC request signing, offline queueing and reconnect synchronization, organization scoping, RBAC, reporting, activity logs, Swagger/OpenAPI documentation, PHPUnit coverage, and Node tests.',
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
      'Expo',
      'React Native',
      'Laravel 13',
      'PHP',
      'MySQL',
      'Swagger/OpenAPI',
      'PHPUnit',
      'Node test runner'
    ]
  },
  {
    id: 'epharma',
    name: 'epharma — Pharmacy & Healthcare Platform',
    coverURL: '/assets/epharma.png',
    description:
      'A production pharmacy and healthcare commerce platform. Contributed to Laravel/PHP services and React administration workflows covering catalog and ordering, customer addresses, courier and payment integrations, refunds, account protection, PDF exports, barcode support, search, and automated PHPUnit coverage.',
    githubURL: '',
    previewURL: 'https://www.epharma.com.bd/',
    tools: ['Laravel', 'PHP', 'React', 'MySQL', 'Meilisearch', 'PHPUnit']
  },
  {
    id: 'nomadiccare',
    name: 'Nomadiccare',
    coverURL: '/assets/ncare.png',
    description:
      'A connected Australian healthcare suite spanning a React care-team portal, native Swift and Kotlin patient applications, and Firebase/Node.js services. Work includes care plans, health-task tracking, telehealth, documents, billing and notification integrations, web and mobile test automation, and release workflows.',
    githubURL: '',
    previewURL: 'https://nomadiccare.com.au/',
    tools: ['React', 'TypeScript', 'Swift', 'Kotlin', 'Node.js', 'Firebase', 'Playwright', 'Maestro']
  },
  {
    id: 'jobready',
    name: 'CodersTrust JobReady / JR-Ops',
    coverURL: '/assets/jobready.png',
    description:
      'Cloud migration, GitOps, observability, security, and evidence-gated load-testing work for a workforce learning platform. Led the AWS EKS to Vultr Kubernetes Engine migration, resulting in substantial cloud-cost reduction, and built k6 investigation packages with strict telemetry and validation gates for production capacity analysis.',
    githubURL: '',
    previewURL: 'https://www.jobready.global/',
    tools: ['Kubernetes', 'Terraform', 'FluxCD', 'Cloudflare', 'Prometheus', 'Grafana', 'k6']
  }
];

const additionalProjects = [
  {
    id: 'rickshaw-hunt',
    name: 'Great American Rickshaw Hunt',
    coverURL: '/assets/great-american-rickshaw-hunt-cover.png',
    description:
      'Bilingual English/Bangla QR scavenger-hunt PWA with leaderboard, rewards, moderation, RBAC, audit logging, optional GPS scans, and Playwright coverage.',
    githubURL: '',
    previewURL: 'https://freedom250treasurehunt.com/',
    tools: ['React', 'TypeScript', 'PostgreSQL', 'Playwright']
  },
  {
    id: 'orsfx',
    name: 'ORSFX',
    coverURL: '/assets/orsfx.png',
    description:
      'Trading CRM and monitoring platform integrated with MetaTrader 5 for user management, reporting, and operational workflows.',
    githubURL: '',
    previewURL: 'https://www.orsfx.com/',
    tools: ['React', 'ASP.NET Core', 'MSSQL']
  },
  {
    id: 'twtor',
    name: 'Twtor Learning Platform',
    coverURL: '/assets/twtor.png',
    description:
      'Learning platform and administration workflows for courses, class management, content delivery, and learner engagement.',
    githubURL: '',
    previewURL: 'https://twtor.xyz/',
    tools: ['Next.js', 'React', 'Laravel', 'MSSQL', 'Docker']
  },
  {
    id: 'file-my-visa',
    name: 'FileMyVisa',
    coverURL: '/assets/filemyvisa.png',
    description:
      'Guided immigration filing and administration platform with structured application, document, review, and customer-data workflows.',
    githubURL: '',
    previewURL: 'https://www.filemyvisa.com/',
    tools: ['Next.js', 'React', 'Node.js', 'MSSQL', 'Docker']
  },
  {
    id: 'loopstar',
    name: 'LoopStar Employee Recognition',
    coverURL: '/assets/loopstar.png',
    description:
      'Employee recognition and engagement platform backed by service-oriented application and data infrastructure.',
    githubURL: '',
    previewURL: 'https://loopstar.netlify.app/signin',
    tools: ['Angular', 'Spring Boot', 'PostgreSQL', 'Redis', 'Kafka']
  },
  {
    id: 'project-tracker',
    name: 'Project Management Application',
    coverURL: '/assets/projectmanagement.png',
    description:
      'Task-management interface with drag-and-drop status updates and predictable Redux Toolkit data flows.',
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
      title="Projects – Md. Raihanul Islam | Senior Software Engineer"
      description="Selected Senior Software Engineer projects across Laravel/PHP, React/TypeScript, React Native, healthcare, workforce systems, automated testing, Kubernetes, and production delivery."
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
