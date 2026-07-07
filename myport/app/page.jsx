"use client";
import { useState, useEffect } from "react";
import Socials from "@/components/Header/Socials";
import Photo from "@/components/Header/Photo";
import { motion } from "framer-motion";

const rotatingTexts = [
  "Founding Engineer",
  "AI Integration",
  "Backend Architecture",
  "Multi-Region Payments",
  "Business Systems",
  "Scalable Infrastructure",
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const experienceData = [
    {
      role: "Founding Engineer",
      company: "SUWII",
      period: "Present",
      points: [
        "Leading business requirement discussions and translating them into production-ready backend systems.",
        "Built multi-region payment systems and designed multi-region architecture for reliable global operations.",
        "Implemented business logic for partner product movement across Region A to Region B.",
        "Designed and implemented the extraction layer that unified the platform architecture end to end.",
      ],
      tech: "Node.js, JavaScript, PostgreSQL, Docker, AWS",
    },
    {
      role: "Product Development Engineer",
      company: "Stealth AI Startup",
      period: "Feb 2024 - Sep 2025",
      points: [
        "Owned AI infrastructure implementation, integrating ComfyUI with RunPod and a custom React frontend.",
        "Built a real-time graph-based data flow architecture for seamless user interactions.",
        "Optimized the image-generation pipeline and reduced generation-to-display latency by 60%.",
        "Focused on production scalability, reliability, and high-performance delivery for AI workloads.",
      ],
      tech: "Node.js, JavaScript, TypeScript, PostgreSQL, ComfyUI, RunPod, Docker, AWS, CI/CD",
    },
    {
      role: "Software Development Engineer Intern",
      company: "Eshopstride",
      period: "Apr 2023 - Dec 2023",
      points: [
        "Built a dynamic dashboard system that automated 90% of data and analytics tasks.",
        "Improved website performance by 80% through collaborative optimization work.",
        "Reduced loading time by 40%, contributing to a 15% increase in user retention.",
      ],
      tech: "Next.js, React.js, TypeScript, MongoDB",
    },
  ];

  const projectData = [
    {
      name: "Utrust",
      date: "Present",
      summary:
        "Built a fintech platform for managing investor and user funds using unit-based accounting, secure fund management, and scalable B2B financial services.",
      impact:
        "Developed Python microservices on Azure Functions with Cosmos DB, owned end-to-end B2B service implementation, and collaborated on monetization and business strategy.",
      stack:
        "Python, Azure Functions, Azure Cosmos DB, React.js, Next.js, Fintech, B2B Services", 
      live: "https://www.ubumwetrust.com/", 
    },
    {
      name: "NewsWave",
      date: "Jul 2023",
      summary:
        "Comprehensive newsletter platform for creators with monetization, analytics, template sharing, and Stripe subscriptions.",
      impact:
        "Achieved 10% free-to-paid conversion and improved retention/engagement by 20% via automated reporting.",
      stack: "Next.js, MongoDB, AWS, Clerk, Stripe, Chart.js",
      github: "https://github.com/SrajitM9161/Newsletter-SAAS",
      live: "https://newsletter-saas-sepia.vercel.app/",
    },
    {
      name: "AGRISMART",
      date: "May 2022",
      summary:
        "Crop selling and bargaining platform with market localization and recommendation engine.",
      impact:
        "Winner in Agri-innovation at MIT Manipal TECHTATVA, with 98% recommendation accuracy and 100% transaction data accuracy.",
      stack: "React.js, MongoDB, Node.js, Express.js, Firebase, AI/ML, Flask",
      github: "https://github.com/SrajitM9161/Asmart",
      live: "https://asmart-n4tm-srajitm9161s-projects.vercel.app/",
    },
  ];

  const achievements = [
    "3rd Place - TECHTATVA Hackathon (MIT Manipal), Oct 2022",
    "2nd Place - Angel Hacks (Delhi Technological University), May 2022",
    "Gold Medalist - Best Performance Award, May 2023",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % rotatingTexts.length);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="h-full pb-16">
      <div className="container mx-auto space-y-16">
        <div
          id="home"
          className="flex flex-col xl:flex-row items-center justify-between xl:pt-0 xl:pb-12 scroll-mt-28"
        >
          <div className="text-center xl:text-left">
            <motion.span
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-4xl font-bold"
            >
              {rotatingTexts[currentIndex]}
            </motion.span>
            <h1 className="h1 mt-4">
              Hello, I&apos;m <br />
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                Srajit
              </motion.span>
              <motion.span
                className="text-accent"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Mishra
              </motion.span>
            </h1>
            <p className="mt-4 max-w-[620px] text-white/85">
              Not just an engineer, I work at the intersection of business and
              architecture, turning strategy calls into production systems.
            </p>
            <ul className="mt-3 max-w-[620px] text-white/75 list-disc pl-5 space-y-2">
              <li>
                Leading business calls and converting requirements into scalable
                technical roadmaps.
              </li>
              <li>
                Designing clean, production-grade architectures and stitching
                them with reliable backend code.
              </li>
              <li>
                Currently working across SUWII and Utrust to build fintech
                solutions and tailored global infrastructure.
              </li>
              <li>
                Driving systems that balance engineering quality, business
                outcomes, and long-term scalability.
              </li>
            </ul>
            <div className="flex flex-col xl:flex-row items-center gap-8 mt-8">
              <div className="flex flex-col xl:flex-row items-center gap-8">
                <Socials
                  containerStyle="flex gap-6"
                  iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>
          <div>
            <Photo />
          </div>
        </div>

        <div
          id="about"
          className="border border-white/20 rounded-xl p-6 scroll-mt-28"
        >
          <h2 className="text-3xl font-bold text-accent">About</h2>
          <p className="mt-4 text-white/80">
            SRAJIT MISHRA
            <br />
            srajitmishra99@gmail.com | 8604253300 | India
          </p>
          <p className="mt-3 text-white/80">
            Company:{" "}
            <a
              href="https://suwii.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent"
            >
              suwii.com
            </a>{" "}
            | Portfolio:{" "}
            <a
              href="https://myportfolio-flax-two.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent"
            >
              View Portfolio
            </a>{" "}
            | GitHub:{" "}
            <a
              href="https://github.com/SrajitM9161"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent"
            >
              SrajitM9161
            </a>{" "}
            | LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/srajit-mishra-a40497214/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent"
            >
              Profile
            </a>
          </p>
        </div>

        <div id="experience" className="scroll-mt-28">
          <h2 className="text-3xl font-bold text-accent mb-5">Experience</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {experienceData.map((item, index) => (
              <article
                key={index}
                className="border border-white/20 rounded-xl p-5"
              >
                <p className="text-white/60 text-sm">{item.period}</p>
                <h3 className="text-xl font-semibold mt-2">{item.role}</h3>
                <p className="text-accent font-medium mt-1">{item.company}</p>
                <ul className="text-white/75 mt-3 list-disc pl-5 space-y-2">
                  {item.points.map((point, pointIndex) => (
                    <li key={pointIndex}>{point}</li>
                  ))}
                </ul>
                <p className="text-white/60 mt-3 text-sm">
                  Technologies: {item.tech}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div id="projects" className="scroll-mt-28">
          <h2 className="text-3xl font-bold text-accent mb-5">Projects</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {projectData.map((project, index) => (
              <article
                key={index}
                className="border border-white/20 rounded-xl p-5"
              >
                <div className="flex justify-between items-center gap-3 flex-wrap">
                  <h3 className="text-2xl font-semibold">{project.name}</h3>
                  <span className="text-white/60 text-sm">{project.date}</span>
                </div>
                <p className="text-white/80 mt-3">{project.summary}</p>
                <p className="text-white/75 mt-3">{project.impact}</p>
                <p className="text-white/60 mt-3 text-sm">
                  Technologies: {project.stack}
                </p>
                <div className="mt-4 flex gap-4 text-sm">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent"
                  >
                    Live
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          id="skills"
          className="border border-white/20 rounded-xl p-6 scroll-mt-28"
        >
          <h2 className="text-3xl font-bold text-accent">Skills</h2>
          <ul className="mt-4 text-white/80 list-disc pl-5 space-y-2">
            <li>
              <span className="font-semibold">Languages:</span> Java,
              JavaScript, TypeScript, Python, SQL.
            </li>
            <li>
              <span className="font-semibold">Java and Backend:</span> Core
              Java, backend API design, business logic design,
              microservice-oriented architecture, async job processing,
              production debugging.
            </li>
            <li>
              <span className="font-semibold">Backend Stack:</span> Node.js,
              Express.js, REST APIs, PostgreSQL, Prisma, MongoDB, schema design,
              query optimization.
            </li>
            <li>
              <span className="font-semibold">AI Infrastructure:</span> ComfyUI
              deployment architecture, RunPod integration, graph-based workflow
              integration, GPU workload orchestration patterns.
            </li>
            <li>
              <span className="font-semibold">DevOps and Platform:</span>{" "}
              Docker, AWS, CI/CD pipelines, multi-region architecture,
              multi-region payment system design, observability and reliability
              practices.
            </li>
          </ul>
        </div>

        <div
          id="achievements"
          className="border border-white/20 rounded-xl p-6 scroll-mt-28"
        >
          <h2 className="text-3xl font-bold text-accent">Achievements</h2>
          <ul className="mt-4 space-y-2 text-white/80">
            {achievements.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div
          id="contact"
          className="border border-white/20 rounded-xl p-6 scroll-mt-28"
        >
          <h2 className="text-3xl font-bold text-accent">Contact</h2>
          <p className="mt-4 text-white/80">Email: srajitmishra99@gmail.com</p>
          <p className="mt-1 text-white/80">Phone: 8604253300</p>
          <p className="mt-1 text-white/80">Location: India</p>
        </div>
      </div>
    </section>
  );
}
