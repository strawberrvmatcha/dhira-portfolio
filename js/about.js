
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
            description: 'Information and Operational',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Information Security',
            category: 'academic',
            type: 'Educational Poster',
            image: 'academic/posterIS.jpg',
            context: 'University Assignment',
            description: 'INP Printing',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Task Chart Network 2',
            category: 'academic',
            type: 'Poster Design',
            image: 'academic/taskchart-network.jpg',
            context: 'University Assignment',
            description: 'Task Chart',
            contribution: 'Add your contribution.',
            tools: 'Canva'
        },

        {
            title: 'Task Chart Network 1',
            category: 'academic',
            type: 'Poster Design',
            image: 'academic/taskchart-network2.jpg',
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
            title: 'Akhlak Generasi Z',
            category: 'competition',
            type: 'Poster Design',
            image: 'competition/posteredakwah.jpg',
            context: 'Design Competition',
            description: 'Pertandingan E-Poster Dakwah Digital',
            contribution: 'Add your contribution.',
            tools: 'Canva'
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
            title: "Sijil Tinggi Persekolahan Malaysia 2023",
            category: 'academic',
            issuer: 'Kolej Tingkatan Enam Shah Alam (KTESA)',
            date: 'June 2024',
            role: 'Academic Award',
            image: 'academic/STPM.jpg',
            description: 'Recognition of academic achievement.',
            credential: ''
        },

        {
            title: "Malaysian University English Test Session 2 2023",
            category: 'academic',
            issuer: 'Kolej Tingkatan Enam Shah Alam (KTESA)',
            date: 'September 2023',
            role: 'Academic Award',
            image: 'academic/MUET.jpg',
            description: 'Recognition of academic achievement.',
            credential: ''
        },

        {
            title: "Sijil Pelajaran Malaysia 2021",
            category: 'academic',
            issuer: 'SMK Seksyen 24(2)',
            date: 'June 2022',
            role: 'Academic Award',
            image: 'academic/SPM.jpg',
            description: 'Recognition of academic achievement.',
            credential: ''
        },

        {
            title: "Sijil Mata Pelajaran Vokasional 2021",
            category: 'academic',
            issuer: 'SMK Seksyen 24(2)',
            date: 'June 2022',
            role: 'Academic Award',
            image: 'academic/SMPV.jpg',
            description: 'Recognition of academic achievement.',
            credential: ''
        },

        {
            title: 'Coursera Intro to AI',
            category: 'professional',
            issuer: 'Cousera',
            date: 'November 2026',
            role: 'Course Completion',
            image: 'professional/CourseraIntrotoAI.jpg',
            description: 'Add your actual course details.',
            credential: ''
        },

        {
            title: 'Coursera Intro to AI',
            category: 'professional',
            issuer: 'Cousera',
            date: '',
            role: 'Course Completion',
            image: 'professional/hello.jpg',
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
            title: 'Certificate of Appreciation | Karnival Kepenggunaan UniSZA 2026',
            category: 'leadership',
            issuer: 'SGPS',
            date: 'October 2026',
            role: 'Media & Technical Committee Member',
            image: 'leadership/media_karnival.jpg',
            description: 'Served as a photographer, designed promotional posters and banners for programmes.',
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
            date: 'March 2026',
            role: 'Participant',
            image: 'competition/eposter.jpg',
            description: 'The program was organized by Persatuan Mahasiswa Fakulti Perubatan Veterinar (PMVET)',
            credential: ''
        },

        {
            title: 'Pertandingan E-Poster Dakwah Digital',
            category: 'competition',
            issuer: 'Competition Organiser',
            date: 'May 2026',
            role: 'Participant',
            image: 'competition/eposterdakwah.jpg',
            description: 'The program was organized by Program MIMPI',
            credential: ''
        },

        {
            title: 'Kuiz Pahlawan Kemerdekaan Peringkat Daerah PPD Petaling Perdana',
            category: 'competition',
            issuer: 'Competition Organiser',
            date: 'August 2022',
            role: 'Participant',
            image: 'competition/kuiz.jpg',
            description: 'The program was organized by Kementerian Pendidikan Malaysia',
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

