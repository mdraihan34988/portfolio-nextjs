import Container from 'components/Container';
import PostCard from 'components/PostCard';
import { FaCheckCircle, FaCloud, FaCode, FaServer } from 'react-icons/fa';

const services = [
  {
    title: 'Application Architecture & Full-Stack Delivery',
    text: 'Shape maintainable application boundaries and deliver Laravel/PHP backends with React/TypeScript web experiences and mobile integrations.',
    icon: <FaCode className="h-9 w-9" />,
    gradient: 'from-[#D8B4FE] to-[#818CF8]'
  },
  {
    title: 'API, Data & Integration Engineering',
    text: 'Design REST APIs, relational data models, background workflows, authentication, payments, external integrations, and operational administration tools.',
    icon: <FaServer className="h-9 w-9" />,
    gradient: 'from-[#6EE7B7] via-[#3B82F6] to-[#9333EA]'
  },
  {
    title: 'Test Automation & Release Quality',
    text: 'Improve delivery confidence with PHPUnit, Playwright, mobile and API tests, contract documentation, code review, and focused regression coverage.',
    icon: <FaCheckCircle className="h-9 w-9" />,
    gradient: 'from-[#14B8A6] to-[#2563EB]'
  },
  {
    title: 'Cloud Delivery & Reliability',
    text: 'Support Docker and Kubernetes releases with CI/CD, observability, security checks, backup readiness, performance investigation, and clear runbooks.',
    icon: <FaCloud className="h-9 w-9" />,
    gradient: 'from-[#64748B] to-[#0EA5E9]'
  }
];

export default function Service() {
  return (
    <Container
      title="Services – Md. Raihanul Islam | Lead Software Engineer"
      description="Senior software engineering services spanning application architecture, full-stack delivery, APIs and data, test automation, cloud delivery, and production reliability."
    >
      <div className="mx-auto mb-16 flex w-full max-w-2xl flex-col items-start justify-center pt-4">
        <h1 className="mb-3 text-xl font-bold tracking-tight text-black dark:text-white md:text-3xl">
          Engineering Services
        </h1>
        <p className="mb-6 leading-7 text-gray-600 dark:text-gray-300">
          End-to-end engineering support focused on product outcomes,
          maintainability, release confidence, and reliable production
          operation.
        </p>
        <div className="grid w-full gap-5 md:grid-cols-2">
          {services.map((service) => (
            <PostCard
              key={service.title}
              title={service.title}
              slug="project"
              gradient={service.gradient}
              text={<p>{service.text}</p>}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
