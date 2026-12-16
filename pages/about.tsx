import Link from 'next/link';

import Container from 'components/Container';

export default function About() {
  return (
    <Container
      title="About Md. Raihanul Islam – Lead Software Engineer"
      description="About Md. Raihanul Islam, a Lead Software Engineer focused on Laravel/PHP, React/TypeScript, system design, APIs, databases, testing, and production delivery."
    >
      <div className="mx-auto mb-16 flex w-full max-w-2xl flex-col items-start justify-center pt-4">
        <h1 className="text-xl font-bold tracking-tight text-black dark:text-white md:text-3xl">
          About Me
        </h1>

        <div className="prose mt-5 max-w-none dark:prose-dark">
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            Lead Software Engineer based in Dhaka, Bangladesh.
          </p>
          <p>
            I build and evolve production software across backend, frontend,
            mobile, data, testing, and cloud delivery. My strongest day-to-day
            stack is Laravel/PHP with React/TypeScript, supported by MySQL, REST
            APIs, automated tests, Docker, and Kubernetes.
          </p>
          <p>
            My work spans workforce monitoring, healthcare, eCommerce, SaaS,
            CRM, learning platforms, and payment integrations. I am most
            effective where a team needs someone to turn an unclear product
            problem into a maintainable solution: shaping architecture,
            reviewing code, coordinating delivery, improving test coverage, and
            supporting releases in production.
          </p>
          <p>
            Recent examples include AI Trading Silkroute’s cited English/Bangla
            knowledge automation, Talent Hunt Marketplace’s accessible dialogs
            and keyboard navigation, PDBF legacy ASP.NET/Oracle payroll and
            loan-interest enhancements with system audit support, and Master
            Data Management upload validation and reviewer workflows. Other work
            includes the Field Monitor Expo/React Native application with its
            Laravel administration platform, epharma commerce workflows, the
            Nomadiccare healthcare suite, and the JobReady cloud migration and
            reliability work.
          </p>

          <h2>Skills & Technologies</h2>
          <dl className="not-prose space-y-3">
            <div>
              <dt className="font-semibold text-gray-900 dark:text-white">
                Web &amp; UI
              </dt>
              <dd className="mt-1 leading-7 text-gray-600 dark:text-gray-300">
                React, Next.js, TypeScript, JavaScript, Angular, Redux
                Toolkit/RTK Query, Tailwind CSS, Bootstrap, Blade, Figma-to-code
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-900 dark:text-white">
                Backend
              </dt>
              <dd className="mt-1 leading-7 text-gray-600 dark:text-gray-300">
                PHP/Laravel, Node.js/Express/NestJS, Python/Django, Java/Spring
                Boot, C#/ASP.NET Core, REST APIs
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-900 dark:text-white">
                Mobile
              </dt>
              <dd className="mt-1 leading-7 text-gray-600 dark:text-gray-300">
                Swift, Kotlin, React Native, Expo; offline synchronization and
                secure device storage
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-900 dark:text-white">
                Data &amp; legacy
              </dt>
              <dd className="mt-1 leading-7 text-gray-600 dark:text-gray-300">
                MySQL, PostgreSQL, MSSQL, Oracle SQL/PLSQL, MongoDB,
                Firebase/Firestore, Redis, Kafka; ASP.NET Web Forms, Crystal
                Reports, Excel, Toad
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-900 dark:text-white">
                Testing
              </dt>
              <dd className="mt-1 leading-7 text-gray-600 dark:text-gray-300">
                Playwright, PHPUnit, Maestro, k6, Node test runner,
                Swagger/OpenAPI, Postman, Firebase emulators
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-900 dark:text-white">
                Cloud &amp; operations
              </dt>
              <dd className="mt-1 leading-7 text-gray-600 dark:text-gray-300">
                Docker, Kubernetes/Vultr VKE, AWS, Google Cloud Run, Terraform,
                FluxCD, GitHub Actions, Cloudflare, Prometheus, Grafana, Loki,
                Vault/External Secrets, Velero, Trivy, Kyverno
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-900 dark:text-white">
                AI &amp; automation
              </dt>
              <dd className="mt-1 leading-7 text-gray-600 dark:text-gray-300">
                n8n, Ollama, pgvector; Codex, Claude Code, Cursor, K8sGPT,
                Goose, Minimax, OpenCode
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-900 dark:text-white">
                Integrations
              </dt>
              <dd className="mt-1 leading-7 text-gray-600 dark:text-gray-300">
                Stripe, bKash, Nagad, UCB, Pathao, Twilio/SMS, HealthEngine,
                Google Drive/Calendar APIs, Zoom SDK, Algolia, Meilisearch
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-gray-900 dark:text-white">
                Languages
              </dt>
              <dd className="mt-1 leading-7 text-gray-600 dark:text-gray-300">
                English and Bangla
              </dd>
            </div>
          </dl>

          <h2>How I contribute</h2>
          <ul>
            <li>
              Translate business workflows into clear technical boundaries and
              APIs.
            </li>
            <li>
              Deliver full-stack features while protecting data integrity and
              maintainability.
            </li>
            <li>
              Use code review, automated tests, observability, and release
              checks to reduce risk.
            </li>
            <li>
              Mentor teammates and make technical decisions visible through
              documentation.
            </li>
          </ul>

          <p>
            See my{' '}
            <Link href="/experience">
              <a>experience</a>
            </Link>{' '}
            and{' '}
            <Link href="/project">
              <a>selected projects</a>
            </Link>{' '}
            for concrete examples.
          </p>
        </div>
      </div>
    </Container>
  );
}
