/* ========================================
   TECHNICAL TOOLKIT DATA
======================================== */

const technicalSkills = [
    {
        name: "System Analysis",
        icon: "fa-diagram-project",
        tools: ["UML", "ERD", "DFD", "SRS"],

        description:
            "My academic experience has introduced me to requirements analysis, system modelling and structured documentation. I enjoy understanding how system components interact and how designs can address user needs.",

        evidence:
            "System Analysis and Design coursework.",

        level: "Academic Practice"
    },

    {
        name: "Programming",
        icon: "fa-code",
        tools: ["Java", "PHP", "Dart", "JavaScript"],

        description:
            "I have explored different programming languages through coursework and development projects. These experiences have helped me strengthen my logical thinking, problem-solving and debugging skills.",

        evidence:
            "MeowHaven, ThriftUni Marketplace and programming coursework.",

        level: "Practical Experience"
    },

    {
        name: "Web Development",
        icon: "fa-laptop-code",
        tools: ["HTML", "CSS", "Bootstrap", "CodeIgniter"],

        description:
            "I am developing my understanding of web application structure, responsive design and user experience through practical projects. I enjoy creating interfaces that are functional and easy to navigate.",

        evidence:
            "Dhira Portfolio and ThriftUni Marketplace.",

        level: "Practical Experience"
    },

    {
        name: "Mobile Development",
        icon: "fa-mobile-screen-button",
        tools: ["Flutter", "Android Studio"],

        description:
            "My experience with mobile development has introduced me to application interfaces, navigation and development workflows. I am continuing to improve my understanding through collaborative projects.",

        evidence:
            "MeowHaven mobile application group project.",

        level: "Currently Developing"
    },

    {
        name: "Database Management",
        icon: "fa-database",
        tools: ["MySQL", "Firebase"],

        description:
            "I have developed a foundation in database concepts, including data relationships, database structures and data management. I recognise the importance of maintaining data accuracy and security within information systems.",

        evidence:
            "Database coursework and application development projects.",

        level: "Academic Practice"
    },

    {
        name: "Software Testing",
        icon: "fa-clipboard-check",
        tools: ["Manual Testing", "Test Cases"],

        description:
            "Through software testing coursework, I have learned to evaluate application functionality, prepare test cases and document observed results. This has strengthened my attention to detail and understanding of software quality.",

        evidence:
            "HubSpot manual software testing coursework.",

        level: "Practical Experience"
    }
];


/* ========================================
   INTERACTIVE TECHNICAL TOOLKIT
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const grid = document.getElementById("toolkit-grid");
    const detail = document.getElementById("toolkit-detail");

    if (!grid || !detail) return;

    function renderToolkit() {

        grid.innerHTML = technicalSkills.map((skill, index) => `

            <button
                type="button"
                class="toolkit-card"
                data-index="${index}"
                aria-pressed="false"
                aria-controls="toolkit-detail"
            >

                <div class="toolkit-card-top">

                    <span class="toolkit-icon">
                        <i class="fa-solid ${skill.icon}"
                           aria-hidden="true"></i>
                    </span>

                    <i class="fa-solid fa-arrow-up-right-from-square
                              toolkit-arrow"
                       aria-hidden="true"></i>

                </div>

                <h3>${skill.name}</h3>

                <div class="toolkit-tags">

                    ${skill.tools.map(tool => `
                        <span>${tool}</span>
                    `).join("")}

                </div>

            </button>

        `).join("");

    }


    function selectSkill(index) {

        const skill = technicalSkills[index];

        if (!skill) return;

        const cards = grid.querySelectorAll(".toolkit-card");

        cards.forEach((card, cardIndex) => {

            const isActive = cardIndex === index;

            card.classList.toggle("is-active", isActive);

            card.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        detail.innerHTML = `

            <div class="toolkit-detail-inner">

                <div class="toolkit-detail-header">

                    <div class="toolkit-detail-heading">

                        <i class="fa-solid ${skill.icon}"
                           aria-hidden="true"></i>

                        <h3>${skill.name}</h3>

                    </div>

                    <span class="toolkit-level">
                        ${skill.level}
                    </span>

                </div>

                <div class="toolkit-detail-grid">

                    <div class="toolkit-learning">

                        <h4>What I Have Learned</h4>

                        <p>${skill.description}</p>

                    </div>

                    <div class="toolkit-evidence">

                        <h4>
                            <i class="fa-regular fa-folder-open"></i>
                            Practical Experience
                        </h4>

                        <p>${skill.evidence}</p>

                    </div>

                </div>

            </div>

        `;

    }


    grid.addEventListener("click", event => {

        const card = event.target.closest(".toolkit-card");

        if (!card) return;

        selectSkill(Number(card.dataset.index));

    });


    renderToolkit();

    selectSkill(0);

});

/* ========================================
   TRANSFERABLE SKILLS DATA
======================================== */

const transferableSkills = [

    {
        name: "Leadership",
        icon: "fa-users",
        experience: "MeowHaven",
        role: "Group Project · Team Leader",

        description:
            "Leading a group development project has taught me the importance of coordinating responsibilities, listening to different perspectives and maintaining a shared direction. I am learning that effective leadership requires accountability, patience and clear communication.",

        learning:
            "Team coordination, responsibility and collaborative decision-making.",

        relevance:
            "These skills are relevant to a System Analyst when coordinating stakeholders, understanding project expectations and collaborating with development teams.",

        link: "projects.html",
        linkText: "Explore My Projects"
    },

    {
        name: "Communication",
        icon: "fa-comments",
        experience: "INP Printing",
        role: "Community Project",

        description:
            "Working with a local business owner helped me appreciate the importance of listening carefully and communicating ideas clearly. It also encouraged me to consider the needs of others before proposing a solution.",

        learning:
            "Active listening, professional communication and understanding client needs.",

        relevance:
            "Clear communication helps a System Analyst gather requirements, clarify expectations and explain technical information to different stakeholders.",

        link: "about.html",
        linkText: "Explore My Experiences"
    },

    {
        name: "Teamwork",
        icon: "fa-handshake",
        experience: "Collaborative Development",
        role: "Academic Group Projects",

        description:
            "Working on group assignments and development projects has exposed me to different working styles and approaches to problem-solving. These experiences have encouraged me to share responsibilities and remain open to constructive feedback.",

        learning:
            "Collaboration, adaptability and shared responsibility.",

        relevance:
            "A System Analyst works with developers, users and security specialists to ensure that system requirements are understood and addressed collectively.",

        link: "projects.html",
        linkText: "Explore My Projects"
    },

    {
        name: "Problem-solving",
        icon: "fa-puzzle-piece",
        experience: "Software Development",
        role: "Practical Development Experience",

        description:
            "Encountering errors during software development has encouraged me to investigate problems systematically. I have learned to review possible causes, test different solutions and recognise when further research is necessary.",

        learning:
            "Logical reasoning, troubleshooting and persistence.",

        relevance:
            "Problem-solving supports a System Analyst in investigating system limitations, evaluating alternatives and recommending practical improvements.",

        link: "projects.html",
        linkText: "Explore My Projects"
    },

    {
        name: "Analytical Thinking",
        icon: "fa-magnifying-glass-chart",
        experience: "HubSpot Software Testing",
        role: "Software Testing Coursework",

        description:
            "Preparing test cases and comparing expected results with actual system behaviour has strengthened my attention to detail. This experience has helped me understand the importance of making decisions based on documented observations.",

        learning:
            "Systematic evaluation, attention to detail and evidence-based reasoning.",

        relevance:
            "Analytical thinking is important when evaluating system requirements, identifying potential security risks and assessing whether a system meets its intended objectives.",

        link: "projects.html",
        linkText: "Explore My Projects"
    },

    {
        name: "Creativity",
        icon: "fa-palette",
        experience: "Multimedia & Design",
        role: "Organisational Experience",

        description:
            "My involvement in multimedia and creative design has allowed me to explore different ways of presenting information. I have learned to consider visual clarity, audience needs and the purpose behind each design decision.",

        learning:
            "Visual communication, creative thinking and audience awareness.",

        relevance:
            "Creativity supports a System Analyst in presenting system models, communicating complex information and exploring user-centred solutions.",

        link: "about.html",
        linkText: "Explore My Creative Work"
    }

];


/* ========================================
   TRANSFERABLE SKILLS INTERACTION
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const menu = document.getElementById("transfer-menu");
    const detail = document.getElementById("transfer-detail");

    if (!menu || !detail) return;

    menu.innerHTML = transferableSkills.map((skill, index) => `

        <button
            type="button"
            class="transfer-option"
            data-index="${index}"
            aria-pressed="false"
            aria-controls="transfer-detail"
        >

            <i class="fa-solid ${skill.icon}"
               aria-hidden="true"></i>

            <span>${skill.name}</span>

            <i class="fa-solid fa-chevron-right
                      transfer-chevron"
               aria-hidden="true"></i>

        </button>

    `).join("");


    function selectTransferSkill(index) {

        const skill = transferableSkills[index];

        if (!skill) return;

        menu.querySelectorAll(".transfer-option")
            .forEach((button, i) => {

                button.classList.toggle(
                    "is-active", i === index
                );

                button.setAttribute(
                    "aria-pressed", String(i === index)
                );

            });


        detail.innerHTML = `

            <div class="transfer-detail-inner">

                <div class="transfer-detail-top">

                    <div class="transfer-main-icon">
                        <i class="fa-solid ${skill.icon}"
                           aria-hidden="true"></i>
                    </div>

                    <span class="transfer-counter">
                        ${String(index + 1).padStart(2, "0")}
                        /
                        ${String(transferableSkills.length)
                            .padStart(2, "0")}
                    </span>

                </div>

                <p class="transfer-detail-label">
                    TRANSFERABLE SKILL
                </p>

                <h3>${skill.name}</h3>

                <p class="transfer-role">
                    ${skill.role}
                </p>

                <p class="transfer-description">
                    ${skill.description}
                </p>

                <div class="transfer-information">

                    <div class="transfer-info-card">

                        <h4>
                            <i class="fa-regular fa-folder-open"></i>
                            Supporting Experience
                        </h4>

                        <p>${skill.experience}</p>

                        <a href="${skill.link}">
                            ${skill.linkText}
                            <i class="fa-solid fa-arrow-right"></i>
                        </a>

                    </div>

                    <div class="transfer-info-card">

                        <h4>
                            <i class="fa-solid fa-seedling"></i>
                            What I Have Learned
                        </h4>

                        <p>${skill.learning}</p>

                    </div>

                </div>

                <div class="transfer-relevance">

                    <h4>
                        <i class="fa-regular fa-compass"></i>
                        Career Relevance
                    </h4>

                    <p>${skill.relevance}</p>

                </div>

            </div>

        `;

    }


    menu.addEventListener("click", event => {

        const button = event.target.closest(".transfer-option");

        if (!button) return;

        selectTransferSkill(Number(button.dataset.index));

    });

    selectTransferSkill(0);

});

/* ========================================
   COMPETENCY GAP DATA
======================================== */

const competencyGaps = [

    {
        name: "Network Security",
        icon: "fa-shield-halved",
        shortName: "Network",
        level: "Foundation",

        current:
            "My coursework has introduced me to network security concepts, common threats and basic protective measures. However, my practical experience with network analysis and security configuration remains limited.",

        target:
            "Develop the ability to understand network security requirements, recognise potential vulnerabilities and recommend appropriate security controls during system analysis.",

        action:
            "Complete practical networking exercises using Wireshark and Cisco Packet Tracer, and document my observations from each exercise."
    },

    {
        name: "Requirements Engineering",
        icon: "fa-file-lines",
        shortName: "Requirements",
        level: "Academic Practice",

        current:
            "I have experience with system modelling and documentation through academic coursework, including UML, ERD, DFD and SRS. I still need more practice in gathering and validating complex requirements.",

        target:
            "Produce clear, structured and traceable system requirements that address both functional needs and security considerations.",

        action:
            "Develop a comprehensive SRS for an academic project, including security requirements, acceptance criteria and a requirements traceability matrix."
    },

    {
        name: "Security Risk Assessment",
        icon: "fa-magnifying-glass-chart",
        shortName: "Risk",
        level: "Early Exploration",

        current:
            "Studying cybersecurity incidents has helped me recognise the consequences of security weaknesses. However, I have limited experience conducting structured security risk assessments.",

        target:
            "Identify potential threats, evaluate their likelihood and impact, and document suitable mitigation measures during system planning.",

        action:
            "Explore threat modelling techniques and prepare a security risk register for a selected application."
    },

    {
        name: "Identity & Access Management",
        icon: "fa-key",
        shortName: "Access",
        level: "Currently Developing",

        current:
            "Application development projects have introduced me to authentication and different user roles. I would like to develop a deeper understanding of secure access management.",

        target:
            "Define appropriate authentication, authorisation and role-based access control requirements that protect sensitive information.",

        action:
            "Create an access control matrix for a multi-role application and prepare test cases to verify user permissions."
    },

    {
        name: "Stakeholder Communication",
        icon: "fa-comments",
        shortName: "Communication",
        level: "Practical Experience",

        current:
            "My group projects and community engagement have provided opportunities to communicate with teammates and understand different needs. I have yet to gain formal experience in professional requirements discussions.",

        target:
            "Conduct structured stakeholder interviews, clarify business needs and communicate technical requirements in an understandable manner.",

        action:
            "Practise requirements elicitation through simulated stakeholder interviews, meeting documentation and requirements validation."
    }

];


/* ========================================
   GROWTH JOURNAL INTERACTION
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const navigation =
        document.getElementById("growth-navigation");

    const detail =
        document.getElementById("growth-detail");

    const counter =
        document.getElementById("growth-counter");

    const previous =
        document.getElementById("growth-prev");

    const next =
        document.getElementById("growth-next");

    const dots =
        document.getElementById("growth-dots");

    if (
        !navigation || !detail || !counter ||
        !previous || !next || !dots
    ) return;

    let currentIndex = 0;


    /* Generate navigation */

    navigation.innerHTML = competencyGaps.map(
        (gap, index) => `

        <button type="button"
                class="growth-option"
                data-index="${index}"
                aria-label="${gap.name}"
                aria-pressed="false"
                aria-controls="growth-detail">

            <i class="fa-solid ${gap.icon}"
               aria-hidden="true"></i>

            <span>${gap.shortName}</span>

        </button>

    `).join("");


    /* Generate journal dots */

    dots.innerHTML = competencyGaps.map(() => `

        <span class="growth-dot"></span>

    `).join("");


    /* Display selected competency */

    function showCompetency(index) {

        if (
            index < 0 ||
            index >= competencyGaps.length
        ) return;

        currentIndex = index;

        const gap = competencyGaps[index];

        counter.textContent =
            String(index + 1).padStart(2, "0")
            + " / " +
            String(competencyGaps.length)
                .padStart(2, "0");


        navigation.querySelectorAll(".growth-option")
            .forEach((button, i) => {

                button.classList.toggle(
                    "is-active", i === index
                );

                button.setAttribute(
                    "aria-pressed", String(i === index)
                );

            });


        dots.querySelectorAll(".growth-dot")
            .forEach((dot, i) => {

                dot.classList.toggle(
                    "is-active", i === index
                );

            });


        detail.innerHTML = `

            <div class="growth-detail-inner">

                <div class="growth-detail-heading">

                    <h3>${gap.name}</h3>

                    <span class="growth-level">
                        ${gap.level}
                    </span>

                </div>

                <div class="growth-comparison">

                    <div class="growth-comparison-card
                                growth-current">

                        <div class="growth-card-heading">

                            <i class="fa-solid
                                      fa-location-dot"></i>

                            <h4>Where I Am</h4>

                        </div>

                        <p>${gap.current}</p>

                    </div>

                    <div class="growth-comparison-card
                                growth-target">

                        <div class="growth-card-heading">

                            <i class="fa-solid fa-flag"></i>

                            <h4>Where I Want to Be</h4>

                        </div>

                        <p>${gap.target}</p>

                    </div>

                </div>

                <div class="growth-action">

                    <div class="growth-card-heading">

                        <i class="fa-solid fa-route"></i>

                        <h4>How I Plan to Improve</h4>

                    </div>

                    <p>${gap.action}</p>

                </div>

            </div>

        `;


        previous.disabled = index === 0;

        next.disabled =
            index === competencyGaps.length - 1;

    }


    /* Navigation events */

    navigation.addEventListener("click", event => {

        const button =
            event.target.closest(".growth-option");

        if (!button) return;

        showCompetency(Number(button.dataset.index));

    });


    previous.addEventListener("click", () => {

        showCompetency(currentIndex - 1);

    });


    next.addEventListener("click", () => {

        showCompetency(currentIndex + 1);

    });


    showCompetency(0);

});

/* ========================================
   PERSONAL CAREER DEVELOPMENT PLAN
======================================== */

const careerRoadmap = [

    {
        year: "2026",
        label: "Foundation",
        icon: "fa-book-open",
        period: "December 2026 – March 2027",

        title: "Building My Foundation",

        goal:
            "Strengthen my understanding of system analysis and network security, particularly in areas that support secure system planning and requirements development.",

        actions: [
            "Complete at least three practical networking exercises using Wireshark and Cisco Packet Tracer.",
            "Prepare an SRS that includes security requirements and acceptance criteria."
        ],

        evidence:
            "Three documented networking exercises and an updated Software Requirements Specification."
    },

    {
        year: "2027",
        label: "Application",
        icon: "fa-laptop-code",
        period: "April – August 2027",

        title: "Putting Knowledge into Practice",

        goal:
            "Apply my analytical and security knowledge through practical development projects while improving my ability to evaluate system risks.",

        actions: [
            "Prepare a security risk register for an academic application.",
            "Develop an access control matrix and at least five test cases to evaluate user permissions."
        ],

        evidence:
            "A security risk register, access control matrix and documented security-related test cases."
    },

    {
        year: "2027",
        label: "Preparation",
        icon: "fa-briefcase",
        period: "September – December 2027",

        title: "Developing Professional Readiness",

        goal:
            "Develop stronger professional communication and documentation skills while expanding my understanding of cybersecurity practices.",

        actions: [
            "Conduct at least two simulated stakeholder interviews and document the requirements.",
            "Complete one introductory cybersecurity course from a recognised learning platform."
        ],

        evidence:
            "Interview records, validated requirements documentation and course completion evidence."
    },

    {
        year: "2028",
        label: "Career",
        icon: "fa-graduation-cap",
        period: "January 2028 – Graduation",

        title: "Taking the Next Step",

        goal:
            "Prepare for the transition from university to professional employment by demonstrating my technical, analytical and communication abilities.",

        actions: [
            "Complete my final year project and organise relevant evidence in my professional portfolio.",
            "Update my resume, practise at least two mock interviews and explore suitable entry-level System Analyst positions."
        ],

        evidence:
            "Final year project documentation, an updated portfolio, professional resume and mock interview records."
    }

];


/* ========================================
   ROADMAP INTERACTION
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const stages =
        document.getElementById("roadmap-stages");

    const detail =
        document.getElementById("roadmap-detail");

    const line =
        document.getElementById("roadmap-line-fill");

    const previous =
        document.getElementById("roadmap-prev");

    const next =
        document.getElementById("roadmap-next");

    const counter =
        document.getElementById("roadmap-counter");

    if (
        !stages || !detail || !line ||
        !previous || !next || !counter
    ) return;

    let activeStage = 0;


    /* Generate timeline checkpoints */

    stages.innerHTML = careerRoadmap.map(
        (stage, index) => `

        <button type="button"
                class="roadmap-stage"
                data-index="${index}"
                aria-pressed="false"
                aria-controls="roadmap-detail"
                aria-label="${stage.label}: ${stage.period}">

            <span class="roadmap-node">

                <i class="fa-solid ${stage.icon}"
                   aria-hidden="true"></i>

            </span>

            <span class="roadmap-year">
                ${stage.year}
            </span>

            <span class="roadmap-stage-label">
                ${stage.label}
            </span>

        </button>

    `).join("");


    /* Display selected stage */

    function showRoadmapStage(index) {

        if (
            index < 0 ||
            index >= careerRoadmap.length
        ) return;

        activeStage = index;

        const stage = careerRoadmap[index];


        stages.querySelectorAll(".roadmap-stage")
            .forEach((button, i) => {

                button.classList.toggle(
                    "is-active", i === index
                );

                button.classList.toggle(
                    "is-passed", i < index
                );

                button.setAttribute(
                    "aria-pressed",
                    String(i === index)
                );

            });


        line.style.width =
            `${index / (careerRoadmap.length - 1) * 100}%`;


        counter.textContent =
            String(index + 1).padStart(2, "0")
            + " / " +
            String(careerRoadmap.length).padStart(2, "0");


        detail.innerHTML = `

            <div class="roadmap-detail-inner">

                <div class="roadmap-detail-header">

                    <div class="roadmap-detail-title">

                        <p class="roadmap-chapter">

                            CHAPTER
                            ${String(index + 1).padStart(2, "0")}

                        </p>

                        <h3>${stage.title}</h3>

                        <p class="roadmap-period">

                            <i class="fa-regular fa-calendar"></i>

                            ${stage.period}

                        </p>

                    </div>

                    <div class="roadmap-detail-icon">

                        <i class="fa-solid ${stage.icon}"></i>

                    </div>

                </div>


                <div class="roadmap-goal">

                    <h4>My Goal</h4>

                    <p>${stage.goal}</p>

                </div>


                <div class="roadmap-information">

                    <div class="roadmap-action-card">

                        <h4>

                            <i class="fa-solid fa-list-check"></i>

                            Action Plan

                        </h4>

                        <ul>

                            ${stage.actions.map(action => `

                                <li>

                                    <i class="fa-regular fa-circle"></i>

                                    <span>${action}</span>

                                </li>

                            `).join("")}

                        </ul>

                    </div>


                    <div class="roadmap-evidence-card">

                        <h4>

                            <i class="fa-regular fa-folder-open"></i>

                            Expected Evidence

                        </h4>

                        <p>${stage.evidence}</p>

                        <span class="roadmap-planned">

                            <i class="fa-regular fa-clock"></i>

                            Planned outcome

                        </span>

                    </div>

                </div>

            </div>

        `;


        previous.disabled = index === 0;

        next.disabled =
            index === careerRoadmap.length - 1;

    }


    /* Timeline click */

    stages.addEventListener("click", event => {

        const button =
            event.target.closest(".roadmap-stage");

        if (!button) return;

        showRoadmapStage(Number(button.dataset.index));

    });


    previous.addEventListener("click", () => {

        showRoadmapStage(activeStage - 1);

    });


    next.addEventListener("click", () => {

        showRoadmapStage(activeStage + 1);

    });


    showRoadmapStage(0);

});

/* ========================================
   PERSONAL REFLECTION DATA
======================================== */

const personalReflections = [

    {
        file: "01-discovery.md",
        shortName: "Discovery",
        icon: "fa-compass",

        title: "Discovering My Direction",

        question:
            "What did you learn about your selected career?",

        paragraphs: [

            "Through my career exploration, I have learned that the role of a System Analyst extends beyond understanding technology. It requires the ability to identify problems, understand organisational needs and translate those needs into meaningful system requirements.",

            "This exploration has helped me recognise how my interest in software development, system design and analytical thinking can contribute to a career that connects technical solutions with real user needs."

        ],

        takeaway:
            "Understanding the problem is an essential part of developing the right solution.",

        tags: [
            "System Analysis",
            "Career Discovery"
        ]
    },

    {
        file: "02-security.md",
        shortName: "Security",
        icon: "fa-shield-halved",

        title: "Seeing Security Differently",

        question:
            "How has your understanding of network security changed?",

        paragraphs: [

            "Studying network security has changed the way I evaluate information systems. Previously, I placed greater emphasis on functionality and whether a system could perform its intended tasks. I now recognise that reliability also depends on how well a system protects its information and users.",

            "Exploring cybersecurity incidents has helped me understand why authentication, access control and secure communication should be considered during system planning rather than treated as additional features after development."

        ],

        takeaway:
            "Security should be considered from the beginning of system development.",

        tags: [
            "Network Security",
            "Secure System Design"
        ]
    },

    {
        file: "03-strengths.md",
        shortName: "Strengths",
        icon: "fa-lightbulb",

        title: "Recognising What I Bring",

        question:
            "Which of your existing skills could help you enter this career?",

        paragraphs: [

            "My academic experience in programming, database management, system modelling and software testing provides a foundation for understanding how information systems are designed and evaluated.",

            "Working on projects such as MeowHaven and participating in community engagement activities have also encouraged me to develop communication, teamwork and problem-solving skills. I believe these abilities will support my future responsibilities in understanding requirements and collaborating with different stakeholders."

        ],

        takeaway:
            "Technical knowledge becomes more valuable when supported by communication and analytical skills.",

        tags: [
            "Transferable Skills",
            "Collaboration"
        ]
    },

    {
        file: "04-growth.md",
        shortName: "Growth",
        icon: "fa-seedling",

        title: "Acknowledging My Limitations",

        question:
            "What is your most important competency gap?",

        paragraphs: [

            "My most important competency gap is the practical application of security risk assessment. Although my coursework has introduced me to security threats and protective measures, I still need experience in identifying vulnerabilities, evaluating risks and documenting appropriate security requirements.",

            "As an aspiring System Analyst, I want to develop the ability to recognise security concerns during requirements analysis and communicate them effectively to technical teams. Strengthening this competency will help me contribute to more secure and reliable system designs."

        ],

        takeaway:
            "Recognising my limitations allows me to focus on meaningful and realistic improvements.",

        tags: [
            "Risk Assessment",
            "Continuous Learning"
        ]
    },

    {
        file: "05-commitment.md",
        shortName: "Commitment",
        icon: "fa-flag",

        title: "Turning Reflection into Action",

        question:
            "What is the first action you are personally committed to taking?",

        paragraphs: [

            "My first commitment is to complete and document an introductory network analysis exercise using Wireshark within the next month. I want to become more familiar with network traffic and understand how communication between systems can be examined.",

            "I intend to record my observations, reflect on what I have learned and include the completed exercise as evidence in my portfolio. This will provide a practical starting point for the development goals outlined in my career roadmap."

        ],

        takeaway:
            "My professional development begins with a specific action that I can complete and evaluate.",

        tags: [
            "Practical Learning",
            "Personal Commitment"
        ]
    }

];


/* ========================================
   REFLECTION STUDIO INTERACTION
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const files =
        document.getElementById("reflection-files");

    const filename =
        document.getElementById("reflection-filename");

    const reflectionDocument =
        document.getElementById("reflection-document");

    const counter =
        document.getElementById("reflection-counter");

    if (
        !files ||
        !filename ||
        !reflectionDocument ||
        !counter
    ) return;


    /* Generate file explorer */

    files.innerHTML = personalReflections.map(
        (reflection, index) => `

        <button type="button"
                class="reflection-file"
                data-index="${index}"
                aria-pressed="false"
                aria-controls="reflection-document">

            <i class="fa-brands fa-markdown"
               aria-hidden="true"></i>

            <span class="reflection-full-name">
                ${reflection.file}
            </span>

            <span class="reflection-short-name">
                ${reflection.shortName}
            </span>

        </button>

    `).join("");


    /* Open reflection file */

    function openReflection(index) {

        const reflection = personalReflections[index];

        if (!reflection) return;

        const number =
            String(index + 1).padStart(2, "0");

        filename.textContent = reflection.file;

        counter.textContent =
            number + " / " +
            String(personalReflections.length)
                .padStart(2, "0");


        files.querySelectorAll(".reflection-file")
            .forEach((button, i) => {

                button.classList.toggle(
                    "is-active", i === index
                );

                button.setAttribute(
                    "aria-pressed",
                    String(i === index)
                );

            });


        reflectionDocument.innerHTML = `

            <div class="reflection-document-inner">

                <p class="reflection-code-comment">

                    // reflection_${number}

                </p>

                <div class="reflection-document-heading">

                    <div>

                        <p class="reflection-document-label">
                            PERSONAL REFLECTION
                        </p>

                        <h3>${reflection.title}</h3>

                    </div>

                    <div class="reflection-document-icon">

                        <i class="fa-solid ${reflection.icon}"
                           aria-hidden="true"></i>

                    </div>

                </div>


                <div class="reflection-question">

                    <span>Q${number}.</span>

                    <p>${reflection.question}</p>

                </div>


                <div class="reflection-writing">

                    ${reflection.paragraphs.map(
                        paragraph => `<p>${paragraph}</p>`
                    ).join("")}

                </div>


                <div class="reflection-takeaway">

                    <span class="reflection-return">
                        return: key_takeaway
                    </span>

                    <p>${reflection.takeaway}</p>

                </div>


                <div class="reflection-tags">

                    ${reflection.tags.map(
                        tag => `<span>${tag}</span>`
                    ).join("")}

                </div>


                <p class="reflection-code-comment
                          reflection-end-comment">

                    /* End of reflection */

                </p>

            </div>

        `;

    }


    files.addEventListener("click", event => {

        const button =
            event.target.closest(".reflection-file");

        if (!button) return;

        openReflection(Number(button.dataset.index));

    });


    openReflection(0);

});