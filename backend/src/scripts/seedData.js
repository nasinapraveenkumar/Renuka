import { Admin } from "../models/Admin.js";
import { Profile } from "../models/Profile.js";
import { Skill } from "../models/Skill.js";
import { Project } from "../models/Project.js";
import { Experience } from "../models/Experience.js";
import { Education } from "../models/Education.js";
import { Certification } from "../models/Certification.js";
import { Achievement } from "../models/Achievement.js";
import { Service } from "../models/Service.js";
import { Testimonial } from "../models/Testimonial.js";
import { SocialLink } from "../models/SocialLink.js";
import { SiteSettings } from "../models/SiteSettings.js";
import { invalidatePortfolioCache } from "../utils/portfolioCache.js";

export const ensureSeeded = async ({ force = false } = {}) => {
  const envEmail = (process.env.ADMIN_EMAIL || "renu@gmail.com")
    .trim()
    .toLowerCase();

  const [
    adminCount,
    existingByEnv,
    settingsCount,
    profileCount,
    skillCount,
    projectCount,
    experienceCount,
    educationCount,
    socialLinkCount,
    serviceCount,
  ] = await Promise.all([
    Admin.countDocuments(),
    Admin.findOne({ email: envEmail }).select("_id").lean(),
    SiteSettings.countDocuments(),
    Profile.countDocuments(),
    Skill.countDocuments(),
    Project.countDocuments(),
    Experience.countDocuments(),
    Education.countDocuments(),
    SocialLink.countDocuments(),
    Service.countDocuments(),
  ]);

  // 1. Seed initial Admin account from environment variables or defaults
  if (
    adminCount === 0 ||
    (!existingByEnv && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD)
  ) {
    const password = process.env.ADMIN_PASSWORD || "Renu@291204";
    const name = process.env.ADMIN_NAME || "Paladugu Renuka";

    const passwordHash = await Admin.hashPassword(password);
    await Admin.create({ name, email: envEmail, passwordHash, role: "admin" });
    console.log(`Initial admin account created: ${envEmail}`);
  }

  // 2. Seed SiteSettings
  if (settingsCount === 0 || force) {
    await SiteSettings.findOneAndUpdate(
      { singletonKey: "main" },
      {
        singletonKey: "main",
        seo: {
          title: "Paladugu Renuka | Software Engineer & Data Engineering Trainee",
          description:
            "Portfolio of Paladugu Renuka — Driven Software Engineer skilled in Core Java, Spring Boot, RESTful APIs, MySQL, Python, Data Engineering, and Automation Testing.",
          keywords: [
            "Paladugu Renuka",
            "Renuka Paladugu",
            "Software Engineer",
            "Core Java",
            "Spring Boot",
            "REST API",
            "MySQL",
            "Python",
            "Data Engineering",
            "Playwright",
            "Portfolio",
          ],
          ogImage: "/profile-photo.jpg",
          favicon: "/favicon.svg",
          canonicalUrl: "",
          robots: "index, follow",
          twitterHandle: "",
          siteName: "PR.",
        },
        appearance: {
          theme: "dark",
          primaryColor: "#e4e4e7",
          secondaryColor: "#181a1f",
          accentColor: "#d4d4d8",
          fontFamily: "Inter",
          serifFont: "Playfair Display",
          backgroundStyle: "particles",
          animationsEnabled: true,
        },
        sections: [
          { key: "hero", label: "Hero", enabled: true, order: 0 },
          { key: "about", label: "About", enabled: true, order: 1 },
          { key: "skills", label: "Skills", enabled: true, order: 2 },
          { key: "projects", label: "Projects", enabled: true, order: 3 },
          { key: "experience", label: "Experience", enabled: true, order: 4 },
          { key: "education", label: "Education", enabled: true, order: 5 },
          { key: "certifications", label: "Certifications", enabled: true, order: 6 },
          { key: "achievements", label: "Achievements", enabled: true, order: 7 },
          { key: "services", label: "Services", enabled: true, order: 8 },
          { key: "testimonials", label: "Testimonials", enabled: true, order: 9 },
          { key: "contact", label: "Contact", enabled: true, order: 10 },
        ],
        navigationLinks: [
          { label: "About", href: "#about", enabled: true, order: 0 },
          { label: "Skills", href: "#skills", enabled: true, order: 1 },
          { label: "Projects", href: "#projects", enabled: true, order: 2 },
          { label: "Experience", href: "#experience", enabled: true, order: 3 },
          { label: "Education", href: "#education", enabled: true, order: 4 },
        ],
        footer: {
          brandText: "PR",
          copyrightText: "Paladugu Renuka · Software Engineer",
          links: [
            { label: "About", href: "#about" },
            { label: "Projects", href: "#projects" },
            { label: "Experience", href: "#experience" },
            { label: "Contact", href: "#contact" },
          ],
        },
      },
      { upsert: true, new: true }
    );
  }

  // 3. Seed Profile (Hero, About, Contact, Resume)
  if (profileCount === 0 || force) {
    await Profile.findOneAndUpdate(
      { singletonKey: "main" },
      {
        singletonKey: "main",
        hero: {
          badgeText: "Software Engineer • Data Engineering Trainee",
          fullName: "Paladugu Renuka",
          brandLogoText: "PR",
          professionalTitle: "Software Engineer | Java, Spring Boot & Data Engineering",
          headlinePrefix: "Engineering",
          headlineHighlight: "scalable",
          headlineMiddle: "backends &",
          headlineSerif: "reliable APIs.",
          animatedTexts: ["reliable APIs.", "data pipelines.", "clean Java systems."],
          shortIntroduction:
            "<p>Hi, I'm <strong>Paladugu Renuka</strong> — a driven Software Engineer with a strong foundation in Core Java, OOP, Spring Boot, RESTful APIs, MySQL, and Data Engineering. I build reliable backend architectures, automated test suites, and analytical data pipelines.</p>",
          profileImage: "/profile-photo.jpg",
          backgroundImage: "/hero-bg.jpg",
          primaryButton: { text: "Contact Me", link: "#contact" },
          secondaryButton: { text: "Download CV", link: "", enabled: true },
          availabilityStatus: { isAvailable: true, text: "Open to opportunities" },
          statsBadge: { value: "2026", label: "B.Tech Grad", enabled: true },
          showResumeButton: true,
          showSkillsMarquee: true,
        },
        about: {
          sectionTag: "About Me",
          heading: "Designing reliable backends,",
          headingAccent: "built for scale.",
          description:
            "<p>Driven Software Engineer with a strong foundation in Core Java, Object-Oriented Programming (OOP), and database management. I have hands-on experience designing backend architectures, developing RESTful APIs, and managing persistent data storage with MySQL and JDBC.</p><p>Alongside Java backend development, I have built automated UI and API testing frameworks with Playwright, executed load testing with Apache JMeter, and engineered star-schema data pipelines in Python and SQL during my Data Engineering Track training at Quantiphi.</p>",
          profileImage: "/profile-photo.jpg",
          personalIntroduction:
            "B.Tech / B.E. candidate at Audisankara College of Engineering & Technology (Expected 2026) and Data Engineering Track Trainee at Quantiphi.",
          careerObjective:
            "Eager to leverage technical expertise in Spring Boot, microservices, automated testing, and cloud-native application development to build reliable, scalable enterprise solutions in a collaborative Agile environment.",
          highlights: [
            {
              icon: "Lightbulb",
              title: "Problem Solving & Analytical Thinking",
              description:
                "Applying data structures, OOP design, and structured debugging to solve complex engineering challenges.",
            },
            {
              icon: "Users",
              title: "Team Collaboration & Communication",
              description:
                "Working effectively across Agile workflows, technical documentation, and peer engineering teams.",
            },
            {
              icon: "Rocket",
              title: "Quick Learning & Adaptability",
              description:
                "Rapidly adopting backend frameworks, cloud platforms (GCP), and modern data engineering stacks.",
            },
            {
              icon: "Code2",
              title: "Debugging & Attention to Detail",
              description:
                "Ensuring system reliability through strict input validation, exception handling, and automated testing.",
            },
          ],
          statistics: [
            { label: "Technical Projects", value: "3+" },
            { label: "Core Technologies", value: "19+" },
          ],
          customFields: [
            { label: "Degree", value: "B.Tech / B.E. (Expected 2026)" },
            { label: "Location", value: "Guntur, Andhra Pradesh, India" },
          ],
        },
        contact: {
          sectionTag: "Get In Touch",
          heading: "Let's build",
          headingAccent: "something great.",
          description:
            "Looking for a driven Software Engineer or Data Engineering collaborator? Send a message and let's connect.",
          email: "paladugurenu2004@gmail.com",
          phone: "+91 6300656841",
          location: "Guntur, Andhra Pradesh, India",
          locationUrl:
            "https://www.google.com/maps/search/Guntur,+Andhra+Pradesh,+India",
          availabilityTitle: "Open to Opportunities",
          availabilityDescription:
            "Eager to contribute to Java, Spring Boot, Backend, Data Engineering, and Automation Testing roles in a collaborative Agile environment.",
          isAvailable: true,
        },
        resume: {
          fileUrl: "",
          fileName: "",
          fileSize: 0,
          mimeType: "",
          downloadEnabled: true,
        },
        status: "published",
      },
      { upsert: true, new: true }
    );
  }

  // 4. Seed Skills (from resume)
  if (skillCount === 0 || force) {
    if (force) await Skill.deleteMany({});
    const initialSkills = [
      { name: "Java", category: "Programming", icon: "Code2", proficiency: 92, experienceLevel: "Advanced" },
      { name: "Spring Boot", category: "Backend & Frameworks", icon: "Server", proficiency: 88, experienceLevel: "Advanced" },
      { name: "Hibernate / JPA", category: "Backend & Frameworks", icon: "Boxes", proficiency: 82, experienceLevel: "Intermediate" },
      { name: "JDBC & JSP/Servlets", category: "Backend & Frameworks", icon: "Layers", proficiency: 84, experienceLevel: "Intermediate" },
      { name: "RESTful APIs", category: "Backend & Frameworks", icon: "Share2", proficiency: 90, experienceLevel: "Advanced" },
      { name: "Python", category: "Programming", icon: "Terminal", proficiency: 86, experienceLevel: "Advanced" },
      { name: "SQL", category: "Databases", icon: "Database", proficiency: 90, experienceLevel: "Advanced" },
      { name: "MySQL", category: "Databases", icon: "Database", proficiency: 90, experienceLevel: "Advanced" },
      { name: "Oracle SQL", category: "Databases", icon: "Database", proficiency: 80, experienceLevel: "Intermediate" },
      { name: "JavaScript", category: "Frontend", icon: "FileCode", proficiency: 82, experienceLevel: "Intermediate" },
      { name: "HTML5 & CSS3", category: "Frontend", icon: "Layout", proficiency: 85, experienceLevel: "Advanced" },
      { name: "GCP", category: "Cloud & DevOps", icon: "Cloud", proficiency: 76, experienceLevel: "Intermediate" },
      { name: "Microservices", category: "Cloud & DevOps", icon: "Cpu", proficiency: 80, experienceLevel: "Intermediate" },
      { name: "CI/CD Pipelines", category: "Cloud & DevOps", icon: "Workflow", proficiency: 82, experienceLevel: "Intermediate" },
      { name: "Playwright", category: "Testing & Automation", icon: "CheckSquare", proficiency: 86, experienceLevel: "Advanced" },
      { name: "Apache JMeter", category: "Testing & Automation", icon: "Zap", proficiency: 82, experienceLevel: "Intermediate" },
      { name: "Pandas & NumPy", category: "Data Engineering", icon: "FlaskConical", proficiency: 84, experienceLevel: "Intermediate" },
      { name: "Dimensional Modeling (Star Schema)", category: "Data Engineering", icon: "Boxes", proficiency: 84, experienceLevel: "Intermediate" },
      { name: "Git & Maven", category: "Tools & Environments", icon: "GitBranch", proficiency: 88, experienceLevel: "Advanced" },
    ].map((s, idx) => ({
      ...s,
      displayOrder: idx,
      isVisible: true,
      showInMarquee: true,
      status: "published",
    }));
    await Skill.insertMany(initialSkills);
  }

  // 5. Seed Technical Projects (from resume)
  if (projectCount === 0 || force) {
    if (force) await Project.deleteMany({});
    await Project.insertMany([
      {
        title: "Smart Assessment and Question Generation System",
        slug: "smart-assessment-and-question-generation-system",
        description:
          "<ul><li>Developed a comprehensive web-based assessment platform supporting user registration, secure authentication, quiz participation, and automated result tracking.</li><li>Designed and implemented RESTful APIs to facilitate seamless communication between the frontend interface and backend services.</li><li>Architected a relational MySQL database to securely store and manage diverse datasets, including user profiles, quiz banks, and performance metrics.</li><li>Applied layered application architecture and OOP principles to ensure code maintainability, incorporating robust input validation and exception handling.</li></ul>",
        thumbnail: "/projects/project1.png",
        images: ["/projects/project1.png"],
        technologies: ["Java", "Spring Boot", "REST API", "MySQL", "Web Tech"],
        liveUrl: "#",
        githubUrl: "#",
        category: "Full Stack",
        featured: true,
        projectStatus: "Completed",
        displayOrder: 0,
        status: "published",
      },
      {
        title: "Java Employee Management System",
        slug: "java-employee-management-system",
        description:
          "<ul><li>Engineered an enterprise-focused employee management application utilizing Core Java and strictly adhering to OOP paradigms (encapsulation, inheritance, abstraction).</li><li>Implemented complete CRUD functionality enabling users to add, update, search, and delete personnel records efficiently.</li><li>Integrated the application with a MySQL database via JDBC, writing optimized SQL queries for data retrieval and manipulation.</li><li>Enhanced system reliability through rigorous input validation, structured exception handling, and version control using Git.</li></ul>",
        thumbnail: "/projects/project2.png",
        images: ["/projects/project2.png"],
        technologies: ["Core Java", "JDBC", "MySQL", "Git"],
        liveUrl: "#",
        githubUrl: "#",
        category: "Backend",
        featured: true,
        projectStatus: "Completed",
        displayOrder: 1,
        status: "published",
      },
      {
        title: "RetailCo Data Engineering & Automation Testing",
        slug: "retailco-data-engineering-and-automation-testing",
        description:
          "<ul><li>Processed and analyzed retail point-of-sale (POS) transaction data, managing extensive records of customers, products, stores, and cashiers.</li><li>Implemented comprehensive UI and API testing frameworks using Playwright to validate frontend interfaces and ensure the reliability of backend endpoints.</li><li>Executed performance and load testing utilizing JMeter to guarantee system stability and high availability during peak transaction periods.</li><li>Configured and integrated automated test suites into a CI/CD pipeline, enabling continuous testing and streamlining the deployment process.</li><li>Designed and deployed dimensional tables utilizing a star-schema approach for optimized analytical querying.</li></ul>",
        thumbnail: "/projects/project3.png",
        images: ["/projects/project3.png"],
        technologies: ["Python", "SQL", "Playwright", "JMeter", "CI/CD"],
        liveUrl: "#",
        githubUrl: "#",
        category: "Data & QA",
        featured: true,
        projectStatus: "Completed",
        displayOrder: 2,
        status: "published",
      },
    ]);
  }

  // 6. Seed Training & Experience (from resume)
  if (experienceCount === 0 || force) {
    if (force) await Experience.deleteMany({});
    await Experience.insertMany([
      {
        companyName: "Quantiphi",
        position: "Data Engineering Track Trainee",
        employmentType: "Internship",
        location: "Guntur, Andhra Pradesh",
        companyLogo: "",
        startDate: "July 2026",
        endDate: "",
        currentlyWorking: false,
        description:
          "<p>Completed industry-focused Data Engineering Track training, building scalable retail analytics data pipelines and enforcing structured engineering workflows.</p>",
        responsibilities: [
          "Engineered data pipelines and executed data-quality validation on large-scale retail POS datasets.",
          "Applied dimensional modeling and star-schema concepts to structure data for efficient analytics.",
          "Mastered industry-standard software development workflows, utilizing Git for version control and implementing structured technical documentation.",
        ],
        technologies: [
          "Python",
          "SQL",
          "Pandas",
          "NumPy",
          "Dimensional Modeling",
          "Star Schema",
          "Git",
        ],
        displayOrder: 0,
        status: "published",
      },
    ]);
  }

  // 7. Seed Education (from resume)
  if (educationCount === 0 || force) {
    if (force) await Education.deleteMany({});
    await Education.insertMany([
      {
        institutionName: "Audisankara College of Engineering & Technology · Guntur, Andhra Pradesh",
        degree: "Bachelor of Technology / Bachelor of Engineering",
        branch: "",
        startYear: "2022",
        endYear: "2026 (Expected)",
        grade: "",
        description:
          "<p><strong>Relevant Coursework:</strong> Object-Oriented Programming, Database Management Systems, Data Structures, Computer Networks, Operating Systems, Software Engineering, Web Technologies.</p>",
        displayOrder: 0,
        status: "published",
      },
    ]);
  }

  // 8. Seed SocialLinks (from resume)
  if (socialLinkCount === 0 || force) {
    if (force) await SocialLink.deleteMany({});
    await SocialLink.insertMany([
      {
        platform: "LinkedIn",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/renuka-paladugu-a19922275",
        icon: "Linkedin",
        showInHero: true,
        showInFooter: true,
        showInContact: true,
        isVisible: true,
        displayOrder: 0,
      },
    ]);
  }

  // 9. Seed Core Engineering Services (aligned with resume skills)
  if (serviceCount === 0 || force) {
    if (force) await Service.deleteMany({});
    await Service.insertMany([
      {
        title: "Java & Spring Boot Backends",
        description:
          "<p>Layered backend systems and RESTful APIs built with Core Java, Spring Boot, Hibernate/JPA, JDBC, and MySQL.</p>",
        icon: "Server",
        features: [
          "REST API Architecture",
          "MySQL & Oracle SQL Modeling",
          "Input Validation & Exception Handling",
        ],
        displayOrder: 0,
        status: "published",
      },
      {
        title: "Data Engineering & Modeling",
        description:
          "<p>Analytical data pipelines and dimensional models using Python, Pandas, NumPy, SQL, and Star Schema design.</p>",
        icon: "Database",
        features: [
          "Star Schema Dimensional Tables",
          "Data-Quality Validation",
          "POS & Analytical Querying",
        ],
        displayOrder: 1,
        status: "published",
      },
      {
        title: "UI, API & Load Test Automation",
        description:
          "<p>End-to-end automated testing suites and performance verification integrated directly into CI/CD pipelines.</p>",
        icon: "CheckSquare",
        features: [
          "Playwright UI & API Suites",
          "JMeter Performance Testing",
          "CI/CD Pipeline Integration",
        ],
        displayOrder: 2,
        status: "published",
      },
    ]);
  }

  if (force) {
    await Promise.all([
      Testimonial.deleteMany({}),
      Certification.deleteMany({}),
      Achievement.deleteMany({}),
    ]);
    invalidatePortfolioCache();
  }
  await Promise.all([Certification.init(), Achievement.init()]);
};
