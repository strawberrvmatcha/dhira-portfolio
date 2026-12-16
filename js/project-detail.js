/* ========================================
   DYNAMIC PROJECT DETAIL PAGE
   ======================================== */

const loadingState = document.getElementById(
    "project-loading"
);

const errorState = document.getElementById(
    "project-error"
);

const detailContent = document.getElementById(
    "project-detail-content"
);


/* GET PROJECT ID FROM URL */

const urlParams = new URLSearchParams(
    window.location.search
);

const projectId = urlParams.get("id");


/* LOAD PROJECT DATA */

async function loadProjectDetail() {

    try {

        if (!projectId) {
            throw new Error("Missing project ID.");
        }

        const response = await fetch(
            "data/projects.json",
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error("Unable to load projects.");
        }

        const data = await response.json();

        const projects = Array.isArray(data)
            ? data
            : data.projects;

        if (!Array.isArray(projects)) {
            throw new Error("Invalid project data.");
        }

        const project = projects.find(
            item => item.id === projectId
        );

        if (!project) {
            throw new Error("Project not found.");
        }

        console.log("Selected project:", project);

        await renderProjectDetail(project);

        loadingState.hidden = true;
        detailContent.hidden = false;

    } catch (error) {

        console.error(error);

        loadingState.hidden = true;
        errorState.hidden = false;

    }

}


/* TEMPORARY PROJECT DISPLAY */

async function renderProjectDetail(project) {

    document.title = `${project.title} | Dhira`;

    /* PROJECT STATUS */

    const statusLabels = {
        "in-progress": "In Development",
        "completed": "Completed",
        "planned": "Planned",
        "unknown": "Not Specified"
    };

    let status = statusLabels[project.status]
        || "Not Specified";

    let progressData = null;

    /* AUTOMATIC GITHUB PROGRESS */

    if (project.id === "dhira-portfolio") {

        try {

            const response = await fetch(
                "data/progress.json",
                { cache: "no-store" }
            );

            if (response.ok) {

                const data = await response.json();

                if (
                    data.projectId === project.id &&
                    Number.isFinite(data.progress) &&
                    data.progress >= 0 &&
                    data.progress <= 100
                ) {
                    progressData = data;
                    status = data.status;
                }

            }

        } catch (error) {

            console.warn("Progress unavailable:", error);

        }

    }

    /* PROJECT HERO STRUCTURE */

    detailContent.innerHTML = `

        <section class="detail-hero">

            <span class="detail-label">
                BEHIND THE PROJECT
            </span>

            <h1 class="section-title"
                id="detail-title"></h1>

            <p id="detail-subtitle"></p>

            <span id="detail-status"
                  class="detail-status"></span>

            <div class="hero-divider"
                 aria-hidden="true">

                <span class="divider-line"></span>
                <span class="divider-symbol">✦</span>
                <span class="divider-line"></span>

            </div>

            <div class="detail-cover">

                <img id="detail-cover-image"
                     alt="" hidden>

                <div id="detail-cover-placeholder">

                    <i class="fa-regular fa-folder-open"></i>

                    <p>Project Preview</p>

                </div>

            </div>

            <div class="detail-info-grid">

                <article class="detail-info-card">

                    <i class="fa-solid fa-user"></i>

                    <span>My Role</span>

                    <h3 id="detail-role"></h3>

                </article>

                <article class="detail-info-card">

                    <i class="fa-solid fa-users"></i>

                    <span>Project Type</span>

                    <h3 id="detail-type"></h3>

                </article>

                <article class="detail-info-card">

                    <i class="fa-solid fa-laptop-code"></i>

                    <span>Category</span>

                    <h3 id="detail-category"></h3>

                </article>

            </div>

            <div id="detail-progress"
                 class="detail-progress" hidden>

                <div class="detail-progress-header">

                    <span>Development Progress</span>

                    <strong id="detail-progress-value"></strong>

                </div>

                <progress id="detail-progress-bar"
                          max="100"
                          value="0"
                          aria-label="Development progress">
                </progress>

                <p id="detail-progress-description"></p>

                <span class="detail-sync">

                    <i class="fa-brands fa-github"></i>

                    Synced with GitHub

                </span>

            </div>

        </section>

        <section class="detail-overview">

            <span class="detail-label">
                01 / THE INTRODUCTION
            </span>

            <h2>Project Overview</h2>

            <p id="detail-overview-text"></p>

            <div id="detail-tech-section">

                <h3>Technology Stack</h3>

                <div id="detail-technologies"></div>

            </div>

        </section>

    `;

    /* INSERT PROJECT DATA */

    document.getElementById("detail-title")
        .textContent = project.title;

    document.getElementById("detail-subtitle")
        .textContent = project.subtitle || "";

    document.getElementById("detail-status")
        .textContent = `● ${status}`;

    document.getElementById("detail-role")
        .textContent = project.role || "Not Specified";

    document.getElementById("detail-type")
        .textContent = project.type || "Not Specified";

    document.getElementById("detail-category")
        .textContent = project.category || "Not Specified";

    document.getElementById("detail-overview-text")
        .textContent = project.overview || project.subtitle || "";


    /* COVER IMAGE */

    const coverImage = document.getElementById(
        "detail-cover-image"
    );

    const placeholder = document.getElementById(
        "detail-cover-placeholder"
    );

    if (project.cover) {

        coverImage.onload = () => {

            coverImage.hidden = false;
            placeholder.hidden = true;

        };

        coverImage.onerror = () => {

            coverImage.hidden = true;
            placeholder.hidden = false;

        };

        coverImage.alt = `${project.title} preview`;
        coverImage.src = project.cover;

    }


    /* TECHNOLOGY STACK */

    const techContainer = document.getElementById(
        "detail-technologies"
    );

    const technologies = project.technologies || [];

    technologies.forEach(technology => {

        const tag = document.createElement("span");

        tag.className = "detail-tech-tag";
        tag.textContent = technology;

        techContainer.appendChild(tag);

    });

    document.getElementById("detail-tech-section")
        .hidden = technologies.length === 0;


    /* DISPLAY AUTOMATIC PROGRESS */

    if (progressData) {

        document.getElementById("detail-progress")
            .hidden = false;

        document.getElementById("detail-progress-value")
            .textContent = `${progressData.progress}%`;

        document.getElementById("detail-progress-bar")
            .value = progressData.progress;

        document.getElementById("detail-progress-description")
            .textContent =
                `${progressData.completedMilestones} of ` +
                `${progressData.totalMilestones} milestones completed`;

    }

}


/* INITIALISE PAGE */

loadProjectDetail();