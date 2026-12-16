import Link from 'next/link';

import Container from 'components/Container';

const lineReflectionRoles = [
  {
    title: 'Lead Software Engineer',
    dates: 'June 2024–Present',
    summary:
      'Lead solution planning and delivery across web, backend, mobile, testing, and production operations. Review code, mentor engineers, coordinate releases, and improve architecture and delivery practices across client products.'
  },
  {
    title: 'Software Engineer',
    dates: 'June 2022–June 2024',
    summary:
      'Delivered full-stack product features with Laravel/PHP, React/TypeScript, APIs, relational databases, payment and courier integrations, automated tests, and cloud deployment workflows.'
  },
  {
    title: 'Associate Software Engineer',
    dates: 'June 2021–June 2022',
    summary:
      'Built and maintained customer-facing applications and administration tools, collaborated on API and database changes, and strengthened release quality through testing and peer review.'
  },
  {
    title: 'Software Engineer Intern',
    dates: 'January 2021–May 2021',
    summary:
      'Contributed production-ready frontend and backend features while learning the team’s development, review, testing, and deployment practices.'
  }
];

export default function Experience() {
  return (
    <Container
      title="Experience – Md. Raihanul Islam | Lead Software Engineer"
      description="Lead Software Engineer experience across architecture, Laravel/PHP, React/TypeScript, APIs, mobile applications, automated testing, cloud delivery, and technical leadership."
    >
      <div className="mx-auto mb-16 flex w-full max-w-2xl flex-col items-start justify-center pt-4">
        <h1 className="mb-2 text-xl font-bold tracking-tight text-black dark:text-white md:text-3xl">
          Experience
        </h1>
        <p className="mb-6 leading-7 text-gray-600 dark:text-gray-300">
          A progression from hands-on feature delivery to technical leadership,
          with continued ownership across architecture, implementation, quality,
          and production operations.
        </p>

        <section className="w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 md:p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              <Link href="https://linereflection.com/">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600"
                >
                  Line Reflection LTD
                </a>
              </Link>
            </h2>
            <span className="text-sm font-semibold text-gray-500">
              Dhaka, Bangladesh
            </span>
          </div>

          <div className="mt-5 space-y-5">
            {lineReflectionRoles.map((role) => (
              <article
                key={role.title}
                className="border-l-2 border-blue-500 pl-4"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {role.title}
                  </h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {role.dates}
                  </span>
                </div>
                <p className="mt-2 leading-7 text-gray-600 dark:text-gray-300">
                  {role.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 md:p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              <Link href="https://nomadiccare.com.au/">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600"
                >
                  Nomadiccare
                </a>
              </Link>
            </h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              2024–Present
            </span>
          </div>
          <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">
            Senior Software Engineer — Remote, 2024–Present
          </h3>
          <p className="mt-2 leading-7 text-gray-600 dark:text-gray-300">
            Contribute across a connected healthcare suite spanning a React web
            portal, Swift and Kotlin mobile applications, Firebase/Node.js
            services, integrations, automated web and mobile tests, and release
            workflows.
          </p>
        </section>

        <section className="mt-6 w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 md:p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Teaching Assistant, AIUB
            </h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              September–December 2020
            </span>
          </div>
          <p className="mt-2 leading-7 text-gray-600 dark:text-gray-300">
            Supported Web Technologies and C# courses with demonstrations,
            documentation, practical exercises, and student guidance.
          </p>
        </section>
      </div>
    </Container>
  );
}
