"use client";

import ResumeSection from "../components/ResumeSection";
import ExperienceCard from "../components/ExperienceCard";
import SkillsCard from "../components/SkillsCard";
import CourseworkGrid from "../components/CourseworkGrid";

export default function Resume() {
  const education = {
    school: "Worcester Polytechnic Institute",
    degree: "B.S./M.S. in Computer Science",
    location: "Worcester, MA",
    date: "Aug. 2023 – May 2027",
    points: ["GPA: 3.97 Undergraduate, 4.0 Graduate"],
    courses: [
      "Graduate Algorithm Design and Analysis",
      "Graduate Artificial Intelligence",
      "Graduate Machine Learning",
      "Graduate Software Security",
      "Operating Systems",
      "Software Engineering",
      "Advanced Database Systems",
      "Computer Graphics"
    ]
  };

  const experiences = [
    {
      title: "Software Engineering Intern",
      organization: "New York Life",
      location: "New York City, NY",
      date: "May 2026 – Aug. 2026",
      points: [
        "Led a team of 5 interns to build a full-stack AI accessibility scanner that detects issues, creates Jira tickets, and generates AI coding-agent prompts; placed 2nd of 11 teams in the internal competition",
        "Built a Copilot agent (prompt/context engineering, access management) to automatically generate YAML API specs from a single prompt, cutting development time by 40x"
      ]
    },
    {
      title: "Full Stack Developer",
      organization: "Stealth Power",
      location: "Part Time, Remote",
      date: "Aug. 2025 – May 2026",
      points: [
        "Redesigned database indexing and querying, reducing dashboard latency from 11s to 10ms (1000× speedup)",
        "Headed development of a SaaS IoT analytics platform aggregating multi-source sensor data into customer dashboards"
      ]
    },
    {
      title: "Software Engineering Intern",
      organization: "Stealth Power",
      location: "Austin, TX",
      date: "May 2025 – Aug. 2025",
      points: [
        "Developed scalable IoT dashboards to analyze 100,000+ systems, enabling real-time operational visibility for clients",
        "Detected and patched 3 critical security vulnerabilities, and overhauled authentication to enforce single-source-of-truth authorization via Auth0",
        "Migrated legacy frontend to Next.js, enhancing performance and resolving 50+ potential security issues",
        "Built an AI natural-language querying system to auto-generate DB queries and dynamic dashboards, enabling non-technical users to self-serve analytics"
      ]
    },
    {
      title: "Artificial Intelligence Researcher",
      organization: "Worcester Polytechnic Institute",
      location: "Worcester, MA",
      date: "Jun. 2024 – Aug. 2024",
      points: [
        "Developed an AI tutoring chatbot for AP U.S. History, improving student comprehension through interactive responses",
        "Implemented a RAG pipeline on Llama 2, outperforming ChatGPT-3.5 on domain-specific accuracy benchmarks",
        "Integrated the CLASS framework to generate structured feedback, achieving 97% accuracy on rubric-based tests"
      ]
    }
  ];

  const projects = [
    {
      title: "Humanoid Robotics",
      organization: "TypeScript, Docker, Next.js, C++",
      location: "",
      date: "Aug. 2025 – May 2026",
      points: [
        "Collaborated on an open-source, 3D-printed humanoid robot platform designed for cost-effective general-purpose research applications",
        "Built robust software infrastructure with a 6-person subteam, including custom firmware, a minimal Linux OS with ROS2, and a GitHub-integrated CI/CD pipeline for streamlined deployment",
        "Engineered a self-hosted, Dockerized Next.js driver station for seamless robot control and code deployment"
      ]
    },
    {
      title: "Snake AI",
      organization: "Python, Scikit-learn, Pandas, PyTorch, NumPy",
      location: "",
      date: "Jan. 2025 – May 2025",
      points: [
        "Worked with other grad students to train and evaluate a Snake machine learning model",
        "Aggregated data from 20+ players to train a convolutional neural network, and created a reinforcement learning model",
        "Final model consistently outperformed strong human players"
      ]
    },
    {
      title: "Logisim Microprocessor",
      organization: "Assembly, Logisim, Python",
      location: "",
      date: "Jan. 2023 – May 2023",
      points: [
        "Designed, simulated, and programmed a pipelined microprocessor",
        "Constructed a transistor-level processor in Logisim with a custom Python toolchain for Assembly-to-circuit conversion"
      ]
    }
  ];

  const skills = [
    {
      category: "Languages",
      skills: ["C/C++", "Python", "Java", "JavaScript", "TypeScript", "HTML/CSS", "SQL", "R"]
    },
    {
      category: "Frameworks",
      skills: ["React", "Node.js", "Flask", "Next.js"]
    },
    {
      category: "Developer/AI Tools",
      skills: ["AWS (EC2, S3, CloudWatch)", "GitHub", "LaTeX", "Jira", "Codex", "Claude Code"]
    },
    {
      category: "Libraries",
      skills: ["Pandas", "NumPy", "Matplotlib", "PyTorch", "scikit-learn", "TensorFlow", "OpenCV"]
    }
  ];

  return (
    <div className="resume-container">
      <div className="flex justify-center mb-8">
        <a
          href="/RioBlumenthalResume.pdf"
          download
          className="bg-[#89cff0] hover:bg-[#7bb8d9] text-[#171717] px-6 py-3 rounded-lg font-medium transition-colors duration-200 dark:bg-[#0077b6] dark:hover:bg-[#005a8a] dark:text-[#ededed] inline-flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download Resume
        </a>
      </div>
      <ResumeSection title="Education" delay={0.1}>
        <div className="section-content">
          <ExperienceCard
            title={education.degree}
            organization={education.school}
            location={education.location}
            date={education.date}
            points={education.points}
            delay={0.2}
          >
            <div className="coursework-container">
              <h3 className="coursework-title">Relevant Completed Coursework</h3>
              <CourseworkGrid courses={education.courses} delay={0.3} />
            </div>
          </ExperienceCard>
        </div>
      </ResumeSection>

      <ResumeSection title="Experience" delay={0.4}>
        <div className="section-content experience-grid">
          {experiences.map((exp, index) => (
            <ExperienceCard
              key={index}
              {...exp}
              delay={0.5 + index * 0.1}
            />
          ))}
        </div>
      </ResumeSection>

      <ResumeSection title="Projects" delay={0.6}>
        <div className="section-content projects-grid">
          {projects.map((project, index) => (
            <ExperienceCard
              key={index}
              {...project}
              delay={0.7 + index * 0.1}
            />
          ))}
        </div>
      </ResumeSection>

      <ResumeSection title="Technical Skills" delay={0.8}>
        <div className="skills-grid">
          {skills.map((skillSet, index) => (
            <SkillsCard
              key={index}
              {...skillSet}
              delay={0.9 + index * 0.1}
            />
          ))}
        </div>
      </ResumeSection>
    </div>
  );
}
