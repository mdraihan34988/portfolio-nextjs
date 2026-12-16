import { Suspense } from 'react';
import Image from 'next/future/image';
import Link from 'next/link';
import { FiCheckCircle, FiCloud, FiCode, FiDownload } from 'react-icons/fi';

import Container from '../components/Container';
import SkillSection from 'components/SkillSection';

export default function Home() {
  const currentCompanies = [
    {
      name: 'Line Reflection',
      logo: '/assets/line-reflection-mark.png',
      url: 'https://linereflection.com/',
      width: 42,
      height: 42
    },
    {
      name: 'Nomadiccare',
      logo: '/assets/nomadiccare-mark.png',
      url: 'https://nomadiccare.com.au/',
      width: 42,
      height: 42
    }
  ];

  const skills = [
    'Laravel',
    'PHP',
    'React.js',
    'TypeScript',
    'Next.js',
    'React Native',
    'Node.js',
    'MySQL',
    'PostgreSQL',
    'PHPUnit',
    'Playwright',
    'Docker',
    'Kubernetes',
    'GitHub Actions',
    'AWS'
  ].map((name) => ({ name, pinned: true }));

  const profileSignals = [
    {
      title: 'Full-Stack Product Engineering',
      icon: <FiCode className="h-5 w-5" />,
      body: 'Design and deliver maintainable Laravel/PHP backends and React/TypeScript interfaces for web and mobile products.'
    },
    {
      title: 'Quality & Test Automation',
      icon: <FiCheckCircle className="h-5 w-5" />,
      body: 'Build practical coverage with PHPUnit, Playwright, mobile tests, API contracts, and release-focused verification.'
    },
    {
      title: 'Cloud & Production Delivery',
      icon: <FiCloud className="h-5 w-5" />,
      body: 'Support reliable releases with Docker, Kubernetes, CI/CD, observability, security checks, and operational runbooks.'
    }
  ];

  return (
    <Suspense fallback={null}>
      <Container
        title="Md. Raihanul Islam – Lead Software Engineer"
        description="Lead Software Engineer portfolio featuring Field Monitor, epharma, Nomadiccare, and JobReady work across Laravel, PHP, React, TypeScript, mobile applications, test automation, and production delivery."
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col items-start justify-center border-gray-200 pb-16 pt-4 dark:border-gray-700">
          <div className="relative m-4 flex w-full justify-center">
            <Image
              alt="Md Raihanul Islam"
              height={176}
              width={176}
              src="/avatar.jpg"
              sizes="176px"
              priority
              className="rounded-full filter"
            />
          </div>

          <div className="w-full text-center">
            <h1 className="mb-1 text-3xl font-bold tracking-tight text-black dark:text-white md:text-5xl">
              Md. Raihanul Islam
            </h1>
            <p className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              Lead Software Engineer
            </p>
            <p className="mb-5 text-gray-600 dark:text-gray-300">
              Building production web, mobile, API, and cloud systems from
              Dhaka, Bangladesh.
            </p>

            <div className="mb-6 flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              {currentCompanies.map((company) => (
                <Link href={company.url} passHref key={company.name}>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[60px] w-full items-center justify-center gap-4 rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-800 shadow-sm transition hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800 sm:w-auto"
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

            <div className="mb-6 grid w-full gap-3 text-left md:grid-cols-3">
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

            <p className="mb-5 text-left leading-7 text-gray-600 dark:text-gray-300">
              I have 5+ years of experience shipping product software across
              workforce, healthcare, eCommerce, SaaS, and learning platforms.
              Recent work includes the Field Monitor mobile and admin platform,
              epharma, Nomadiccare, and CodersTrust JobReady. I use AI-assisted
              engineering workflows selectively, with human review, automated
              tests, security checks, and production verification remaining part
              of every delivery decision.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/Raihanul_Islam_Resume.pdf">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  <FiDownload className="h-5 w-5" />
                  Download CV
                </a>
              </Link>
              <Link href="/project">
                <a className="rounded-lg bg-gray-900 px-5 py-3 font-semibold text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200">
                  View selected projects
                </a>
              </Link>
              <Link href="/contact">
                <a className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-900 transition hover:bg-gray-100 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800">
                  Contact me
                </a>
              </Link>
            </div>
          </div>

          <div className="w-full pt-10 text-black">
            <SkillSection title="Core Technologies" skills={skills} />
          </div>
        </div>
      </Container>
    </Suspense>
  );
}
