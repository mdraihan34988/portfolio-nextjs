import Link from 'next/link';

import Container from 'components/Container';

export default function About() {
  return (
    <Container
      title="About Md. Raihanul Islam – Senior Software Engineer"
      description="About Md. Raihanul Islam, a Senior Software Engineer focused on Laravel/PHP, React/TypeScript, system design, APIs, databases, testing, and production delivery."
    >
      <div className="mx-auto mb-16 flex w-full max-w-2xl flex-col items-start justify-center pt-4">
        <h1 className="text-xl font-bold tracking-tight text-black dark:text-white md:text-3xl">
          About Me
        </h1>

        <div className="prose mt-5 max-w-none dark:prose-dark">
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            Senior Software Engineer based in Dhaka, Bangladesh.
          </p>
          <p>
            I build and evolve production software across backend, frontend, mobile,
            data, testing, and cloud delivery. My strongest day-to-day stack is
            Laravel/PHP with React/TypeScript, supported by MySQL, REST APIs,
            automated tests, Docker, and Kubernetes.
          </p>
          <p>
            My work spans workforce monitoring, healthcare, eCommerce, SaaS, CRM,
            learning platforms, and payment integrations. I am most effective where
            a team needs someone to turn an unclear product problem into a maintainable
            solution: shaping architecture, reviewing code, coordinating delivery,
            improving test coverage, and supporting releases in production.
          </p>
          <p>
            Recent examples include the Field Monitor Expo/React Native application
            with its Laravel administration platform, epharma commerce workflows,
            the Nomadiccare healthcare suite, and the JobReady cloud migration and
            reliability work.
          </p>

          <h2>How I contribute</h2>
          <ul>
            <li>Translate business workflows into clear technical boundaries and APIs.</li>
            <li>Deliver full-stack features while protecting data integrity and maintainability.</li>
            <li>Use code review, automated tests, observability, and release checks to reduce risk.</li>
            <li>Mentor teammates and make technical decisions visible through documentation.</li>
          </ul>

          <p>
            See my <Link href="/experience"><a>experience</a></Link> and{' '}
            <Link href="/project"><a>selected projects</a></Link> for concrete examples.
          </p>
        </div>
      </div>
    </Container>
  );
}
