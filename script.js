const typingElement = document.getElementById("typing");

const roles = [
    "Cloud Engineer",
    "IT Support & Cloud Professional",
    "DevOps & Infrastructure Enthusiast",
    "Cybersecurity Analyst",
    "Cloud-Native Application Developer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeText() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeText, 1400);
            return;
        }
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeText, isDeleting ? 45 : 80);
}

typeText();

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
});

document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
    });
});

const skills = [
    {
        title: "Cloud Engineering",
        icon: "☁️",
        level: "85%",
        description: "Azure cloud services, serverless computing, IoT, storage, monitoring and cloud deployment.",
        items: [
            "Microsoft Azure",
            "Azure Functions",
            "App Services",
            "Virtual Machines",
            "Blob Storage",
            "Table Storage",
            "Cosmos DB",
            "IoT Hub",
            "Stream Analytics",
            "Azure Monitor"
        ]
    },
    {
        title: "DevOps & Infrastructure",
        icon: "⚙️",
        level: "78%",
        description: "Containerization, Kubernetes deployments, CI/CD workflows and infrastructure automation.",
        items: [
            "Docker",
            "Kubernetes",
            "AKS",
            "GitHub Actions",
            "CI/CD",
            "ARM Templates",
            "Terraform",
            "Bicep",
            "Linux",
            "Git"
        ]
    },
    {
        title: "Cybersecurity Analysis",
        icon: "🔐",
        level: "82%",
        description: "Security monitoring, vulnerability assessment, incident response and network security.",
        items: [
            "Splunk SIEM",
            "Nessus",
            "KFSensor",
            "Wireshark",
            "OpenSSL",
            "Palo Alto NGFW",
            "pfSense",
            "Firewall Rules",
            "PKI",
            "Incident Response"
        ]
    },
    {
        title: "Programming & Web",
        icon: "💻",
        level: "72%",
        description: "Building web apps, REST APIs, dashboards and accessible user interfaces.",
        items: [
            "Python",
            "JavaScript",
            "HTML5",
            "CSS3",
            "Node.js",
            "REST APIs",
            "SQL",
            "Responsive Design",
            "Accessibility",
            "GitHub"
        ]
    }
];

const skillsContainer = document.getElementById("skills-container");

skills.forEach(skill => {
    const card = document.createElement("div");
    card.className = "skill-card reveal";

    card.innerHTML = `
    <div class="skill-top">
      <div>
        <h3>${skill.title}</h3>
        <p>${skill.description}</p>
      </div>
      <div class="skill-icon">${skill.icon}</div>
    </div>

    <div class="skill-level">
      <span>
        <small>Experience Level</small>
        <small>${skill.level}</small>
      </span>
      <div class="level-bar">
        <div style="--level:${skill.level}"></div>
      </div>
    </div>

    <div class="badges">
      ${skill.items.map(item => `<span>${item}</span>`).join("")}
    </div>
  `;

    skillsContainer.appendChild(card);
});

const projects = [
    {
        title: "Accessibility Pattern Tutor",
        category: "cloud web",
        icon: "♿",
        overview:
            "Developed an interactive web application to teach WCAG accessibility concepts through hands-on exercises and real-time feedback.",
        problem:
            "Students needed a practical way to learn accessibility issues instead of only reading WCAG theory.",
        solution:
            "Built an application with rule-based accessibility validation, real-time feedback, and an admin dashboard for learning modules.",
        architecture:
            "User Interface\n↓\nAccessibility Exercises\n↓\nValidation Engine\n↓\nFeedback System\n↓\nAdmin Dashboard\n↓\nAzure Deployment",
        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "WCAG",
            "Azure",
            "Accessibility Testing"
        ],
        github:
            "https://github.com/AhmedBoudouh/wcag-accessibility-webapp/blob/main/README.md",
        lessons: [
            "Improved understanding of WCAG accessibility requirements.",
            "Learned how to design validation logic for real-time feedback.",
            "Built an admin dashboard to manage learning modules."
        ]
    },
    {
        title: "PhotoPipe Serverless Image Processing System",
        category: "cloud",
        icon: "🖼️",
        overview:
            "Designed and deployed a serverless image processing pipeline using Azure Functions, Event Grid, Blob Storage and Table Storage.",
        problem:
            "Image uploads needed to be processed automatically without manually checking every file.",
        solution:
            "Implemented an event-driven architecture where Azure Event Grid triggers Functions when valid image files are uploaded.",
        architecture:
            "Client Upload\n↓\nBlob Storage\n↓\nEvent Grid\n↓\nAzure Functions\n↓\nImage Processing\n↓\nTable Storage Logs\n↓\nHTTP API Results",
        technologies: [
            "Azure Functions",
            "Event Grid",
            "Blob Storage",
            "Table Storage",
            "REST APIs",
            "SAS",
            "CORS"
        ],
        github: "https://github.com/Jigarkumar25/CST8917_lab4/blob/main/README.md",
        lessons: [
            "Learned event-driven serverless architecture.",
            "Configured SAS authentication and CORS for secure uploads.",
            "Integrated metadata storage and audit logging."
        ]
    },
    {
        title: "Rideau Canal IoT Monitoring System",
        category: "cloud",
        icon: "🌊",
        overview:
            "Built a real-time IoT monitoring pipeline using Azure IoT Hub, Stream Analytics, Cosmos DB, Blob Storage, Python and Node.js.",
        problem:
            "Environmental sensor data needed to be collected, processed, stored and visualized in real time.",
        solution:
            "Created a cloud-native IoT pipeline with simulated sensors, Azure data processing, storage, and a monitoring dashboard.",
        architecture:
            "Python Sensor Simulator\n↓\nAzure IoT Hub\n↓\nAzure Stream Analytics\n↓\nCosmos DB + Blob Storage\n↓\nNode.js Dashboard",
        technologies: [
            "Azure IoT Hub",
            "Stream Analytics",
            "Cosmos DB",
            "Blob Storage",
            "Python",
            "Node.js",
            "JavaScript"
        ],
        github:
            "https://github.com/Jigarkumar25/rideau-canal-monitoring/blob/main/README.md",
        lessons: [
            "Learned real-time telemetry processing.",
            "Resolved Cosmos DB document ID integration issues.",
            "Improved understanding of IoT cloud architecture."
        ]
    },
    {
        title: "Best Buy Cloud-Native Application",
        category: "cloud devops",
        icon: "🛒",
        overview:
            "Developed a cloud-native microservices application using Docker, Kubernetes, RabbitMQ, MongoDB and GitHub Actions.",
        problem:
            "A traditional application needed to be deployed using modern containerized and cloud-native practices.",
        solution:
            "Containerized services, configured Kubernetes deployments, and implemented service communication with RabbitMQ and MongoDB.",
        architecture:
            "Frontend\n↓\nMicroservices\n↓\nRabbitMQ\n↓\nMongoDB\n↓\nKubernetes Deployment\n↓\nCI/CD Pipeline",
        technologies: [
            "Docker",
            "Kubernetes",
            "RabbitMQ",
            "MongoDB",
            "GitHub Actions",
            "CI/CD"
        ],
        github:
            "https://github.com/Jigarkumar25/25F_CST8915_Final_Project/blob/main/README.md",
        lessons: [
            "Learned Kubernetes deployment structure.",
            "Improved understanding of microservice communication.",
            "Practiced CI/CD workflows with GitHub Actions."
        ]
    },
    {
        title: "Cloud Native Weather Application",
        category: "cloud devops",
        icon: "⛅",
        overview:
            "Developed a cloud-native weather application focused on scalable architecture, REST API integration and cloud deployment.",
        problem:
            "Weather data needed to be presented through a modern application with cloud-native deployment practices.",
        solution:
            "Built an application using API integration, deployment workflows and scalable cloud application structure.",
        architecture:
            "Weather API\n↓\nApplication Backend\n↓\nFrontend Interface\n↓\nCloud Deployment\n↓\nUser Dashboard",
        technologies: [
            "Cloud Services",
            "REST APIs",
            "JavaScript",
            "Application Deployment",
            "Containerization"
        ],
        github:
            "https://github.com/Jigarkumar25/cst8918-final-project-group7/blob/main/README.md",
        lessons: [
            "Practiced API-based application design.",
            "Improved deployment and cloud-native project structure.",
            "Learned teamwork in a cloud application project."
        ]
    },
    {
        title: "Accessible SPA - Empower Ability Labs",
        category: "web",
        icon: "🌐",
        overview:
            "Designed and developed an accessible Single Page Application following WCAG 2.1 guidelines.",
        problem:
            "The application needed better accessibility, keyboard navigation and semantic structure.",
        solution:
            "Implemented client-side routing, skip links, focus control, semantic HTML and responsive design.",
        architecture:
            "SPA Interface\n↓\nClient-Side Routing\n↓\nAccessible Components\n↓\nKeyboard Navigation\n↓\nWCAG Improvements",
        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "WCAG 2.1",
            "Responsive Design",
            "Accessibility"
        ],
        github: "https://github.com/Jigarkumar25/Final-Project-assignment",
        lessons: [
            "Learned practical accessibility implementation.",
            "Improved semantic HTML and keyboard navigation skills.",
            "Built a more inclusive web experience."
        ]
    },
    {
        title: "Incident Response and SIEM Implementation using Splunk",
        category: "security",
        icon: "🛡️",
        overview:
            "Deployed Splunk Enterprise to detect brute-force, SYN, TCP and UDP scan activities on an IIS web server.",
        problem:
            "Security events needed to be detected and analyzed from Windows server logs.",
        solution:
            "Configured Splunk Forwarder, Windows Firewall, attack simulation with Kali Linux and incident response documentation.",
        architecture:
            "Kali Linux Attack Simulation\n↓\nIIS Web Server\n↓\nSplunk Forwarder\n↓\nSplunk Enterprise\n↓\nAlerts + Incident Response Runbook",
        technologies: [
            "Splunk",
            "SIEM",
            "Kali Linux",
            "Windows Firewall",
            "IIS",
            "Incident Response"
        ],
        github: "",
        lessons: [
            "Learned SIEM log collection and alert validation.",
            "Practiced incident response documentation.",
            "Improved ability to identify indicators of compromise."
        ]
    },
    {
        title: "On-Premises Network Migration using Palo Alto NGFW and pfSense",
        category: "security",
        icon: "🔥",
        overview:
            "Migrated Azure hybrid infrastructure to an on-premises environment using Palo Alto NGFW and pfSense.",
        problem:
            "The network needed secure traffic flow while transitioning from hybrid to on-premises infrastructure.",
        solution:
            "Designed secure firewall-based architecture and optimized network configuration for zero-downtime transition.",
        architecture:
            "Hybrid Network\n↓\nPalo Alto NGFW\n↓\npfSense Firewall\n↓\nOn-Premises Network\n↓\nSecure Traffic Flow",
        technologies: [
            "Palo Alto NGFW",
            "pfSense",
            "Firewall",
            "Network Security",
            "Hybrid Infrastructure"
        ],
        github: "",
        lessons: [
            "Improved firewall architecture understanding.",
            "Learned secure migration planning.",
            "Practiced network diagrams and firewall policy design."
        ]
    },
    {
        title: "Vulnerability Assessment using Nessus and KFSensor",
        category: "security",
        icon: "🔎",
        overview:
            "Performed vulnerability scanning using Nessus and implemented decoy systems with KFSensor to detect intrusion attempts.",
        problem:
            "Systems needed to be assessed for vulnerabilities and monitored for suspicious activity.",
        solution:
            "Used Nessus for scanning, KFSensor for intrusion detection and MegaPing for monitoring.",
        architecture:
            "Target Systems\n↓\nNessus Vulnerability Scan\n↓\nKFSensor Decoy System\n↓\nMegaPing Monitoring\n↓\nRisk Reduction",
        technologies: [
            "Nessus",
            "KFSensor",
            "MegaPing",
            "Vulnerability Assessment",
            "Security Monitoring"
        ],
        github: "",
        lessons: [
            "Learned vulnerability scanning workflow.",
            "Understood decoy-based intrusion detection.",
            "Practiced reporting and remediation planning."
        ]
    },
    {
        title: "Bank PKI and Secure Web Server Project",
        category: "security",
        icon: "🔐",
        overview:
            "Configured a secure client-server system using OpenSSL, certificate validation, CRL verification and TLS authentication.",
        problem:
            "Client-server communication needed strong confidentiality, integrity and certificate-based trust.",
        solution:
            "Implemented PKI, TLS authentication, CRL verification and NIST-approved cryptographic practices.",
        architecture:
            "Certificate Authority\n↓\nServer Certificate\n↓\nClient Certificate\n↓\nTLS Authentication\n↓\nSecure Web Communication",
        technologies: [
            "OpenSSL",
            "PKI",
            "TLS",
            "Certificates",
            "CRL",
            "Cryptography"
        ],
        github: "",
        lessons: [
            "Learned PKI certificate workflow.",
            "Practiced TLS and certificate validation.",
            "Understood secure communication design."
        ]
    },
    {
        title: "Disney+ Hotstar Clone",
        category: "web",
        icon: "🎬",
        overview:
            "Developed a responsive single-page front-end interface replicating Disney+ Hotstar using HTML, CSS and JavaScript.",
        problem:
            "Needed to practice front-end layout, responsive design and interactive UI components.",
        solution:
            "Created navigation menus, banner sliders and video card components for a streaming-platform style experience.",
        architecture:
            "Responsive UI\n↓\nNavigation Menu\n↓\nBanner Slider\n↓\nVideo Cards\n↓\nSingle Page Interface",
        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Responsive Design",
            "Frontend"
        ],
        github: "",
        lessons: [
            "Improved HTML and CSS layout skills.",
            "Practiced JavaScript UI interactions.",
            "Built a responsive front-end design."
        ]
    }
];

const projectContainer = document.getElementById("project-container");

function renderProjects(filter = "all") {
    projectContainer.innerHTML = "";

    const filteredProjects =
        filter === "all"
            ? projects
            : projects.filter(project => project.category.includes(filter));

    filteredProjects.forEach((project, index) => {
        const card = document.createElement("div");
        card.className = "project-card reveal";

        card.innerHTML = `
      <div class="project-image">${project.icon}</div>

      <h3>${project.title}</h3>

      <p>${project.overview}</p>

      <div class="project-tags">
        ${project.technologies.slice(0, 5).map(tech => `<span>${tech}</span>`).join("")}
      </div>

      <div class="project-buttons">
        <button class="github-btn view-project" data-index="${projects.indexOf(project)}">
          View Details
        </button>

        ${project.github
                ? `<a class="demo-btn" href="${project.github}" target="_blank">GitHub</a>`
                : `<span class="demo-btn disabled">No Public Link</span>`
            }
      </div>
    `;

        projectContainer.appendChild(card);
    });

    activateReveal();
    bindProjectButtons();
}

renderProjects();

const filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        renderProjects(button.dataset.filter);
    });
});

const modal = document.getElementById("project-modal");
const modalBody = document.getElementById("modal-body");
const closeModal = document.getElementById("close-modal");

function bindProjectButtons() {
    document.querySelectorAll(".view-project").forEach(button => {
        button.addEventListener("click", () => {
            const project = projects[button.dataset.index];

            modalBody.innerHTML = `
        <h2>${project.title}</h2>

        <div class="modal-tech">
          ${project.technologies.map(tech => `<span>${tech}</span>`).join("")}
        </div>

        <h3>Overview</h3>
        <p>${project.overview}</p>

        <h3>Problem</h3>
        <p>${project.problem}</p>

        <h3>Solution</h3>
        <p>${project.solution}</p>

        <h3>Architecture</h3>
        <div class="arch-box">${project.architecture}</div>

        <h3>Lessons Learned</h3>
        <ul>
          ${project.lessons.map(item => `<li>${item}</li>`).join("")}
        </ul>

        ${project.github
                    ? `<div class="project-buttons">
                <a class="github-btn" href="${project.github}" target="_blank">Open GitHub Project</a>
              </div>`
                    : ""
                }
      `;

            modal.classList.add("show");
            document.body.style.overflow = "hidden";
        });
    });
}

closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
    document.body.style.overflow = "auto";
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("show");
        document.body.style.overflow = "auto";
    }
});

function activateReveal() {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                }
            });
        },
        {
            threshold: 0.14
        }
    );

    reveals.forEach(item => observer.observe(item));
}

document.querySelectorAll(".section, .card, .glass, .terminal-card, .timeline div").forEach(item => {
    item.classList.add("reveal");
});

activateReveal();

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
        navbar.style.background = "rgba(2, 6, 23, 0.92)";
    } else {
        navbar.style.background = "rgba(2, 6, 23, 0.72)";
    }
});