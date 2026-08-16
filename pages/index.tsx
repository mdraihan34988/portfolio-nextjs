import { Suspense } from 'react';
import Image from 'next/future/image';
import Link from 'next/link';

import Container from '../components/Container';
import BlogPostCard from '../components/BlogPostCard';
import Subscribe from '../components/Subscribe';
import VideoCard from '../components/VideoCard';
import { FiCheckCircle, FiCloud, FiCode, FiDownload } from "react-icons/fi";
import SkillSection from 'components/SkillSection';
import moment from 'moment';

export default function Home() {
  const currentCompanies = [
    {
      name: 'Line Reflection',
      logo: '/assets/line-reflection-mark.png',
      url: 'https://linereflection.com/',
      width: 42,
      height: 42,
    },
    {
      name: 'Nomadiccare',
      logo: '/assets/nomadiccare-mark.png',
      url: 'https://nomadiccare.com.au/',
      width: 42,
      height: 42,
    },
  ];

  const skills = [
    {
      name: "React.js",
      level: 90,
      pinned: true,
    },
    {
      name: "Next.js",
      level: 90,
      pinned: true,
    },
    {
      name: "JavaScript",
      level: 90,
      pinned: true,
    },
    {
      name: "TypeScript",
      level: 80,
      pinned: true,
    },
    {
      name: "Node.js",
      level: 85,
      pinned: true,
    },
    // {
    //   name: "Express.js",
    //   level: 80,
    //   pinned: true,
    // },
    {
      name: "PHP",
      level: 85,
      pinned: true,
    },
    // {
    //   name: "Java",
    //   level: 75,
    //   pinned: true,
    // },
    // {
    //   name: "Kotlin",
    //   level: 75,
    //   pinned: true,
    // },
    // {
    //   name: "Swift",
    //   level: 70,
    //   pinned: true,
    // },
    // {
    //   name: "Angular",
    //   level: 75,
    //   pinned: true,
    // },
    // {
    //   name: "NestJS",
    //   level: 75,
    //   pinned: true,
    // },
    {
      name: "ASP.NET Core",
      level: 75,
      pinned: true,
    },
    {
      name: "Laravel",
      level: 85,
      pinned: true,
    },
    {
      name: "Spring Boot",
      level: 80,
      pinned: true,
    },
    {
      name: "MySQL",
      level: 85,
      pinned: true,
    },
    {
      name: "MSSQL",
      level: 80,
      pinned: true,
    },
    // {
    //   name: "PostgreSQL",
    //   level: 75,
    //   pinned: true,
    // },
    // {
    //   name: "MongoDB",
    //   level: 75,
    //   pinned: true,
    // },
    {
      name: "Firebase",
      level: 80,
      pinned: true,
    },
    {
      name: "Swift",
      level: 75,
      pinned: true,
    },
    {
      name: "Kotlin",
      level: 75,
      pinned: true,
    },
    {
      name: "React Native",
      level: 75,
      pinned: true,
    },
    {
      name: "AWS",
      level: 75,
      pinned: true,
    },
    {
      name: "Google Cloud Run",
      level: 75,
      pinned: true,
    },
    {
      name: "Docker",
      level: 75,
      pinned: true,
    },
    {
      name: "Kubernetes",
      level: 70,
      pinned: true,
    },
    {
      name: "Terraform",
      level: 70,
      pinned: true,
    },
    {
      name: "GitHub Actions",
      level: 75,
      pinned: true,
    },
    {
      name: "Redis",
      level: 70,
      pinned: true,
    },
    {
      name: "Tailwind CSS",
      level: 90,
      pinned: true,
    },
    {
      name: "Bootstrap",
      level: 85,
      pinned: true,
    },
    // {
    //   name: "Redux Toolkit",
    //   level: 85,
    //   pinned: true,
    // },
    // {
    //   name: "HTML",
    //   level: 95,
    //   pinned: true,
    // },
    // {
    //   name: "CSS",
    //   level: 95,
    //   pinned: true,
    // },
    // {
    //   name: "Git",
    //   level: 95,
    //   pinned: true,
    // },
  ]

  const aiTools = [
    { name: "Claude", pinned: true },
    { name: "Codex", pinned: true },
    { name: "Minimax", pinned: true },
    { name: "OpenCode", pinned: true },
    { name: "K8sGPT", pinned: true },
    { name: "k6", pinned: true },
    { name: "Goose", pinned: true },
    { name: "Playwright", pinned: true },
    { name: "Maestro", pinned: true },
    { name: "Cursor", pinned: true },
  ]

  const profileSignals = [
    {
      title: "AI-Augmented Software Developer",
      icon: <FiCode className="h-5 w-5" />,
      body: "Build production web, mobile, backend, and Firebase systems using React, Next.js, Laravel, Spring Boot, Swift, Kotlin, React Native, and AI-assisted implementation workflows."
    },
    {
      title: "AI-Augmented Test Engineer",
      icon: <FiCheckCircle className="h-5 w-5" />,
      body: "Design automated coverage with Playwright, Maestro, k6, PHPUnit, Node test suites, Swagger/OpenAPI checks, and production-safe verification gates."
    },
    {
      title: "AI-Augmented DevOps",
      icon: <FiCloud className="h-5 w-5" />,
      body: "Operate Kubernetes and cloud delivery with Terraform, FluxCD/GitOps, Cloudflare, Vault, Velero, Prometheus, Grafana, Loki, Trivy, Kyverno, Codex, Claude, and K8sGPT."
    }
  ];

  return (
    <Suspense fallback={null}>
      <Container
        title="Md. Raihanul Islam – AI-Augmented Software Developer, Test Engineer & DevOps"
        description="Portfolio of Md. Raihanul Islam, AI-augmented Software Developer, Test Engineer, and DevOps Engineer. Recent work includes Nomadiccare, JobReady/JR-Ops, NBR, Great American Rickshaw Hunt, and epharma across React, Laravel, Firebase, mobile apps, test automation, Kubernetes, and cloud operations."
      >
        <div className="flex flex-col justify-center items-start max-w-2xl border-gray-200 dark:border-gray-700 mx-auto pb-16 pt-4">
          <div className="flex w-[100%] sm:w-[100%] m-4 relative justify-center">
                <Image
                  alt="Md Raihanul Islam"
                  height={176}
                  width={176}
                  src="/avatar.jpg"
                  sizes="30vw"
                  priority
                  className="rounded-full filter"
                />
            </div>
          <div className="flex flex-col-reverse sm:flex-row items-start pt-4">
            <div className="flex flex-col" style={{textAlign: "center"}}>
              <h1 className="font-bold text-3xl md:text-5xl tracking-tight mb-1 text-black dark:text-white" >
                Md. Raihanul Islam
              </h1>
              <h2 className="text-gray-700 dark:text-gray-200 mb-4 leading-7">
                <span className="block">
                  Senior Software Engineer at{' '}
                  <Link href="https://linereflection.com/" passHref>
                    <a target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-blue-600 dark:hover:text-blue-400">
                      Line Reflection LTD
                    </a>
                  </Link>
                </span>
                <span className="block">
                  Senior Software Engineer at{' '}
                  <Link href="https://nomadiccare.com.au/" passHref>
                    <a target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-blue-600 dark:hover:text-blue-400">
                      Nomadiccare
                    </a>
                  </Link>
                  {' '}Remote
                </span>
                <span className="mt-2 block font-semibold text-gray-900 dark:text-white">
                  AI-Augmented Software Developer | AI-Augmented Test Engineer | AI-Augmented DevOps Engineer
                </span>
              </h2>
              <div className="mb-5 flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
                {currentCompanies.map((company) => (
                  <Link href={company.url} passHref key={company.name}>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[64px] w-full max-w-[405px] items-center justify-center gap-5 rounded-xl border border-gray-200 bg-white px-6 py-4 text-xl font-semibold text-gray-800 shadow-md transition-all hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800 sm:w-auto"
                    >
                      <Image
                        alt={`${company.name} logo`}
                        height={company.height}
                        width={company.width}
                        src={company.logo}
                        sizes={`${company.width}px`}
                        className="object-contain"
                      />
                      <span>{company.name}</span>
                    </a>
                  </Link>
                ))}
              </div>
              <div className="mb-5 grid w-full gap-3 text-left md:grid-cols-3">
                {profileSignals.map((signal) => (
                  <div
                    key={signal.title}
                    className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900"
                  >
                    <div className="mb-2 flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
                      {signal.icon}
                      <span>{signal.title}</span>
                    </div>
                    <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
                      {signal.body}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4 text-justify	">
              I am a full-stack engineer with {moment().diff(moment("2019-06-01"), 'years')} years of hands-on experience shipping production web, mobile, SaaS, healthcare, eCommerce, workforce, CRM, LMS, and payment-driven systems. My recent work includes the Nomadiccare healthcare web/iOS/Android suite, CodersTrust JobReady Kubernetes migration and JR-Ops k6 load testing, NBR operator attendance mobile/admin platform, Great American Rickshaw Hunt bilingual QR PWA, and epharma healthcare commerce. I use AI tools deliberately across architecture, coding, test automation, DevOps analysis, documentation, and verification so delivery is faster, but still grounded in maintainable engineering.              </p>
              <div className="flex gap-6 flex-col md:flex-row">
              <Link href={`/Raihanul_Islam_Resume.pdf`} >
              <a
                target="_blank"
                className=
                  'transform hover:scale-[1.01] transition-all rounded-xl text-gray-900 dark:text-gray-100 bg-gradient-to-r p-1 from-[#D8B4FE] to-[#818CF8]'
              >
                <div className="flex bg-white dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg p-2 justify-center items-center">
                <FiDownload /> <p className="px-1">Download PDF Resume</p>
                  {/* <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      className="h-6 w-6 ml-1"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.5 12h-15m11.667-4l3.333 4-3.333-4zm3.333 4l-3.333 4 3.333-4z"
                      />
                    </svg> */}
                </div>
              </a>
            </Link>
            {/* <Link href={`/Raihanul_Islam_AI_Augmented_Resume.docx`} >
              <a
                target="_blank"
                className=
                  'transform hover:scale-[1.01] transition-all rounded-xl text-gray-900 dark:text-gray-100 bg-gradient-to-r p-1 from-[#FDE68A] via-[#FCA5A5] to-[#FECACA]'
              >
                <div className="flex bg-white dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg p-2 justify-center items-center">
                  <FiDownload /> <p className="px-1">Download DOCX Resume</p>
                </div>
              </a>
            </Link> */}
            <Link href={`/contact`}>
              <a
                className=
                  'transform hover:scale-[1.01] transition-all rounded-xl text-gray-900 dark:text-gray-100 bg-gradient-to-r p-1 from-[#6EE7B7] via-[#3B82F6] to-[#9333EA]'
              >
                <div className="flex bg-white hover:bg-gray-200 dark:hover:bg-gray-800 dark:bg-gray-900 rounded-lg p-2 justify-center">
                  Hire Me <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      className="h-6 w-6 ml-1"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.5 12h-15m11.667-4l3.333 4-3.333-4zm3.333 4l-3.333 4 3.333-4z"
                      />
                    </svg>
                </div>
              </a>
            </Link>
            </div>
            </div>
          </div>

          {/* <h3 className="font-bold text-2xl md:text-4xl tracking-tight mb-6 text-black dark:text-white">
            Featured Posts
          </h3>
          <div className="flex gap-6 flex-col md:flex-row">
            <BlogPostCard
              title="Everything I Know About Style Guides, Design Systems, and Component Libraries"
              slug="style-guides-component-libraries-design-systems"
              gradient="from-[#D8B4FE] to-[#818CF8]"
            />
            <BlogPostCard
              title="Rust Is The Future of JavaScript Infrastructure"
              slug="rust"
              gradient="from-[#6EE7B7] via-[#3B82F6] to-[#9333EA]"
            />
            <BlogPostCard
              title="Past, Present, and Future of React State Management"
              slug="react-state-management"
              gradient="from-[#FDE68A] via-[#FCA5A5] to-[#FECACA]"
            />
          </div>
          <Link href="/blog">
            <a className="flex mt-8 text-gray-600 dark:text-gray-400 leading-7 rounded-lg hover:text-gray-800 dark:hover:text-gray-200 transition-all h-6">
              Read all posts
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="h-6 w-6 ml-1"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.5 12h-15m11.667-4l3.333 4-3.333-4zm3.333 4l-3.333 4 3.333-4z"
                />
              </svg>
            </a>
          </Link>

          <h3 className="font-bold text-2xl md:text-4xl tracking-tight mb-4 mt-16 text-black dark:text-white">
            Learn React & Next.js
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Build and deploy a modern SaaS application using the most popular
            open-source software. This course is 12 hours long and is completely
            live streamed.
          </p>
          <VideoCard
            index="01"
            href="https://www.youtube.com/watch?v=MxR5I5_hOKk&list=PL6bwFJ82M6FXgctyoWXqj7H0GK8_YIeF1&index=2"
            length="1:02:45"
            title="Introduction to React 2025"
          />
          <VideoCard
            index="02"
            href="https://www.youtube.com/watch?v=AGl52moyISU&list=PL6bwFJ82M6FXgctyoWXqj7H0GK8_YIeF1&index=3"
            length="54:22"
            title="Firestore, Chakra UI, Absolute Imports"
          />
          <VideoCard
            index="03"
            href="https://www.youtube.com/watch?v=3g6-v3_BNbM&list=PL6bwFJ82M6FXgctyoWXqj7H0GK8_YIeF1&index=4"
            length="1:08:30"
            title="Designing & Building the Dashboard"
          />
          <VideoCard
            index="04"
            href="https://www.youtube.com/watch?v=u8iv_yhSRI8&list=PL6bwFJ82M6FXgctyoWXqj7H0GK8_YIeF1&index=5"
            length="1:13:45"
            title="Firebase Admin with Next.js + SWR"
          />
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.youtube.com/playlist?list=PL6bwFJ82M6FXgctyoWXqj7H0GK8_YIeF1"
            className="flex mt-8 text-gray-600 dark:text-gray-400 leading-7 rounded-lg hover:text-gray-800 dark:hover:text-gray-200 transition-all h-6"
          >
            Watch all videos
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="h-6 w-6 ml-1"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.5 12h-15m11.667-4l3.333 4-3.333-4zm3.333 4l-3.333 4 3.333-4z"
              />
            </svg>
          </a>
          <span className="h-16" />
          <Subscribe /> */}
           <div className="pt-4 text-black">
              <SkillSection skills={skills} />
              <SkillSection title="AI & Automation Tools" skills={aiTools} />
              {/* <BlogsSection blogs={blogs} />
              <Contact /> */}
            </div>
        </div>
       
      </Container>
    </Suspense>
  );
}
