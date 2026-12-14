/* ========================================
   PROJECT PAGE DATA
   ======================================== */

let projectData = [];
let automaticProgress = null;

async function loadAutomaticProgress() {

    try {

        const response = await fetch(
            "data/progress.json",
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error("Progress unavailable.");
        }

        const data = await response.json();

        if (
            data.projectId !== "dhira-portfolio" ||
            !Number.isFinite(data.progress) ||
            data.progress < 0 ||
            data.progress > 100
        ) {
            throw new Error("Invalid progress data.");
        }

        automaticProgress = data;

    } catch (error) {

        automaticProgress = null;

        console.warn(
            "Automatic progress unavailable:",
            error
        );

    }
}

/* CALCULATE PROJECT PROGRESS */

function getProjectProgress(project) {

    if (project.id === "dhira-portfolio") {

        return automaticProgress
            ? automaticProgress.progress
            : null;

    }

    const milestones = project.milestones || [];

    if (milestones.length === 0) {
        return null;
    }

    const completed = milestones.filter(
        milestone => milestone.completed === true
    ).length;

    return Math.round(
        (completed / milestones.length) * 100
    );
}


/* DETERMINE PROJECT STATUS */

function getProjectStatus(project) {

    const progress = getProjectProgress(project);

    if (progress === 100) {
        return "completed";
    }

    if (progress !== null && progress > 0) {
        return "in-progress";
    }

    return project.status || "unknown";
}


/* LOAD PROJECT DATA */

async function loadProjects() {

    try {

        const response = await fetch("data/projects.json");

        if (!response.ok) {
            throw new Error("Unable to load project data.");
        }

        projectData = await response.json();

        if (!Array.isArray(projectData)) {
            throw new Error("Invalid project data format.");
        }

        await loadAutomaticProgress();
        
        renderProjectStatistics();
        initialiseArchive();

    } catch (error) {

        console.error("Project loading error:", error);

        document.getElementById(
            "project-data-message"
        ).textContent = "Project data is currently unavailable.";

    }
}


/* RENDER PROJECT STATISTICS */

function renderProjectStatistics() {

    const totalProjects = projectData.length;

    const ongoingProjects = projectData.filter(
        project => getProjectStatus(project) === "in-progress"
    ).length;

    const categories = new Set(
        projectData
            .map(project => project.category)
            .filter(Boolean)
    );

    document.getElementById(
        "total-projects"
    ).textContent = String(totalProjects).padStart(2, "0");

    document.getElementById(
        "ongoing-projects"
    ).textContent = String(ongoingProjects).padStart(2, "0");

    document.getElementById(
        "total-categories"
    ).textContent = String(categories.size).padStart(2, "0");

}


/* ========================================
   PROJECT ARCHIVE STATE
   ======================================== */

let archiveCategory = "all";
let archiveStatus = "all";
let archiveKeyword = "";
let archivePage = 1;
let archiveTotalPages = 1;

const archivePerPage = 6;


/* STATUS LABELS */

const projectStatusLabels = {
    "completed": "Completed",
    "in-progress": "In Development",
    "prototype": "Prototype",
    "planned": "Planned",
    "unknown": "Not Specified"
};


/* AUTOMATIC CATEGORY FILTERS */

function renderArchiveCategories() {

    const container = document.getElementById(
        "archive-categories"
    );

    const categories = [
        "all",
        ...new Set(
            projectData
                .map(project => project.category)
                .filter(Boolean)
        )
    ];

    container.replaceChildren();

    categories.forEach(category => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "archive-category";

        const count = category === "all"
            ? projectData.length
            : projectData.filter(
                project => project.category === category
            ).length;

        const label = category === "all"
            ? "All Projects"
            : category;

        button.textContent = `${label} (${count})`;

        const isActive = category === archiveCategory;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

        button.addEventListener("click", () => {

            archiveCategory = category;
            archivePage = 1;

            renderArchiveCategories();
            renderArchive();

        });

        container.appendChild(button);

    });

}

/* ========================================
   CREATE PROJECT FOLDER
   ======================================== */

function createArchiveCard(project) {

    const card = document.createElement("article");

    card.className = "archive-folder";
    card.dataset.category = project.category || "";

    card.innerHTML = `

        <div class="archive-folder-tab">

            <i class="fa-solid fa-folder"
               aria-hidden="true"></i>

            <span></span>

        </div>

        <div class="archive-folder-body">

            <div class="archive-image">

                <img hidden>

                <i class="fa-regular fa-folder-open
                          archive-placeholder"
                   aria-hidden="true"></i>

            </div>

            <span class="archive-project-status"></span>

            <h3 class="archive-project-title"></h3>

            <p class="archive-project-subtitle"></p>

            <div class="archive-technologies"></div>

<div class="archive-progress" hidden>

    <div class="archive-progress-header">

        <span>Development Progress</span>

        <strong class="archive-progress-value">
            0%
        </strong>

    </div>

    <div class="archive-progress-track"
         role="progressbar"
         aria-label="Development progress"
         aria-valuemin="0"
         aria-valuemax="100"
         aria-valuenow="0">

        <div class="archive-progress-fill"></div>

    </div>

    <p class="archive-progress-description"></p>

    <div class="archive-progress-source" hidden>

        <i class="fa-brands fa-github"
           aria-hidden="true"></i>

        <span>Synced with GitHub</span>

    </div>

</div>

            <a class="archive-open">

                Open Project

                <i class="fa-solid
                          fa-arrow-up-right-from-square"
                   aria-hidden="true"></i>

            </a>

        </div>
    `;

/* FEATURED BADGE */

if (project.featured === true) {

    const featuredBadge = document.createElement("span");

    featuredBadge.className = "archive-featured-badge";

    featuredBadge.innerHTML = `
        <i class="fa-solid fa-star"
           aria-hidden="true"></i>
        Featured
    `;

    card.querySelector(".archive-image")
        .appendChild(featuredBadge);

}

    /* CATEGORY */

    card.querySelector(
        ".archive-folder-tab span"
    ).textContent = project.category || "Other";


    /* PROJECT STATUS */

    const status = getProjectStatus(project);

    const statusElement = card.querySelector(
        ".archive-project-status"
    );

    statusElement.dataset.status = status;

    statusElement.textContent =
        `● ${projectStatusLabels[status] || "Not Specified"}`;


    /* PROJECT INFORMATION */

    card.querySelector(
        ".archive-project-title"
    ).textContent = project.title;

    card.querySelector(
        ".archive-project-subtitle"
    ).textContent = project.subtitle;


    /* TECHNOLOGIES */

    const techContainer = card.querySelector(
        ".archive-technologies"
    );

    (project.technologies || []).forEach(technology => {

        const tag = document.createElement("span");

        tag.className = "archive-tech-tag";
        tag.textContent = technology;

        techContainer.appendChild(tag);

    });

    techContainer.hidden = !techContainer.children.length;



    /* PROJECT PROGRESS */

const progress = getProjectProgress(project);

const progressContainer = card.querySelector(
    ".archive-progress"
);

if (progress !== null) {

    progressContainer.hidden = false;

    progressContainer.querySelector(
        ".archive-progress-value"
    ).textContent = `${progress}%`;

    progressContainer.querySelector(
        ".archive-progress-fill"
    ).style.width = `${progress}%`;

    progressContainer.querySelector(
        ".archive-progress-track"
    ).setAttribute("aria-valuenow", progress);

    progressContainer.dataset.status = status;

    const description = progressContainer.querySelector(
        ".archive-progress-description"
    );

    if (
        project.id === "dhira-portfolio" &&
        automaticProgress
    ) {

        description.textContent =
            `${automaticProgress.completedMilestones} of ` +
            `${automaticProgress.totalMilestones} milestones completed`;

        progressContainer.querySelector(
            ".archive-progress-source"
        ).hidden = false;

    } else {

        const milestones = project.milestones || [];

        const completed = milestones.filter(
            milestone => milestone.completed === true
        ).length;

        description.textContent =
            `${completed} of ${milestones.length} milestones completed`;

    }

}

    /* COVER IMAGE */

    const image = card.querySelector("img");

    const placeholder = card.querySelector(
        ".archive-placeholder"
    );

    image.alt = `${project.title} project preview`;

    if (project.cover) {

        image.addEventListener("load", () => {

            image.hidden = false;
            placeholder.hidden = true;

        });

        image.addEventListener("error", () => {

            image.hidden = true;
            placeholder.hidden = false;

        });

        image.src = project.cover;

    }


    /* PROJECT DETAIL LINK */

    const link = card.querySelector(".archive-open");

    link.href =
        `project-detail.html?id=${encodeURIComponent(project.id)}`;

    link.setAttribute(
        "aria-label",
        `Open ${project.title} project`
    );

    return card;

}

/* ========================================
   FILTER AND RENDER PROJECTS
   ======================================== */

function renderArchive() {

    const container = document.getElementById(
        "archive-grid"
    );

    const filteredProjects = projectData.filter(project => {

        const matchesCategory =
            archiveCategory === "all" ||
            project.category === archiveCategory;

        const matchesStatus =
            archiveStatus === "all" ||
            getProjectStatus(project) === archiveStatus;

        const searchableText = [

            project.title,
            project.subtitle,
            project.category,
            project.type,
            project.role,
            ...(project.technologies || [])

        ].filter(Boolean).join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(archiveKeyword);

        return matchesCategory &&
               matchesStatus &&
               matchesSearch;

    });


    /* CALCULATE PAGINATION */

    archiveTotalPages = Math.max(

        1,

        Math.ceil(
            filteredProjects.length / archivePerPage
        )

    );

    archivePage = Math.min(
        archivePage,
        archiveTotalPages
    );

    const start = (archivePage - 1) * archivePerPage;

    const visibleProjects = filteredProjects.slice(
        start,
        start + archivePerPage
    );


    /* DISPLAY PROJECT CARDS */

    container.replaceChildren();

    visibleProjects.forEach(project => {

        container.appendChild(
            createArchiveCard(project)
        );

    });


    /* PROJECT COUNTER */

    document.getElementById(
        "archive-count"
    ).textContent =
        `${filteredProjects.length} of ${projectData.length} projects`;


    /* EMPTY STATE */

    document.getElementById(
        "archive-empty"
    ).hidden = filteredProjects.length > 0;


    /* PAGINATION CONTROLS */

    document.getElementById(
        "archive-pagination"
    ).hidden = archiveTotalPages <= 1;

    document.getElementById(
        "archive-page"
    ).textContent =
        `Page ${archivePage} of ${archiveTotalPages}`;

    document.getElementById(
        "archive-prev"
    ).disabled = archivePage <= 1;

    document.getElementById(
        "archive-next"
    ).disabled = archivePage >= archiveTotalPages;

}

/* ========================================
   INITIALISE PROJECT ARCHIVE
   ======================================== */

function initialiseArchive() {

    const searchInput = document.getElementById(
        "archive-search"
    );

    const statusSelect = document.getElementById(
        "archive-status"
    );


    /* LIVE SEARCH */

    searchInput.addEventListener("input", () => {

        archiveKeyword =
            searchInput.value.trim().toLowerCase();

        archivePage = 1;

        renderArchive();

    });


    /* STATUS FILTER */

    statusSelect.addEventListener("change", () => {

        archiveStatus = statusSelect.value;

        archivePage = 1;

        renderArchive();

    });


    /* RESET FILTERS */

    document.getElementById(
        "archive-reset"
    ).addEventListener("click", () => {

        archiveCategory = "all";
        archiveStatus = "all";
        archiveKeyword = "";
        archivePage = 1;

        searchInput.value = "";
        statusSelect.value = "all";

        renderArchiveCategories();
        renderArchive();

    });


    /* PREVIOUS PAGE */

    document.getElementById(
        "archive-prev"
    ).addEventListener("click", () => {

        if (archivePage > 1) {

            archivePage--;

            renderArchive();

        }

    });


    /* NEXT PAGE */

    document.getElementById(
        "archive-next"
    ).addEventListener("click", () => {

        if (archivePage < archiveTotalPages) {

            archivePage++;

            renderArchive();

        }

    });


    /* FIRST RENDER */

    renderArchiveCategories();
    renderArchive();

}

/* INITIALISE PROJECT PAGE */

loadProjects();