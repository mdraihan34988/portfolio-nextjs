import Link from 'next/link';
import Image from 'next/future/image';

import Container from 'components/Container';
import avatar from 'public/avatar.jpg';
import avatarBW from 'public/avatar-bw.jpg';
import moment from 'moment';

export default function About() {
  return (
    <Container
      title="About Md. Raihanul Islam – Full Stack Software Engineer"
      description="Learn about Md. Raihanul Islam, an AI-augmented Software Developer, Test Engineer, and DevOps Engineer with experience in React, Next.js, Node.js, Laravel, Spring Boot, Firebase, mobile apps, Playwright, Maestro, k6, Kubernetes, healthcare software, SaaS, eCommerce, CRM, LMS, and payment integrations."
    >
      <div className="flex flex-col justify-center items-start max-w-2xl mx-auto mb-16 w-full pt-4">
        <h1 className="font-bold text-xl md:text-3xl tracking-tight text-black dark:text-white">
          About Me
        </h1>
        <div className="mb-8 prose dark:prose-dark px-6">
          <h3>Job Title</h3>
          <p>Md. Raihanul Islam, AI-augmented Software Developer, AI-augmented Test Engineer, AI-augmented DevOps Engineer, Senior Software Engineer at <b><Link target="_blank" href={"https://linereflection.com/"} passHref className='cursor-pointer'>Line Reflection LTD</Link></b>, and Senior Software Engineer at <b><Link target="_blank" href={"https://nomadiccare.com.au/"} passHref className='cursor-pointer'>Nomadiccare</Link></b> Remote</p>
          <h3>Bio</h3>
          <p>I am a full-stack software engineer focused on building scalable, maintainable, and user-friendly business systems, then verifying and operating them with practical automation. I have {moment().diff(moment("2021-06-01"), 'years')} years of professional industry experience and {moment().diff(moment("2019-06-01"), 'years')} years of hands-on software development experience across React, Next.js, Node.js, Laravel, Spring Boot, Firebase, MySQL, MSSQL, React Native / Expo, Swift, Kotlin, Docker, Kubernetes, and cloud deployment workflows.</p>
          <p>At Line Reflection LTD, I lead development for production applications across SaaS, eCommerce, CRM, LMS, finance, healthcare, workforce, and payment-enabled platforms. Recent work includes AI-augmented DevOps for CodersTrust JobReady and JRV (AWS EKS to Vultr VKE migration, Terraform, FluxCD/GitOps, Cloudflare, Vault, Velero, Prometheus/Grafana/Loki, Trivy/Kyverno, and K8sGPT), JR-Ops k6 load testing, NBR Operator Attendance, Great American Rickshaw Hunt, and epharma. At Nomadiccare, I work as a Senior Software Engineer on connected healthcare products across web, iOS, Android, and Firebase Cloud Functions, applying AI-augmented development with Claude Code plus Playwright and Maestro test automation.</p>
          <h3>Core Skillset</h3>
          <p>React.js, Next.js, JavaScript, TypeScript, Node.js, Express.js, Laravel, PHP, Spring Boot, ASP.NET Core, NestJS, Angular, REST API, MySQL, MSSQL, PostgreSQL, MongoDB, Firebase/Firestore, Redis, Kafka, Docker, AWS, Google Cloud Run, Kubernetes, Vultr VKE, Terraform, FluxCD/GitOps, Cloudflare, Tailwind CSS, Bootstrap, Swift, Kotlin, React Native / Expo, payment gateways, healthcare workflows, SaaS architecture, eCommerce platforms, CRM systems, LMS products, admin dashboards, and mobile-first workflows.</p>
          <h3>AI & Automation Tools</h3>
          <p>Claude Code, Codex, Cursor, Minimax, OpenCode, Goose, K8sGPT, Playwright, Maestro, k6, PHPUnit, Node test runner, Swagger/OpenAPI, Firebase deployment workflows, Prometheus, Grafana, Loki, Trivy, Kyverno, and Velero — applied across production feature delivery, infrastructure operations, Kubernetes migration, authenticated load testing, web E2E testing, mobile E2E testing, API verification, and operational evidence capture.</p>
          {/* <h3>Education</h3>
          <ul>
            <li>
              Graduated from <b>American International University-Bangladesh (AIUB)</b> with a <b>B.Sc in
              Computer Science and Engineering (2017-2021)</b>
            </li>
            <li>
              Higher Secondary School Certificate (HSC) from <b>Metropolitan College</b> with <b>Science Background (2014-2016)</b>
            </li>
            <li>
              Secondary School Certificate (SSC) from <b>Adarsha School Narayanganj</b> with a <b>Science Background (2012-2014)</b>
            </li>
          </ul> */}
          {/* <h2>Headshots</h2> */}
          {/* <div className="flex space-x-8">
            <a href="/avatar.jpg">
              <Image
                alt="Raihanul Islam headshot"
                width={400}
                quality={100}
                src={avatar}
                className="rounded-md"
              />
            </a>
            <a href="/avatar-bw.jpg">
              <Image
                alt="Raihanul Islam headshot"
                width={400}
                quality={100}
                src={avatarBW}
                className="rounded-md"
              />
            </a>
          </div> */}
          
          {/* <h2>Contact Me</h2>
          <ul>
            <li>
              Phone: +880-17800-34452
            </li>
            <li>
              Email: <a href="mailto:mdraihanulislam716@gmail.com">mdraihanulislam716@gmail.com</a>
            </li>
          </ul> */}
          <h3>Personal Information</h3>
          <ul className="flex gap-6 flex-col md:flex-row about-ul ">
            <li className=" w-full md:w-1/2"><span className="font-bold">Work : </span>Senior Software Engineer</li>
            <li className=" w-full md:w-1/2"><span className="font-bold">Freelance : </span>Available</li>
          </ul>
          <ul className="flex gap-6 flex-col md:flex-row about-ul">
            <li className=" w-full md:w-1/2"><span className="font-bold">Birthday : </span>27 January 1998 </li>
            <li className=" w-full md:w-1/2"><span className="font-bold">Age : </span>{moment().diff('1998-01-27', 'years')}</li>
          </ul>
          <ul className="flex gap-6 flex-col md:flex-row about-ul">
            <li className=" w-full md:w-1/2"><span className="font-bold">City : </span>Dhaka</li>
            <li className=" w-full md:w-1/2"><span className="font-bold">Country : </span>Bangladesh</li>
          </ul>
          <ul className="flex gap-6 flex-col md:flex-row about-ul">
            <li className=" w-full md:w-1/2"><span className="font-bold">Height : </span>5<sup>'</sup>4<sup>"</sup></li>
            <li className=" w-full md:w-1/2"><span className="font-bold">Weight : </span>72kg</li>
          </ul>
          <ul className="flex gap-6 flex-col md:flex-row about-ul">
            <li className=" w-full md:w-1/2"><span className="font-bold">Blood Group : </span>O<sup>+</sup></li>
            <li className=" w-full md:w-1/2"><span className="font-bold">Religion : </span>Islam</li>
          </ul>
          <ul className="flex gap-6 flex-col md:flex-row about-ul">
            <li className=" w-full md:w-1/2"><span className="font-bold">Gender : </span>Male</li>
            <li className=" w-full md:w-1/2"><span className="font-bold">Language : </span>Bangla, English</li>
          </ul>
          {/* <ul className="flex gap-6 flex-col md:flex-row">
            <li className=" w-full"><span className="font-bold">Degree : </span>BSc. in Computer Science and Engineering</li>
          </ul> */}
          
        </div>
      </div>
    </Container>
  );
}
