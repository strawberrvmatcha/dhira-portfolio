
/* ========================================
   CAREER PROFILE NAVIGATION
======================================== */

const careerNavigation = document.querySelector(
    ".career-folder-nav"
);

const careerFolders = document.querySelectorAll(
    ".career-folder"
);

const careerProfiles = document.querySelectorAll(
    ".career-list .career-card"
);

if (
    careerNavigation &&
    careerFolders.length === 3 &&
    careerProfiles.length === 3
) {

    careerProfiles.forEach((profile, index) => {
        profile.id = `career-profile-${index}`;
    });

    function showCareer(index) {

        if (!careerProfiles[index]) return;

        // SYNCHRONISE MOBILE DROPDOWN
const careerSelect = document.getElementById("career-select");

if (careerSelect) {
    careerSelect.value = String(index);
}

        // UPDATE CAREER PATH COUNTER
const careerCurrent = document.getElementById("career-current");

if (careerCurrent) {
    careerCurrent.textContent =
        String(index + 1).padStart(2, "0");
}

        const compassNeedle = document.querySelector(
    ".compass-needle"
);

const careerAngles = [-35, 0, 35];

if (compassNeedle) {
    compassNeedle.style.transform =
        `rotate(${careerAngles[index]}deg)`;
}

        careerFolders.forEach((folder, i) => {

            const isActive = i === index;

            folder.classList.toggle(
                "active",
                isActive
            );

            folder.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        careerProfiles.forEach((profile, i) => {

            const isActive = i === index;

            profile.hidden = !isActive;
            profile.open = isActive;

        });

    }

    careerFolders.forEach((folder, index) => {

        folder.addEventListener("click", () => {

            showCareer(index);

        });

    });

// MOBILE CAREER SELECTION
const mobileSelect = document.getElementById("career-select");

if (mobileSelect) {
    mobileSelect.addEventListener("change", () => {
        showCareer(Number(mobileSelect.value));
    });
}

// ACTIVATE CAREER NAVIGATION
const careerSidebar = document.querySelector(".career-sidebar");

if (careerSidebar) {
    careerSidebar.hidden = false;
}

careerNavigation.hidden = false;

showCareer(0);

}


/* ========================================
   MOBILE CAREER PROFILE TABS
======================================== */

document.querySelectorAll(".career-card").forEach(card => {

    const content = card.querySelector(".career-card-content");
    const overview = card.querySelector(".career-overview");
    const infoGrid = card.querySelector(".career-info-grid");
    const infoItems = card.querySelectorAll(".career-info");
    const security = card.querySelector(".career-security");

    if (!content || !overview || !infoGrid ||
        !security || infoItems.length !== 6) return;

    overview.dataset.group = "overview";

    const groups = [
        "overview",
        "skills",
        "skills",
        "path",
        "path",
        "path"
    ];

    infoItems.forEach((item, index) => {
        item.dataset.group = groups[index];
    });

    security.dataset.group = "security";

    const tabs = document.createElement("div");

    tabs.className = "career-mobile-tabs";
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", "Career information");

    tabs.innerHTML = `
        <button type="button" data-tab="overview">
            Overview
        </button>

        <button type="button" data-tab="skills">
            Skills
        </button>

        <button type="button" data-tab="path">
            Career Path
        </button>

        <button type="button" data-tab="security">
            Security
        </button>
    `;

    content.prepend(tabs);

    const buttons = tabs.querySelectorAll("button");

    function selectTab(selectedTab) {

        content.dataset.activeTab = selectedTab;

        buttons.forEach(button => {

            const isActive =
                button.dataset.tab === selectedTab;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }

    buttons.forEach(button => {

        button.addEventListener("click", () => {
            selectTab(button.dataset.tab);
        });

    });

    selectTab("overview");

});
