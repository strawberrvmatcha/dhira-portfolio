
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

    careerNavigation.hidden = false;

    showCareer(0);

}
