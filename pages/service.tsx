import Link from 'next/link';
import Image from 'next/future/image';

import Container from 'components/Container';
import PostCard from 'components/PostCard';

import { FaCheckCircle, FaCloud, FaPaintBrush, FaMobile, FaWordpress, FaCode, FaDesktop, FaServer, FaBrain, FaRobot } from "react-icons/fa";

export default function Service() {
  return (
    <Container
        title="Services – Md. Raihanul Islam | AI-Augmented Development, Testing & DevOps"
        description="AI-augmented software development, test engineering, DevOps, backend, frontend, mobile, Laravel, React, Kubernetes, Playwright, Maestro, and k6 services by Md. Raihanul Islam."
    >
        <div className="flex flex-col justify-center items-start max-w-2xl mx-auto mb-16 w-full pt-4">
            <div className="section-title flex flex-col justify-center items-start max-w-2xl mx-auto mb-16 w-full">
                <h3 className="mb-4 font-bold text-xl md:text-3xl tracking-tight text-black dark:text-white">Service</h3>
                <div className="flex gap-6 flex-col md:flex-row">
                    <PostCard
                        title="Back End Development (API)"
                        slug="project"
                        gradient="from-[#D8B4FE] to-[#818CF8]"
                        text = {<div dangerouslySetInnerHTML={{ __html: "I can build Web site application by using <b>nodeJS, asp.net(c#), php</b> for back end (API)." }}></div>}
                        icon = {<FaCode className="h-9 w-9"/>}
                    />
                    <PostCard
                        title="Front End Development"
                        slug="project"
                        gradient="from-[#6EE7B7] via-[#3B82F6] to-[#9333EA]"
                        text = {<div dangerouslySetInnerHTML={{ __html: "I can build Web site application by using <b>reactJS, nextJS, php</b> for back end." }}></div>}
                        icon = {<FaPaintBrush className="h-9 w-9"/>}
                    />
                      
                    {/* <PostCard
                        title="Past, Present, and Future of React State Management"
                        slug="react-state-management"
                        gradient="from-[#FDE68A] via-[#FCA5A5] to-[#FECACA]"
                        text = "I can build Web application by using NODE js for back end"
                    /> */}
                </div>
                <div className="flex gap-6 flex-col md:flex-row pt-4">
                     <PostCard
                        title="Desktop Application Development"
                        slug="project"
                        gradient="from-[#6EE7B7] via-[#3B82F6] to-[#9333EA]"
                        text = {<div dangerouslySetInnerHTML={{ __html: "I can build Desktop based software by using <b>c#</b> with UI" }}></div>}
                        icon = {<FaDesktop className="h-9 w-9"/>}
                    />
                    <PostCard
                        title="Website Design"
                        slug="project"
                        gradient="from-[#D8B4FE] to-[#818CF8]"
                        text = {<div dangerouslySetInnerHTML={{ __html: "I can build responsive website UI using <b>html, css, tailwind css, bootstrap</b> with UI" }}></div>}
                        icon = {<FaMobile className="h-9 w-9"/>}
                    />
                    
                      
                    {/* <PostCard
                        title="Past, Present, and Future of React State Management"
                        slug="react-state-management"
                        gradient="from-[#FDE68A] via-[#FCA5A5] to-[#FECACA]"
                        text = "I can build Web application by using NODE js for back end"
                    /> */}
                </div>
                <div className="flex gap-6 flex-col md:flex-row pt-4">
                <PostCard
                        title="Headless CMS"
                        slug="project"
                        gradient="from-[#D8B4FE] to-[#818CF8]"
                        text = {<div dangerouslySetInnerHTML={{ __html: "I can build application using Headless CMS <b>Strapi</b> " }}></div>}
                        icon = {<FaCode className="h-9 w-9"/>}
                    />
                    
                    <PostCard
                        title="Wordpress Application"
                        slug="project"
                        gradient="from-[#6EE7B7] via-[#3B82F6] to-[#9333EA]"
                        text = {<div dangerouslySetInnerHTML={{ __html: "I can customize a wordpress theme and also design from scratch" }}></div>}
                        icon = {<FaWordpress className="h-9 w-9"/>}
                    />
                   
                      
                    {/* <PostCard
                        title="Past, Present, and Future of React State Management"
                        slug="react-state-management"
                        gradient="from-[#FDE68A] via-[#FCA5A5] to-[#FECACA]"
                        text = "I can build Web application by using NODE js for back end"
                    /> */}
                </div>
                <div className="flex gap-6 flex-col md:flex-row pt-4">
                <PostCard
                        title="Google Cloud Run and Storage"
                        slug="project"
                        gradient="from-[#D8B4FE] to-[#818CF8]"
                        text = {<div dangerouslySetInnerHTML={{ __html: "I can deploy reactjs, nextjs and nodejs application into google cloud run and stored application files into cloud storage" }}></div>}
                        icon = {<FaCloud className="h-9 w-9"/>}
                    />
                    
                    <PostCard
                        title="Docker Container"
                        slug="project"
                        gradient="from-[#6EE7B7] via-[#3B82F6] to-[#9333EA]"
                        text = {<div dangerouslySetInnerHTML={{ __html: "I can dockerize reactjs, nextjs, php and nodejs application and deploy the dockerize container into cloud run." }}></div>}
                        icon = {<FaServer className="h-9 w-9"/>}
                    />
                   
                      
                    {/* <PostCard
                        title="Past, Present, and Future of React State Management"
                        slug="react-state-management"
                        gradient="from-[#FDE68A] via-[#FCA5A5] to-[#FECACA]"
                        text = "I can build Web application by using NODE js for back end"
                    /> */}
                </div>

                <div className="flex gap-6 flex-col md:flex-row pt-4">
                <PostCard
                        title="Mobile Application"
                        slug="project"
                        gradient="from-[#D8B4FE] to-[#818CF8]"
                        text = {<div dangerouslySetInnerHTML={{ __html: "I can develop mobile application using react native." }}></div>}
                        icon = {<FaMobile className="h-9 w-9"/>}
                    />

                    <PostCard
                        title="MSSQL MYSQL MongoDB"
                        slug="project"
                        gradient="from-[#6EE7B7] via-[#3B82F6] to-[#9333EA]"
                        text = {<div dangerouslySetInnerHTML={{ __html: "I can use mssql, mysql or mongodb for develop any application." }}></div>}
                        icon = {<FaServer className="h-9 w-9"/>}
                    />
                </div>

                <div className="flex gap-6 flex-col md:flex-row pt-4">
                    <PostCard
                        title="AI Augmented Software Development"
                        slug="project"
                        gradient="from-[#D97757] to-[#F59E0B]"
                        text={<div dangerouslySetInnerHTML={{ __html: "I use AI-augmented workflows with <b>Claude Code, Codex, Cursor, Goose, Minimax, and OpenCode</b> to accelerate architecture, implementation, refactoring, documentation, and production-grade web/mobile feature delivery." }}></div>}
                        icon={<FaBrain className="h-9 w-9 text-[#D97757]"/>}
                    />
                    <PostCard
                        title="AI Augmented Test Engineering"
                        slug="project"
                        gradient="from-[#14B8A6] to-[#2563EB]"
                        text={<div dangerouslySetInnerHTML={{ __html: "I design practical automated testing with <b>Playwright</b> for web E2E, <b>Maestro</b> for iOS/Android E2E, <b>k6</b> for authenticated load testing, and <b>PHPUnit / Node tests</b> for backend and mobile workflows." }}></div>}
                        icon={<FaCheckCircle className="h-9 w-9 text-[#14B8A6]"/>}
                    />
                </div>

                <div className="flex gap-6 flex-col md:flex-row pt-4">
                    <PostCard
                        title="AI Augmented DevOps"
                        slug="project"
                        gradient="from-[#6366F1] to-[#8B5CF6]"
                        text={<div dangerouslySetInnerHTML={{ __html: "I apply AI tools (<b>Claude, Codex, K8sGPT</b>) alongside <b>Kubernetes, Terraform, FluxCD/GitOps, Cloudflare, Vault, Velero, Prometheus, Grafana, Loki, Trivy, and Kyverno</b> to run cloud-native infrastructure and evidence-based operations." }}></div>}
                        icon={<FaRobot className="h-9 w-9 text-[#6366F1]"/>}
                    />
                    <PostCard
                        title="Cloud Release & Observability"
                        slug="project"
                        gradient="from-[#64748B] to-[#0EA5E9]"
                        text={<div dangerouslySetInnerHTML={{ __html: "I support CI/CD, Firebase deployments, Dockerized services, Kubernetes releases, monitoring dashboards, backup readiness, security policy checks, and production-safe runbooks for real business platforms." }}></div>}
                        icon={<FaCloud className="h-9 w-9 text-[#0EA5E9]"/>}
                    />
                </div>

            </div>
        </div>
    </Container>
  );
}
