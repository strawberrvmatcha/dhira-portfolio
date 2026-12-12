
// =========================
// THEME TOGGLE
// =========================

const themeToggle = document.getElementById('theme-toggle');

// Check saved theme

const savedTheme = localStorage.getItem('theme');

document.body.classList.toggle(
    'dark-mode',
    savedTheme === 'dark'
);

// Theme button

if (themeToggle) {

    themeToggle.setAttribute(
        'aria-pressed',
        document.body.classList.contains('dark-mode')
    );

    themeToggle.addEventListener('click', function () {

        const isDark = document.body.classList.toggle('dark-mode');

        localStorage.setItem(
            'theme',
            isDark ? 'dark' : 'light'
        );

        themeToggle.setAttribute('aria-pressed', isDark);

    });

}


// =========================
// ANIMATED NIGHT SKY
// =========================

const nightSky = document.getElementById('night-sky');

const starCount = 100;

if (nightSky) {

    for (let i = 0; i < starCount; i++) {

        const star = document.createElement('span');

        star.classList.add('star');

        const size = Math.random() * 2.5 + 1;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        star.style.animationDuration =
            `${Math.random() * 4 + 3}s`;

        star.style.animationDelay =
            `-${Math.random() * 6}s`;

        nightSky.appendChild(star);
    }

}



// =========================
// COVERFLOW PROJECT CAROUSEL
// =========================

const projectCarousel =
    document.getElementById('project-carousel');

const prevProject =
    document.getElementById('prev-project');

const nextProject =
    document.getElementById('next-project');

const carouselDots =
    document.getElementById('carousel-dots');


if (projectCarousel && prevProject &&
    nextProject && carouselDots) {

    const projects =
        projectCarousel.querySelectorAll('.project-folder');

    let currentProject = 0;

    const totalProjects = projects.length;


    // Create pagination dots

    projects.forEach((project, index) => {

        const dot = document.createElement('button');

        dot.classList.add('carousel-dot');

        dot.type = 'button';

        dot.setAttribute(
            'aria-label',
            `Show project ${index + 1}`
        );

        dot.addEventListener('click', () => {

            currentProject = index;

            updateCarousel();

        });

        carouselDots.appendChild(dot);

    });


    const dots =
        carouselDots.querySelectorAll('.carousel-dot');


    // Update carousel positions

    function updateCarousel() {

        const previousIndex =
            (currentProject - 1 + totalProjects)
            % totalProjects;

        const nextIndex =
            (currentProject + 1)
            % totalProjects;


        projects.forEach((project, index) => {

            project.classList.remove(
                'active',
                'prev',
                'next'
            );

            if (index === currentProject) {

                project.classList.add('active');

            } else if (index === previousIndex) {

                project.classList.add('prev');

            } else if (index === nextIndex) {

                project.classList.add('next');

            }

            project.setAttribute(
                'aria-hidden',
                String(
                    index !== currentProject &&
                    index !== previousIndex &&
                    index !== nextIndex
                )
            );

        });


        // Update pagination dots

        dots.forEach((dot, index) => {

            const isActive = index === currentProject;

            dot.classList.toggle('active', isActive);

            dot.setAttribute(
                'aria-current',
                String(isActive)
            );

        });

    }


    // Previous project

    prevProject.addEventListener('click', () => {

        currentProject =
            (currentProject - 1 + totalProjects)
            % totalProjects;

        updateCarousel();

    });


    // Next project

    nextProject.addEventListener('click', () => {

        currentProject =
            (currentProject + 1)
            % totalProjects;

        updateCarousel();

    });


    // Click project folder

    projects.forEach((project, index) => {

        project.addEventListener('click', () => {

            currentProject = index;

            updateCarousel();

        });

    });


    // Initial carousel

    if (totalProjects > 0) {

        updateCarousel();

    }

}
