
// ================================
// LEADERSHIP EXPERIENCE FILTER
// ================================

const leadershipSection =
    document.getElementById('leadership');

if (leadershipSection) {

    const filterButtons =
        leadershipSection.querySelectorAll('.experience-filter');

    const experienceCards =
        leadershipSection.querySelectorAll('.experience-card');

    const showMoreButton =
        document.getElementById('experience-more');

    const experienceCount =
        document.getElementById('experience-count');

    const emptyMessage =
        document.getElementById('experience-empty');


    // Default Settings

    let currentFilter = 'all';
    let showAll = false;

    const visibleLimit = 3;


    // Update Experience Cards

    function updateExperiences() {

        const matchingCards = Array.from(experienceCards)
            .filter(card => {

                const categories =
                    card.dataset.category.split(/\s+/);

                return currentFilter === 'all' ||
                    categories.includes(currentFilter);

            });


        // Determine Visible Cards

        const visibleCards = showAll
            ? matchingCards
            : matchingCards.slice(0, visibleLimit);


        // Hide All Cards First

        experienceCards.forEach(card => {

            card.hidden = true;

            card.classList.remove('reverse');

        });


        // Display Matching Cards

        visibleCards.forEach((card, index) => {

            card.hidden = false;

            if (index % 2 !== 0) {

                card.classList.add('reverse');

            }

        });


        // Update Experience Counter

        experienceCount.textContent =
            `${visibleCards.length} of ${matchingCards.length} experiences`;


        // Empty Category Message

        emptyMessage.hidden =
            matchingCards.length !== 0;


        // Show More / Show Less

        showMoreButton.hidden =
            matchingCards.length <= visibleLimit;

        showMoreButton.textContent = showAll
            ? 'Show Less ↑'
            : 'Show More ↓';

        showMoreButton.setAttribute(
            'aria-expanded',
            String(showAll)
        );

    }


    // Category Filter Buttons

    filterButtons.forEach(button => {

        button.addEventListener('click', () => {

            currentFilter = button.dataset.filter;

            showAll = false;


            filterButtons.forEach(btn => {

                btn.classList.remove('active');

                btn.setAttribute(
                    'aria-pressed',
                    'false'
                );

            });


            button.classList.add('active');

            button.setAttribute(
                'aria-pressed',
                'true'
            );


            updateExperiences();

        });

    });


    // Show More Button

    showMoreButton.addEventListener('click', () => {

        showAll = !showAll;

        updateExperiences();

    });


    // Initial Display

    updateExperiences();

}



// ================================
// CREATIVE CORNER - CATEGORY ALBUMS
// ================================

const creativeSection =
    document.getElementById('creative');

if (creativeSection) {

    // ============================
    // ARTWORK DATABASE
    // ============================

    const artworks = [

        {
            title: 'Tresure Run',
            category: 'organisation',
            type: 'Poster Design',
            image: 'organisation/karnival.jpg',
            context: 'SGPS UniSZA',
            description: 'Add your design purpose.',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Karnival Kepenggunaan Peringkat UniSZA',
            category: 'organisation',
            type: 'Banner Design',
            image: 'organisation/banner.jpg',
            context: 'SGPS UniSZA',
            description: 'Add your design purpose.',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Ramadan Mubarak 2026',
            category: 'organisation',
            type: 'Poster Design',
            image: 'organisation/ramadan.jpg',
            context: 'SGPS UniSZA',
            description: 'Add your design purpose.',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Wesak Day 2026',
            category: 'organisation',
            type: 'Poster Design',
            image: 'organisation/wesak.jpg',
            context: 'SGPS UniSZA',
            description: 'Add your design purpose.',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Hari Keputeraan Sultan Terengganu',
            category: 'organisation',
            type: 'Poster Design',
            image: 'organisation/keputeraan-sultan.jpg',
            context: 'SGPS UniSZA',
            description: 'Add your design purpose.',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Network Infographic 1',
            category: 'academic',
            type: 'Infographic Design',
            image: 'academic/network1.jpg',
            context: 'University Assignment',
            description: 'Snowflake Campaign 2024',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Network Infographic 2',
            category: 'academic',
            type: 'Infographic Design',
            image: 'academic/network2.jpg',
            context: 'University Assignment',
            description: 'Snowflake Campaign 2024',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Social Professional and Ethics',
            category: 'academic',
            type: 'Promotional Poster',
            image: 'academic/spe1.jpg',
            context: 'University Assignment',
            description: 'INP Printing',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Task Chart Network',
            category: 'academic',
            type: 'Poster Design',
            image: 'academic/taskchart-network.jpg',
            context: 'University Assignment',
            description: 'Task Chart',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Haiwan Itu Anugerah Allah 2026',
            category: 'competition',
            type: 'Poster Design',
            image: 'competition/eposter.jpg',
            context: 'Design Competition',
            description: 'Pertandingan E-Poster Vet Care',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Competition Design',
            category: 'competition',
            type: 'Graphic Design',
            image: 'competition/competition-02.jpg',
            context: 'Competition Entry',
            description: 'Add your design concept.',
            contribution: 'Add your contribution.',
            tools: 'Add your design tools.'
        }

    ];


    // ============================
    // ALBUM DATABASE
    // ============================

    const albums = [

        {
            id: 'organisation',
            title: 'Organisation',
            description: 'Student organisations & events',
            color: '#E8A7BC'
        },

        {
            id: 'academic',
            title: 'Academic',
            description: 'Assignments & infographics',
            color: '#D8BBD9'
        },

        {
            id: 'competition',
            title: 'Competition',
            description: 'Creative competition entries',
            color: '#EBC3AC'
        }

    ];


    // ============================
    // GALLERY SETTINGS
    // ============================

    const imagePath =
        'assets/images/about/multimedia/';

    const albumContainer =
        document.getElementById('creative-albums');

    const albumView =
        document.getElementById('album-view');

    const gallery =
        document.getElementById('creative-gallery');

    const albumTitle =
        document.getElementById('album-title');

    const albumCount =
        document.getElementById('album-count');

    const pagination =
        document.getElementById('creative-pagination');

    const backButton =
        document.getElementById('album-back');

    const emptyMessage =
        document.getElementById('creative-empty');

    const lightbox =
        document.getElementById('artwork-lightbox');

    const closeButton =
        document.getElementById('lightbox-close');

    let currentAlbum = null;
    let currentPage = 1;
    let lastAlbumButton = null;

    const artworksPerPage = 6;


    // ============================
    // RENDER ALBUM FOLDERS
    // ============================

    function renderAlbums() {

        albumContainer.replaceChildren();

        albums.forEach(album => {

            const albumArtworks = artworks.filter(
                artwork => artwork.category === album.id
            );

            const button =
                document.createElement('button');

            button.type = 'button';
            button.className = 'album-card';

            button.style.setProperty(
                '--album-color',
                album.color
            );

            button.innerHTML = `
                <div class="album-folder">

                    <div class="album-artworks"></div>

                    <div class="album-front">

                        <h3></h3>

                        <p class="album-total"></p>

                        <span class="album-open">
                            Open Collection
                            <i class="fa-solid fa-arrow-right"></i>
                        </span>

                    </div>

                </div>

                <p class="album-description"></p>
            `;

            button.querySelector('h3')
                .textContent = album.title;

            button.querySelector('.album-total')
                .textContent =
                    `${albumArtworks.length} artworks`;

            button.querySelector('.album-description')
                .textContent = album.description;

            const cover =
                button.querySelector('.album-artworks');


            // Display First Two Artworks

            albumArtworks.slice(0, 2).forEach(artwork => {

                const sheet =
                    document.createElement('div');

                sheet.className = 'album-sheet';

                const image =
                    document.createElement('img');

                image.src = imagePath + artwork.image;
                image.alt = '';
                image.loading = 'lazy';

                sheet.appendChild(image);
                cover.appendChild(sheet);

            });


            // Empty Album Cover

            if (albumArtworks.length === 0) {

                cover.innerHTML = `
                    <i class="fa-regular fa-folder-open
                              album-placeholder"
                       aria-hidden="true"></i>
                `;

            }


            // Open Selected Album

            button.addEventListener('click', () => {

                lastAlbumButton = button;

                openAlbum(album.id);

            });

            albumContainer.appendChild(button);

        });

    }


    // ============================
    // OPEN ALBUM
    // ============================

    function openAlbum(albumId) {

        currentAlbum = albumId;
        currentPage = 1;

        albumContainer.hidden = true;
        albumView.hidden = false;

        const album = albums.find(
            item => item.id === albumId
        );

        albumTitle.textContent =
            album.title + ' Collection';

        renderArtworks();

        backButton.focus({
            preventScroll: true
        });

    }


    // ============================
    // BACK TO COLLECTIONS
    // ============================

    backButton.addEventListener('click', () => {

        currentAlbum = null;
        currentPage = 1;

        albumView.hidden = true;
        albumContainer.hidden = false;

        if (lastAlbumButton) {

            lastAlbumButton.focus({
                preventScroll: true
            });

        }

    });


    // ============================
    // RENDER ARTWORK GALLERY
    // ============================

    function renderArtworks() {

        const filteredArtworks = artworks.filter(
            artwork => artwork.category === currentAlbum
        );

        const totalPages = Math.ceil(
            filteredArtworks.length / artworksPerPage
        );

        currentPage = Math.max(
            1,
            Math.min(currentPage, totalPages)
        );

        const start =
            (currentPage - 1) * artworksPerPage;

        const end =
            start + artworksPerPage;

        const visibleArtworks =
            filteredArtworks.slice(start, end);

        gallery.replaceChildren();


        // Generate Artwork Cards

        visibleArtworks.forEach(artwork => {

            const card =
                document.createElement('article');

            card.className = 'creative-card';

            card.innerHTML = `
                <button type="button"
                        class="creative-preview">

                    <img loading="lazy" alt="">

                    <span class="creative-view-icon">
                        <i class="fa-solid fa-expand"></i>
                    </span>

                </button>

                <div class="creative-info">

                    <span class="creative-category"></span>

                    <h3></h3>

                    <p></p>

                </div>
            `;

            const image = card.querySelector('img');

            image.src = imagePath + artwork.image;
            image.alt = artwork.title;

            card.querySelector('.creative-category')
                .textContent =
                    artwork.category.toUpperCase();

            card.querySelector('h3')
                .textContent = artwork.title;

            card.querySelector('.creative-info p')
                .textContent = artwork.type;

            const preview =
                card.querySelector('.creative-preview');

            preview.setAttribute(
                'aria-label',
                'View ' + artwork.title
            );

            preview.addEventListener('click', () => {

                openArtwork(artwork);

            });

            gallery.appendChild(card);

        });


        // Update Artwork Counter

        albumCount.textContent =
            filteredArtworks.length === 0

            ? '0 artworks'

            : `Showing ${start + 1}–${Math.min(
                end,
                filteredArtworks.length
            )} of ${filteredArtworks.length} artworks`;


        // Empty Album

        emptyMessage.hidden =
            filteredArtworks.length !== 0;


        // Update Pagination

        renderPagination(totalPages);

    }


    // ============================
    // PAGINATION
    // ============================

    function renderPagination(totalPages) {

        pagination.replaceChildren();

        pagination.hidden = totalPages <= 1;

        if (totalPages <= 1) return;


        // Create Pagination Button

        function createPageButton(
            label,
            targetPage,
            disabled = false,
            active = false,
            accessibleLabel = ''
        ) {

            const button =
                document.createElement('button');

            button.type = 'button';
            button.className = 'pagination-btn';

            button.textContent = label;
            button.disabled = disabled;

            button.setAttribute(
                'aria-label',
                accessibleLabel || `Page ${targetPage}`
            );

            if (active) {

                button.classList.add('active');

                button.setAttribute(
                    'aria-current',
                    'page'
                );

            }

            button.addEventListener('click', () => {

                currentPage = targetPage;

                renderArtworks();

                const activeButton =
                    pagination.querySelector('.active');

                if (activeButton) {

                    activeButton.focus({
                        preventScroll: true
                    });

                }

                albumTitle.scrollIntoView({
                    block: 'start',
                    behavior: 'instant'
                });

            });

            pagination.appendChild(button);

        }


        // Previous Page

        createPageButton(
            '‹',
            currentPage - 1,
            currentPage === 1,
            false,
            'Previous page'
        );


        // Limit Visible Page Numbers

        let previousNumber = 0;

        for (let page = 1; page <= totalPages; page++) {

            const visible =
                totalPages <= 7 ||
                page === 1 ||
                page === totalPages ||
                Math.abs(page - currentPage) <= 1;

            if (!visible) continue;


            // Add Ellipsis

            if (page - previousNumber > 1) {

                const dots =
                    document.createElement('span');

                dots.className = 'pagination-ellipsis';
                dots.textContent = '…';

                pagination.appendChild(dots);

            }

            createPageButton(
                String(page),
                page,
                false,
                page === currentPage
            );

            previousNumber = page;

        }


        // Next Page

        createPageButton(
            '›',
            currentPage + 1,
            currentPage === totalPages,
            false,
            'Next page'
        );

    }


    // ============================
    // ARTWORK LIGHTBOX
    // ============================

    function openArtwork(artwork) {

        const image =
            document.getElementById('artwork-image');

        image.src = imagePath + artwork.image;
        image.alt = artwork.title;

        document.getElementById('artwork-title')
            .textContent = artwork.title;

        document.getElementById('artwork-category')
            .textContent =
                artwork.category.toUpperCase()
                + ' / ' + artwork.type;

        document.getElementById('artwork-context')
            .textContent = artwork.context;

        document.getElementById('artwork-description')
            .textContent = artwork.description;

        document.getElementById('artwork-contribution')
            .textContent = artwork.contribution;

        document.getElementById('artwork-tools')
            .textContent = artwork.tools;

        lightbox.showModal();

    }


    // Close Lightbox

    closeButton.addEventListener('click', () => {

        lightbox.close();

    });

    lightbox.addEventListener('click', event => {

        if (event.target !== lightbox) return;

        const rect =
            lightbox.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {

            lightbox.close();

        }

    });


    // ============================
    // INITIAL DISPLAY
    // ============================

    renderAlbums();

}


// ================================
// MILESTONES & ACHIEVEMENTS
// ================================

const achievementSection =
    document.getElementById('achievements');

if (achievementSection) {

    // Certificate Categories

    const categories = [
        {
            id: 'all',
            name: 'All Certificates',
            icon: 'fa-layer-group'
        },
        {
            id: 'academic',
            name: 'Academic Excellence',
            icon: 'fa-graduation-cap'
        },
        {
            id: 'professional',
            name: 'Professional Learning',
            icon: 'fa-book-open'
        },
        {
            id: 'leadership',
            name: 'Leadership & Service',
            icon: 'fa-users'
        },
        {
            id: 'competition',
            name: 'Competitions',
            icon: 'fa-trophy'
        },
        {
            id: 'participation',
            name: 'Programmes & Participation',
            icon: 'fa-calendar-days'
        }
    ];


    // ============================
    // CERTIFICATE DATABASE
    // ============================

    const certificates = [

        {
            title: "Dean's List - Semester 4",
            category: 'academic',
            issuer: 'UniSZA',
            date: '',
            role: 'Academic Award',
            image: 'academic/dean04.jpg',
            description: 'Recognition of academic achievement.',
            credential: ''
        },

        {
            title: "Dean's List - Semester 3",
            category: 'academic',
            issuer: 'UniSZA',
            date: '',
            role: 'Academic Award',
            image: 'academic/dean03.jpg',
            description: 'Recognition of academic achievement.',
            credential: ''
        },

        {
            title: "Dean's List - Semester 2",
            category: 'academic',
            issuer: 'UniSZA',
            date: '',
            role: 'Academic Award',
            image: 'academic/dean02.jpg',
            description: 'Recognition of academic achievement.',
            credential: ''
        },

        {
            title: "Dean's List - Semester 1",
            category: 'academic',
            issuer: 'UniSZA',
            date: '',
            role: 'Academic Award',
            image: 'academic/dean01.jpg',
            description: 'Recognition of academic achievement.',
            credential: ''
        },

        {
            title: 'IBM Course Certificate',
            category: 'professional',
            issuer: 'IBM',
            date: '',
            role: 'Course Completion',
            image: 'professional/ibm-cert-01.jpg',
            description: 'Add your actual course details.',
            credential: ''
        },

        {
            title: 'Sijil Pelantikan PMFIK 24/25',
            category: 'leadership',
            issuer: 'PMFIK',
            date: 'November 2025',
            role: 'Economics & Entrepreneurship Executive Committee',
            image: 'leadership/SijilPelantikanPMFIK.jpg',
            description: 'Add your actual responsibilities.',
            credential: ''
        },

        {
            title: 'Certificate of Appreciation | Kursus Pengurusan Organisasi',
            category: 'leadership',
            issuer: 'PMFIK',
            date: '11 December 2024',
            role: 'External Relations & Communications Committee Member',
            image: 'leadership/Sijil AJK KPO.jpg',
            description: 'Add your actual responsibilities.',
            credential: ''
        },

        {
            title: 'Certificate of Appreciation | Stellar Night Dinner 3.0',
            category: 'leadership',
            issuer: 'PMFIK',
            date: '24 June 2025',
            role: 'External Relations & Communications Committee Member',
            image: 'leadership/stellarNight.jpg',
            description: 'Add your actual responsibilities.',
            credential: ''
        },

        {
            title: 'Certificate of Appreciation | IT4U 14.0 Programme',
            category: 'leadership',
            issuer: 'PMFIK',
            date: '1 July 2025',
            role: ' Programme Committee Member',
            image: 'leadership/IT4US1.jpg',
            description: 'Add your actual responsibilities.',
            credential: ''
        },

        {
            title: 'Certificate of Appreciation | IT4U 14.0 Series 2 Programme',
            category: 'leadership',
            issuer: 'PMFIK',
            date: '6 August 2025',
            role: ' Protocol Committee Member',
            image: 'leadership/IT4US2.jpg',
            description: 'Add your actual responsibilities.',
            credential: ''
        },

        {
            title: 'Certificate of Appreciation | Metaverse 101',
            category: 'leadership',
            issuer: 'PMFIK',
            date: '21 July 2025',
            role: 'Exco of Certificate and Souvenir',
            image: 'leadership/meta1.jpg',
            description: 'Add your actual responsibilities.',
            credential: ''
        },

        {
            title: 'Certificate of Appreciation | 3D Workshop',
            category: 'leadership',
            issuer: 'PMFIK',
            date: '21 July 2025',
            role: 'Exco of Certificate and Souvenir',
            image: 'leadership/meta2.jpg',
            description: 'Add your actual responsibilities.',
            credential: ''
        },

        {
            title: 'Certificate of Appreciation | E X A C A B',
            category: 'leadership',
            issuer: 'PMFIK',
            date: '21 July 2025',
            role: 'Exco of Certificate and Souvenir',
            image: 'leadership/meta3.jpg',
            description: 'Add your actual responsibilities.',
            credential: ''
        },

        {
            title: 'Certificate of Appreciation | Esport',
            category: 'leadership',
            issuer: 'PMFIK',
            date: '21 July 2025',
            role: 'Exco of Activities and Safety',
            image: 'leadership/Esport.jpg',
            description: 'Add your actual responsibilities.',
            credential: ''
        },

        {
            title: 'Certificate of Appreciation | International Final Year Project Conference 2025',
            category: 'leadership',
            issuer: 'PMFIK',
            date: '21 July 2025',
            role: 'Exco of Certificate and Souvenir',
            image: 'leadership/IFYPC.jpg',
            description: 'Add your actual responsibilities.',
            credential: ''
        },

        {
            title: 'Pertandingan E-Poster Vet Care',
            category: 'competition',
            issuer: 'Competition Organiser',
            date: '',
            role: 'Participant',
            image: 'competition/eposter.jpg',
            description: 'The program was organized by Persatuan Mahasiswa Fakulti Perubatan Veterinar (PMVET)',
            credential: ''
        },

        {
            title: 'Programme Participation',
            category: 'participation',
            issuer: 'PMFIK',
            date: '',
            role: 'Participant',
            image: 'participation/pmfik-programme-01.jpg',
            description: 'Add your programme details.',
            credential: ''
        }

    ];


    // ============================
    // LIBRARY SETTINGS
    // ============================

    const imagePath =
        'assets/images/about/certificates/';

    const sidebar =
        document.getElementById('certificate-categories');

    const dropdown =
        document.getElementById('certificate-select');

    const searchInput =
        document.getElementById('certificate-search');

    const certificateList =
        document.getElementById('certificate-list');

    const certificateCount =
        document.getElementById('certificate-count');

    const emptyMessage =
        document.getElementById('certificate-empty');

    const pagination =
        document.getElementById('certificate-pagination');

    const prevButton =
        document.getElementById('cert-prev');

    const nextButton =
        document.getElementById('cert-next');

    const pageLabel =
        document.getElementById('cert-page');

    const lightbox =
        document.getElementById('certificate-lightbox');

    let currentCategory = 'all';
    let currentPage = 1;
    let totalPages = 1;

    const certificatesPerPage = 4;


    // ============================
    // RENDER CATEGORIES
    // ============================

    function renderCategories() {

        sidebar.replaceChildren();
        dropdown.replaceChildren();

        categories.forEach(category => {

            const count = category.id === 'all'
                ? certificates.length
                : certificates.filter(cert =>
                    cert.category === category.id
                ).length;

            const button =
                document.createElement('button');

            button.type = 'button';
            button.className = 'certificate-category';

            button.dataset.category = category.id;

            button.innerHTML = `
                <i class="fa-solid ${category.icon}"
                   aria-hidden="true"></i>
                <span>${category.name}</span>
                <span class="category-number">${count}</span>
            `;

            button.addEventListener('click', () => {
                selectCategory(category.id);
            });

            sidebar.appendChild(button);


            // Mobile Dropdown

            const option =
                document.createElement('option');

            option.value = category.id;

            option.textContent =
                `${category.name} (${count})`;

            dropdown.appendChild(option);

        });

        updateActiveCategory();

    }


    // ============================
    // SELECT CATEGORY
    // ============================

    function selectCategory(categoryId) {

        currentCategory = categoryId;
        currentPage = 1;

        updateActiveCategory();
        renderCertificates();

    }

    function updateActiveCategory() {

        sidebar.querySelectorAll('button')
            .forEach(button => {

                const active =
                    button.dataset.category === currentCategory;

                button.classList.toggle('active', active);

                button.setAttribute(
                    'aria-pressed',
                    String(active)
                );

            });

        dropdown.value = currentCategory;

    }

    dropdown.addEventListener('change', () => {

        selectCategory(dropdown.value);

    });


    // ============================
    // SEARCH CERTIFICATES
    // ============================

    searchInput.addEventListener('input', () => {

        currentPage = 1;

        renderCertificates();

    });


    // ============================
    // RENDER CERTIFICATES
    // ============================

    function renderCertificates() {

        const query =
            searchInput.value.trim().toLowerCase();

        const filtered = certificates.filter(cert => {

            const matchCategory =
                currentCategory === 'all' ||
                cert.category === currentCategory;

            const categoryName = categories.find(
                item => item.id === cert.category
            )?.name || '';

            const searchableText = [
                cert.title,
                cert.issuer,
                cert.date,
                cert.role,
                categoryName,
                cert.description
            ].join(' ').toLowerCase();

            return matchCategory &&
                searchableText.includes(query);

        });

        totalPages = Math.max(
            1,
            Math.ceil(
                filtered.length / certificatesPerPage
            )
        );

        currentPage = Math.max(
            1,
            Math.min(currentPage, totalPages)
        );

        const start =
            (currentPage - 1) * certificatesPerPage;

        const visibleCertificates = filtered.slice(
            start,
            start + certificatesPerPage
        );

        certificateList.replaceChildren();


        // Create Certificate Rows

        visibleCertificates.forEach(cert => {

            const row =
                document.createElement('button');

            row.type = 'button';
            row.className = 'certificate-row';

            row.innerHTML = `
                <img class="certificate-thumbnail"
                     loading="lazy" alt="">

                <div>
                    <h4></h4>
                    <p class="certificate-issuer"></p>
                    <p class="certificate-role"></p>
                </div>

                <i class="fa-regular fa-eye"
                   aria-hidden="true"></i>
            `;

            row.querySelector('img').src =
                imagePath + cert.image;

            row.querySelector('h4').textContent =
                cert.title;

            row.querySelector('.certificate-issuer')
                .textContent = [
                    cert.issuer,
                    cert.date
                ].filter(Boolean).join(' · ');

            row.querySelector('.certificate-role')
                .textContent = cert.role;

            row.setAttribute(
                'aria-label',
                'View ' + cert.title
            );

            row.addEventListener('click', () => {

                openCertificate(cert);

            });

            certificateList.appendChild(row);

        });


        // Update Certificate Counter

        certificateCount.textContent =
            `${filtered.length} certificates found`;

        emptyMessage.hidden =
            filtered.length !== 0;


        // Update Pagination

        pagination.hidden = totalPages <= 1;

        pageLabel.textContent =
            `${currentPage} / ${totalPages}`;

        prevButton.disabled = currentPage === 1;

        nextButton.disabled =
            currentPage === totalPages;

    }


    // ============================
    // PAGINATION
    // ============================

    prevButton.addEventListener('click', () => {

        if (currentPage > 1) {

            currentPage--;
            renderCertificates();

        }

    });

    nextButton.addEventListener('click', () => {

        if (currentPage < totalPages) {

            currentPage++;
            renderCertificates();

        }

    });


    // ============================
    // ACHIEVEMENT QUICK LINKS
    // ============================

    achievementSection
        .querySelectorAll('[data-cert-jump]')
        .forEach(button => {

            button.addEventListener('click', () => {

                searchInput.value = '';

                selectCategory(button.dataset.certJump);

                document
                    .getElementById('certificate-library')
                    .scrollIntoView({
                        block: 'start'
                    });

            });

        });


    // ============================
    // CERTIFICATE LIGHTBOX
    // ============================

    function openCertificate(cert) {

        const image =
            document.getElementById('cert-detail-image');

        image.src = imagePath + cert.image;
        image.alt = cert.title;

        const category = categories.find(
            item => item.id === cert.category
        );

        document.getElementById('cert-detail-category')
            .textContent = category.name.toUpperCase();

        document.getElementById('cert-detail-title')
            .textContent = cert.title;

        document.getElementById('cert-detail-issuer')
            .textContent = cert.issuer;

        document.getElementById('cert-detail-date')
            .textContent = cert.date;

        document.getElementById('cert-detail-role')
            .textContent = cert.role;

        document.getElementById('cert-detail-description')
            .textContent = cert.description;


        // Credential Verification Link

        const verifyLink =
            document.getElementById('cert-verify');

        if (
            cert.credential &&
            /^https?:\/\//i.test(cert.credential)
        ) {

            verifyLink.href = cert.credential;
            verifyLink.hidden = false;

        } else {

            verifyLink.removeAttribute('href');
            verifyLink.hidden = true;

        }

        lightbox.showModal();

    }


    // Close Lightbox

    document.getElementById('certificate-close')
        .addEventListener('click', () => {

            lightbox.close();

        });

    lightbox.addEventListener('click', event => {

        if (event.target !== lightbox) return;

        const rect = lightbox.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {

            lightbox.close();

        }

    });


    // ============================
    // INITIAL DISPLAY
    // ============================

    renderCategories();
    renderCertificates();

}


// ================================
// MOMENTS & MEMORIES
// ================================

const memorySection =
    document.getElementById('memories');

if (memorySection) {

    const galleryPath =
        'assets/images/about/gallery/';


    // ============================
    // ALBUM DATABASE
    // ============================

    const memoryAlbums = [

        {
            id: 'university',
            title: 'University Life',
            description: 'My journey as a student.',
            cover: 'university/cover.jpg',

            photos: [

                {
                    image: 'briskwalk.jpg',
                    title: 'Briskwalk with them :3',
                    date: '2026-04-05',
                    location: 'UniSZA',
                    category: 'Campus',
                    story: 'A little memory from university life.'
                },

                {
                    image: 'classSTIIC.jpg',
                    title: 'Last Class with Dr. Azi',
                    date: '2026-06-15',
                    location: 'UniSZA',
                    category: 'Campus',
                    story: 'A little memory from university life.'
                },

                {
                    image: 'memanah1.jpg',
                    title: 'My memanah group',
                    date: '2025-12-12',
                    location: 'UniSZA',
                    category: 'Campus',
                    story: 'First time memanah x_x'
                },

                {
                    image: 'lata1.jpg',
                    title: 'Pergi Lata',
                    date: '2026-04-21',
                    location: 'UniSZA',
                    category: 'Campus',
                    story: 'Bestnyaa first time pergi lata'
                },

                {
                    image: 'lata2.jpg',
                    title: 'With classmate',
                    date: '2026-04-21',
                    location: 'UniSZA',
                    category: 'Campus',
                    story: 'Pergi lata dengan classmate'
                },

                {
                    image: 'silatAnis.jpg',
                    title: 'Support Aniss',
                    date: '2026-04-08',
                    location: 'UniSZA',
                    category: 'Campus',
                    story: 'Datang support anis bersilat! '
                },

                {
                    image: 'MAC.jpg',
                    title: 'Yeay kita dapat Dekan :3',
                    date: '2025-11-18',
                    location: 'UniSZA',
                    category: 'Campus',
                    story: 'Mesti best kalau selalu macam ni :3'
                },

                {
                    image: 'mandeleyClass.jpg',
                    title: 'what? Mandeley?',
                    date: '2026-11-25',
                    location: 'Library UniSZA',
                    category: 'Campus',
                    story: 'prepare mandeley untuk FYP ^~^'
                },

                {
                    image: 'university-02.jpg',
                    title: 'A New Beginning',
                    date: '2024-10-01',
                    location: 'UniSZA',
                    category: 'Academic',
                    story: 'Celebrating my academic journey.'
                }

            ]
        },

        {
            id: 'campus-footprints',
            title: 'My Campus Footprints',
            description: 'Every experience leaves a mark.',
            cover: 'campus-footprints/cover.jpg',

            photos: [

                {
                    image: 'me-banner.jpg',
                    title: 'Me with my banner',
                    date: '2026-10-15',
                    location: 'UniSZA',
                    category: 'SGPS',
                    story: 'Try my best to do banner'
                },

                {
                    image: 'pmfik-01.jpg',
                    title: 'My PMFIK Journey',
                    date: '2025-11-15',
                    location: 'UniSZA',
                    category: 'PMFIK',
                    story: 'Learning through leadership and involvement.'
                }

            ]
        },

        {
            id: 'projects',
            title: 'Project Diaries',
            description: 'From ideas to reality.',
            cover: 'projects/cover.jpg',

            photos: [

                {
                    image: 'assignmentIS.jpg',
                    title: 'Misi mencari Kilang Padi',
                    date: '2026-05-07',
                    location: 'Kilang Padi',
                    category: 'Projects',
                    story: 'Susahnyaa assignment IS ni :('
                },

                {
                    image: 'fyp1.jpg',
                    title: 'Present Proposal FYP!!',
                    date: '2026-10-28',
                    location: 'UniSZA',
                    category: 'Projects',
                    story: 'Hm banyaknya kena ubah untuk FYP :('
                },

                {
                    image: 'japanese.jpg',
                    title: 'Record Japan',
                    date: '2026-05-14',
                    location: 'Library UniSZA',
                    category: 'Projects',
                    story: 'Susahnya nak kecek Japan ;('
                },

                {
                    image: 'ivIS.jpg',
                    title: 'Demi Info Security',
                    date: '2026-05-10',
                    location: 'Kilang Padi',
                    category: 'Projects',
                    story: 'Done interview dekat kilang padi!'
                }

            ]
        },

        {
            id: 'personal',
            title: 'Little Moments',
            description: 'Memories close to my heart.',
            cover: 'personal/cover.jpg',

            photos: [

                {
                    image: 'family.jpg',
                    title: 'Outing with family <3',
                    date: '2026-02-17',
                    location: 'Icity Park',
                    category: 'Personal',
                    story: 'A simple moment worth remembering.'
                },

                {
                    image: 'balikKampung.jpg',
                    title: 'Yeay balik Kampung <3',
                    date: '2026-03-20',
                    location: 'Terengganu',
                    category: 'Personal',
                    story: 'Uuuu ada lighting :3'
                },

                {
                    image: 'iftar.jpg',
                    title: 'Iftar with family',
                    date: '2026-03-07',
                    location: 'Dataran Shah Alam',
                    category: 'Personal',
                    story: 'Baru ada vibes iftar :3'
                },

                {
                    image: 'hotel.jpg',
                    title: 'Kuala Lumpur',
                    date: '2026-07-15',
                    location: 'Kuala Lumpur',
                    category: 'Personal',
                    story: 'Lepak KL guyss'
                }

            ]
        }

    ];


    // ============================
    // ELEMENTS & SETTINGS
    // ============================

    const albumContainer =
        document.getElementById('memory-albums');

    const journal =
        document.getElementById('memory-journal');

    const journalGallery =
        document.getElementById('journal-gallery');

    const journalFilters =
        document.getElementById('journal-filters');

    const yearSelect =
        document.getElementById('journal-year');

    const sortSelect =
        document.getElementById('journal-sort');

    const loadMore =
        document.getElementById('journal-load-more');

    const preview =
        document.getElementById('memory-preview');

    let currentAlbum = null;
    let currentFilter = 'All';
    let visibleLimit = 12;


    // ============================
    // FORMAT DATE
    // ============================

    function formatMemoryDate(date) {

        const [year, month, day] = date.split('-');

        return `${day}.${month}.${year}`;

    }


    // ============================
    // RENDER FOUR ALBUMS
    // ============================

    function renderMemoryAlbums() {

        albumContainer.replaceChildren();

        memoryAlbums.forEach(album => {

            const button =
                document.createElement('button');

            button.type = 'button';
            button.className = 'memory-album';

            button.innerHTML = `
                <span class="memory-tape"
                      aria-hidden="true"></span>

                <img alt="" loading="lazy">

                <h3></h3>
                <p></p>

                <span class="memory-album-count"></span>

                <span class="memory-album-link">
                    Open album →
                </span>
            `;

            button.querySelector('img').src =
                galleryPath + album.cover;

            button.querySelector('h3').textContent =
                album.title;

            button.querySelector('p').textContent =
                album.description;

            button.querySelector('.memory-album-count')
                .textContent =
                    `${album.photos.length} memories`;

            button.addEventListener('click', () => {

                openMemoryAlbum(album);

            });

            albumContainer.appendChild(button);

        });

    }


    // ============================
    // OPEN ALBUM
    // ============================

    function openMemoryAlbum(album) {

        currentAlbum = album;
        currentFilter = 'All';
        visibleLimit = 12;

        sortSelect.value = 'newest';

        document.getElementById('journal-title')
            .textContent = album.title;

        document.getElementById('journal-description')
            .textContent = album.description;

        renderMemoryYears();
        renderMemoryFilters();
        renderMemoryPhotos();

        journal.showModal();
        journal.scrollTop = 0;

    }


    // ============================
    // YEAR FILTER
    // ============================

    function renderMemoryYears() {

        yearSelect.replaceChildren();

        const allOption =
            document.createElement('option');

        allOption.value = 'all';
        allOption.textContent = 'All Years';

        yearSelect.appendChild(allOption);

        const years = [
            ...new Set(
                currentAlbum.photos.map(photo =>
                    photo.date.slice(0, 4)
                )
            )
        ].sort((a, b) => b.localeCompare(a));

        years.forEach(year => {

            const option =
                document.createElement('option');

            option.value = year;
            option.textContent = year;

            yearSelect.appendChild(option);

        });

        yearSelect.value = 'all';

    }


    // ============================
    // CAMPUS FOOTPRINTS FILTER
    // ============================

    function renderMemoryFilters() {

        journalFilters.replaceChildren();

        if (currentAlbum.id !== 'campus-footprints') {
            journalFilters.hidden = true;
            return;
        }

        journalFilters.hidden = false;

        const filters = [
            'All',
            'PMFIK',
            'SGPS',
            'Programmes',
            'Competitions',
            'Multimedia'
        ];

        filters.forEach(filter => {

            const button =
                document.createElement('button');

            button.type = 'button';
            button.className = 'journal-filter';

            button.textContent = filter;

            button.classList.toggle(
                'active',
                filter === currentFilter
            );

            button.setAttribute(
                'aria-pressed',
                String(filter === currentFilter)
            );

            button.addEventListener('click', () => {

                currentFilter = filter;
                visibleLimit = 12;

                renderMemoryFilters();
                renderMemoryPhotos();

            });

            journalFilters.appendChild(button);

        });

    }


    // ============================
    // RENDER POLAROID PHOTOS
    // ============================

    function renderMemoryPhotos() {

        const selectedYear = yearSelect.value;

        const filtered = currentAlbum.photos
            .filter(photo => {

                const matchYear =
                    selectedYear === 'all' ||
                    photo.date.startsWith(selectedYear);

                const matchCategory =
                    currentFilter === 'All' ||
                    photo.category === currentFilter;

                return matchYear && matchCategory;

            })
            .sort((a, b) => {

                return sortSelect.value === 'newest'
                    ? b.date.localeCompare(a.date)
                    : a.date.localeCompare(b.date);

            });

        const visiblePhotos =
            filtered.slice(0, visibleLimit);

        journalGallery.replaceChildren();

        const years = [
            ...new Set(
                visiblePhotos.map(photo =>
                    photo.date.slice(0, 4)
                )
            )
        ];

        years.forEach(year => {

            const group =
                document.createElement('section');

            group.className = 'memory-year-group';

            const heading =
                document.createElement('h3');

            heading.className = 'memory-year-title';
            heading.textContent = year;

            const grid =
                document.createElement('div');

            grid.className = 'memory-photo-grid';

            visiblePhotos
                .filter(photo =>
                    photo.date.startsWith(year)
                )
                .forEach(photo => {

                    grid.appendChild(
                        createMemoryPolaroid(photo)
                    );

                });

            group.append(heading, grid);

            journalGallery.appendChild(group);

        });

        document.getElementById('journal-count')
            .textContent =
                `${visiblePhotos.length} of ${filtered.length} memories`;

        document.getElementById('journal-empty')
            .hidden = filtered.length !== 0;

        loadMore.hidden =
            visibleLimit >= filtered.length;

    }


    // ============================
    // CREATE POLAROID
    // ============================

    function createMemoryPolaroid(photo) {

        const button =
            document.createElement('button');

        button.type = 'button';
        button.className = 'memory-polaroid';

        button.innerHTML = `
            <img loading="lazy" alt="">
            <h3></h3>
            <time></time>
        `;

        button.querySelector('img').src =
            galleryPath +
            currentAlbum.id + '/' +
            photo.image;

        button.querySelector('h3').textContent =
            photo.title;

        const time = button.querySelector('time');

        time.dateTime = photo.date;

        time.textContent =
            formatMemoryDate(photo.date);

        button.addEventListener('click', () => {

            openMemoryPreview(photo);

        });

        return button;

    }


    // ============================
    // PHOTO PREVIEW
    // ============================

    function openMemoryPreview(photo) {

        const image =
            document.getElementById('memory-preview-image');

        image.src =
            galleryPath +
            currentAlbum.id + '/' +
            photo.image;

        image.alt = photo.title;

        document.getElementById('memory-preview-title')
            .textContent = photo.title;

        document.getElementById('memory-preview-date')
            .textContent = formatMemoryDate(photo.date);

        document.getElementById('memory-preview-location')
            .textContent = photo.location || '';

        document.getElementById('memory-preview-story')
            .textContent = photo.story || '';

        preview.showModal();

    }


    // ============================
    // EVENT LISTENERS
    // ============================

    yearSelect.addEventListener('change', () => {

        visibleLimit = 12;
        renderMemoryPhotos();

    });

    sortSelect.addEventListener('change', () => {

        visibleLimit = 12;
        renderMemoryPhotos();

    });

    loadMore.addEventListener('click', () => {

        visibleLimit += 12;
        renderMemoryPhotos();

    });

    document.getElementById('journal-back')
        .addEventListener('click', () => {

            journal.close();

        });

    document.getElementById('journal-close')
        .addEventListener('click', () => {

            journal.close();

        });

    document.getElementById('memory-preview-close')
        .addEventListener('click', () => {

            preview.close();

        });


    // INITIAL DISPLAY

    renderMemoryAlbums();

}
