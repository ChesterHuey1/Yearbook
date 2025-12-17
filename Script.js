// yearbook page data
const yearbookPages = [
    { id: 'cover', title: 'Cover Page', type: 'cover' },
    { id: 'toc', title: 'Table of Contents', type: 'toc', subtitle: '' },
    { 
    id: 'seniors', 
    title: 'Class of 2025 Seniors', 
    type: 'grid', 
    subtitle: 'Meet the graduating class of 2025',
    items: [
        { name: "John Doe", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg", front: "Future University Student", back: "Looking forward to the next chapter, Go Class of 2025!" },
        { name: "Jane Park", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg", front: "Reading, sports, and spending time with friends", back: "Cherish every moment." },
        { name: "David Kim", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg", front: "Aspiring Engineer", back: "Dream big, work hard." },
        { name: "Sarah Lee", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg", front: "Artist and Designer", back: "Find beauty in the everyday." },
        { name: "Michael Choi", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg", front: "Computer Science", back: "Code your future." },
        { name: "Emily Jung", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg", front: "Aspiring Doctor", back: "Never stop learning." },
        { name: "Robert Han", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg", front: "Finance Major", back: "Invest in yourself." },
        { name: "Lisa Kang", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg", front: "Travel Enthusiast", back: "See the world!" }
    ]
},
{
    id: 'faculty', 
    title: 'Staff & Faculty', 
    type: 'grid',
    subtitle: 'The educators',
    items: [
        { name: "Prof. Music", image: "https://t3.ftcdn.net/jpg/16/24/76/24/360_F_1624762424_4PSCy60WfS2gNhpebmp7X5Vm1fZcHj3o.jpg", front: "Classical & Contemporary Music", back: "Harmonizing passion with discipline." },
        { name: "Mr. Smith", image: "https://t3.ftcdn.net/jpg/16/24/76/24/360_F_1624762424_4PSCy60WfS2gNhpebmp7X5Vm1fZcHj3o.jpg", front: "Math Department", back: "Always show your work." },
        { name: "Ms. Park", image: "https://t3.ftcdn.net/jpg/16/24/76/24/360_F_1624762424_4PSCy60WfS2gNhpebmp7X5Vm1fZcHj3o.jpg", front: "Science Department", back: "Stay curious!" },
        { name: "Dr. Kim", image: "https://t3.ftcdn.net/jpg/16/24/76/24/360_F_1624762424_4PSCy60WfS2gNhpebmp7X5Vm1fZcHj3o.jpg", front: "English Department", back: "Read widely." },
        { name: "Coach Johnson", image: "https://t3.ftcdn.net/jpg/16/24/76/24/360_F_1624762424_4PSCy60WfS2gNhpebmp7X5Vm1fZcHj3o.jpg", front: "Physical Education", back: "Stay active, stay healthy!" },
        { name: "Mrs. Lee", image: "https://t3.ftcdn.net/jpg/16/24/76/24/360_F_1624762424_4PSCy60WfS2gNhpebmp7X5Vm1fZcHj3o.jpg", front: "History Department", back: "Learn from the past." },
        { name: "Mr. Chen", image: "https://t3.ftcdn.net/jpg/16/24/76/24/360_F_1624762424_4PSCy60WfS2gNhpebmp7X5Vm1fZcHj3o.jpg", front: "Art Department", back: "Express yourself creatively." },
        { name: "Dr. Patel", image: "https://t3.ftcdn.net/jpg/16/24/76/24/360_F_1624762424_4PSCy60WfS2gNhpebmp7X5Vm1fZcHj3o.jpg", front: "Computer Science", back: "Code the future." },
        { name: "Ms. Rodriguez", image: "https://t3.ftcdn.net/jpg/16/24/76/24/360_F_1624762424_4PSCy60WfS2gNhpebmp7X5Vm1fZcHj3o.jpg", front: "Spanish Department", back: "¡Viva el aprendizaje!" },
        { name: "Mr. Anderson", image: "https://t3.ftcdn.net/jpg/16/24/76/24/360_F_1624762424_4PSCy60WfS2gNhpebmp7X5Vm1fZcHj3o.jpg", front: "Chemistry Department", back: "Science is everywhere." }
    ]
},

    { 
        id: 'journey', 
        title: 'Our Journey Through College', 
        type: 'timeline',
        subtitle: 'Class of 2025'
    },
    { 
        id: 'clubs', 
        title: 'Debate Club',
        type: 'clubs',
        subtitle: 'Club Event'
    },
    { 
        id: 'superlatives', 
        title: 'Superlatives', 
        type: 'superlatives',
        subtitle: 'Meet the best of the best'
    },
    { 
        id: 'community', 
        title: 'Classroom Life', 
        type: 'community',
        subtitle: ''
    },
    { 
        id: 'signatures', 
        title: 'Yearbook Signatures', 
        type: 'signatures',
        subtitle: 'Leave your mark - Messages from the Class of 2025'
    },

];

// timeline data
const timelineData = [
    {
        icon: 'graduation',
        date: 'November 2022',
        year: 'Freshman Year',
        title: 'Success',
        preview: 'The year we met new people, adjusted to campus life, and found our footing.',
        fullDescription: 'Our freshman year marked the beginning of an incredible journey. We started with orientation week, met our new classmates, and joined various clubs. The year was filled with academic achievements, new friendships, and the excitement of starting college. We participated in the annual talent show and welcomed the holiday season with our first winter formal.'
    },
    {
        icon: 'trophy',
        date: 'September 2023',
        year: 'Sophomore Year',
        title: 'Sports',
        preview: 'A year focused on teamwork, competition, and school spirit.',
        fullDescription: 'Sophomore year brought incredible athletic achievements. Our basketball team won the regional championship, and our track team set new school records. We also hosted the annual sports day, bringing together students from different grades in friendly competition. The year culminated with our spring sports tournament where we showcased true team spirit.'
    },
    {
        icon: 'heart',
        date: 'September 2024',
        year: 'Junior Year',
        title: 'Dance',
        preview: 'Busy schedules, big events, and memories that brought everyone together.',
        fullDescription: 'Junior year was magical with our spectacular winter dance and spring prom. The dance committee worked tirelessly to create unforgettable memories. We also participated in the regional dance competition, showcasing our contemporary and hip-hop routines. The homecoming dance was attended by over 500 students, making it the most successful event in school history.'
    },
    {
        icon: 'music',
        date: 'November 2025',
        year: 'Senior Year',
        title: 'Festival',
        preview: 'The final chapter, celebrating everything we built as a class.',
        fullDescription: 'Our senior year festival was the highlight of our college experience. The annual music and arts festival featured performances from our talented classmates, art exhibitions, and food stalls. We celebrated our diverse cultures through music, dance, and art. The festival served as a meaningful conclusion to our four years together, bringing the entire community together in celebration.'
    }
];

// signature list
let currentPageIndex = 0;
let signatures = [
    { name: "John Doe", message: "Great memories! Best of luck, class crew!", color: 'note-green', rotation: -3 },
    { name: "Jane Doe", message: "Keep in touch everyone! Stay amazing, you're all wonderful!", color: 'note-pink', rotation: 5 },
    { name: "Michael C.", message: "Was a fantastic four years. Let's make the future even better!", color: 'note-yellow', rotation: 0 }
];


const pageContent = document.getElementById('page-content');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const navFooter = document.getElementById('nav-footer');
const menuIcon = document.getElementById('menu-icon');
const sidebar = document.getElementById('sidebar-menu');
const menuLinks = document.querySelectorAll('.menu-link');

// Imported Icons for timeline
const icons = {
    graduation: '<svg viewBox="0 0 24 24"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    music: '<svg viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>'
};

// rednering and navigation

function renderPage() {
    const pageData = yearbookPages[currentPageIndex];
    pageContent.innerHTML = '';

    if (pageData.type === 'cover') {
        navFooter.classList.add('hidden');
    } else {
        navFooter.classList.remove('hidden');
    }

    if (pageData.type !== 'cover') {
        pageContent.innerHTML += `
            <div class="banner">
                <h2 style="color:white;">${pageData.title}</h2>
                <p style="color:white; font-size: 14px;">${pageData.subtitle}</p>
            </div>
        `;
    }

    // page nav with switches
    switch (pageData.type) {
        case 'cover':
            renderCoverPage();
            break;
        case 'toc':
            renderTOCPage();
            break;
        case 'grid':
            renderGridPage(pageData);
            break;
        case 'timeline':
            renderTimelinePage();
            break;
        case 'clubs':
            renderClubsPage();
            break;
        case 'superlatives':
            renderSuperlativesPage();
            break;
        case 'community':
            renderCommunityPage();
            break;
        case 'signatures':
            renderSignaturesPage();
            break;
        case 'form':
            renderSignatureFormPage();
            break;
        default:
            pageContent.innerHTML += `<div style="padding: 50px;">Unknown page type: ${pageData.type}</div>`;
            break;
    }


    prevBtn.style.display = currentPageIndex === 0 ? 'none' : 'block';
    nextBtn.style.display =
    currentPageIndex === yearbookPages.length - 1 ? 'none' : 'block';


    menuLinks.forEach(link => {
        link.classList.remove('current-page');
        if (parseInt(link.dataset.pageIndex) === currentPageIndex) {
            link.classList.add('current-page');
        }
    });
}

// page renders

function renderCoverPage() {
    pageContent.innerHTML = `
        <div id="cover-page">
            <img src="https://www.korea.ac.kr/Web-home/_UI/images/Global_Symbol.jpg" alt="School Logo" style="max-width: 250px;">
            <h1 style="color: var(--primary-color); font-size: 36px;">Class of 2025 – Yearbook</h1>
            <button id="enter-btn">Enter Yearbook</button>
        </div>
    `;
    document.getElementById('enter-btn').addEventListener('click', () => {
        goToPage(1);
    });
}

function renderTOCPage() {
    const tocHTML = yearbookPages.map((page, index) => {
        if (index > 0 && index !== 9) {
            return `
                <div class="toc-item">
                    <div>
                        <a href="#" data-page-index="${index}" class="menu-link" onclick="goToPage(${index})">
                            ${page.title}
                        </a>
                        <p>${page.subtitle || ''}</p>
                    </div>
                    <span style="font-size: 20px; color: #999;">${index + 1}</span>
                </div>
            `;
        }
        return '';
    }).join('');

    pageContent.innerHTML += `<div style="padding: 20px;">${tocHTML}</div>`;
}

function renderGridPage(pageData) {
    const gridHTML = pageData.items.map((item) => {
        return `
            <div class="flip-card-container" onclick="this.querySelector('.flip-card').classList.toggle('is-flipped')">
                <div class="flip-card">
                    <div class="flip-card-front">
                        <img class="profile-img" src="${item.image}" alt="${item.name}" />
                        <h4 style="color: var(--primary-color); margin-bottom: 5px; font-size: 13px;">${item.name}</h4>
                        <p style="font-size: 11px;">${item.front}</p>
                    </div>
                    <div class="flip-card-back">
                        <h4 style="color: var(--primary-color); font-size: 13px;">${item.name}</h4>
                        <p style="font-style: italic; margin-top: 10px;">"${item.back}"</p>
                        <small style="position: absolute; bottom: 10px; color: #666; font-size: 10px;">Click to flip back</small>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    pageContent.innerHTML += `<div class="grid-layout">${gridHTML}</div>`;
}


function renderTimelinePage() {
    const timelineHTML = timelineData.map((item, index) => `
        <div class="timeline-item" onclick="showTimelineModal(${index})">
            <div class="timeline-icon">${icons[item.icon]}</div>
            <div class="timeline-date-card">${item.date}</div>
            <p style="font-size: 10px; margin-top: 5px; color: #999;">${item.year}</p>
            <div class="timeline-content-card">
                <h5>${item.title}</h5>
                <p>${item.preview}</p>
                <small style="color: var(--primary-color); font-size: 10px;">Click to highlight ></small>
            </div>
        </div>
    `).join('');

    pageContent.innerHTML += `
        <div class="timeline-container">
            <div class="timeline-line"></div>
            <div class="timeline-points">
                ${timelineHTML}
            </div>
        </div>
    `;
}

//fucntions with timelime
window.showTimelineModal = function(index) {
    const modal = document.getElementById('timeline-modal');
    const data = timelineData[index];
    
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-date').textContent = `${data.date} - ${data.year}`;
    document.getElementById('modal-description').textContent = data.fullDescription;
    
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('timeline-modal').style.display = 'none';
}

function renderClubsPage() {
    pageContent.innerHTML += `
        <div class="club-grid">
            <div class="club-left">
                <img class="clubImage" 
                     src="https://media.istockphoto.com/id/1193052301/vector/concept-of-consultation-with-a-business-leader-who-discusses-the-directions-with-his.jpg?s=612x612&w=0&k=20&c=ofCh-KpR50_FTgQqq87njcO5E5nAZBL4M7k9Cs6XbQM=" />

                <div class="club-text-box red-bg">
                    <h4>WHAT WE DO</h4>
                    <ul>
                        <li>Practice structured debates on real-world issues</li>
                        <li>Develop public speaking and critical thinking skills</li>
                        <li>Compete in local and regional tournaments</li>
                    </ul>
                </div>
            </div>

            <div class="club-right">
                <div class="club-text-box">
                    <h4>DEBATE CLUB</h4>
                    <p>
                        Debate Club is where students learn to think on their feet, defend ideas with evidence, 
                        and speak confidently in front of others. Members explore current events, ethical questions, 
                        and policy topics through organized debates and discussions.
                    </p>
                </div>

                <div class="club-text-box light-bg">
                    <h4>WHY JOIN?</h4>
                    <ul>
                        <li>Build confidence in speaking and presenting</li>
                        <li>Learn how to form strong, logical arguments</li>
                        <li>Work as a team while respecting opposing views</li>
                    </ul>
                </div>

                <div class="club-stats-grid">
                    <div class="club-stat-box"><h3>30+</h3><p>MEMBERS</p></div>
                    <div class="club-stat-box"><h3>12</h3><p>DEBATES</p></div>
                    <div class="club-stat-box"><h3>5</h3><p>EVENTS</p></div>
                    <div class="club-stat-box"><h3>3</h3><p>AWARDS</p></div>
                </div>
            </div>
        </div>
    `;
}


function renderSuperlativesPage() {
const awards = [
    { title: "Most Likely to Succeed", name: "John Doe", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg" },
    { title: "Best Smile", name: "Jane Park", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg" },
    { title: "Most Creative", name: "Sarah Lee", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg" },
    { title: "Most Athletic", name: "Michael Choi", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg" },
    { title: "Kindest Heart", name: "Emily Jung", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg" },
    { title: "Best Leader", name: "David Kim", image: "https://cdn.vectorstock.com/i/1000v/28/96/young-man-face-cartoon-design-vector-9772896.jpg" }
];


    const awardCards = awards.map(award => `
        <div class="superlative-card">
            <img class="profile-img" src="${award.image}" alt="${award.name}" />
            <h5>${award.title}</h5>
            <p>${award.name}</p>
        </div>
    `).join('');

    pageContent.innerHTML += `
        <div class="superlative-grid">
            ${awardCards}
        </div>
    `;
}


function renderCommunityPage() {
    pageContent.innerHTML += `

        <div class="classroom-section">
            <div class="text-box">
                <h4>COMPUTER LAB</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Students collaborate on coding assignments using Python and Raspberry Pi under the guidance of Prof. Kim.</p>
            </div>
            <div class="image-box">
                <img class = "computerImg" src = "https://media.istockphoto.com/id/164548944/photo/college-students-in-computer-room.jpg?s=612x612&w=0&k=20&c=mAoAUIV-1vWapZVzZcuWOp0ROKN8y7ky8SGcNs6uYOQ=" />
            </div>
        </div>

        <div class="classroom-section reverse">
            <div class="text-box">
                <h4>SCIENCE LAB</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Our chemistry students conduct hands-on experiments with beakers and pH meters in Prof. Park's organic chemistry class.</p>
            </div>
            <div class="image-box">
                <img class "scienceLab" src = "https://static.vecteezy.com/system/resources/thumbnails/016/917/520/large/animated-chemistry-class-in-school-laboratory-experiment-science-lab-looped-flat-color-2d-cartoon-characters-animation-with-classroom-environment-on-background-hd-with-alpha-channel-video.jpg" />
            </div>
        </div>

        <div class="classroom-section full-width">
            <div class="text-box">
                <h4>GROUP STUDY</h4>
                <p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Students gather in study rooms to collaborate on projects and prepare for weekly quizzes. Lorem ipsum dolor sit amet consectetur adipiscing elit.</p>
            </div>
            <div class="image-box">
                <img class = "studentStudy" src = "https://www.shutterstock.com/image-vector/students-study-desks-set-boys-600nw-2526310405.jpg" />
            </div>
        </div>
        
        <div class="classroom-section">

        </div>
    `;
}

function renderSignaturesPage() {
    const signatureHTML = signatures.map(sig => {
        return `
            <div class="signature-note ${sig.color}" style="--rotation: ${sig.rotation}deg;">
                <div class="note-pin"></div>
                <img src = "https://c8.alamy.com/zooms/9/1de95a97ad56462b8f5d50778113b022/r33jkh.jpg" />
                <h5 style="color: var(--primary-color); margin-bottom: 5px; font-size: 13px;">${sig.name}</h5>
                <p style="font-size: 11px;">${sig.message}</p>
            </div>
        `;
    }).join('');

    pageContent.innerHTML += `
        <div id="signature-board">${signatureHTML}</div>
        <button class="nav-arrow" style="margin-top: 20px; font-size: 40px; line-height: 1;" onclick="goToPage(9)">+</button>
    `;
}





//navigation 
window.goToPage = function(index) {
    if (index >= 0 && index < yearbookPages.length) {
        currentPageIndex = index;
        renderPage();
        closeNav();
    }
}

function goToNextPage() {
    if (currentPageIndex < yearbookPages.length - 1) {
        currentPageIndex++;
        renderPage();
    }
}

function goToPreviousPage() {
    if (currentPageIndex > 0) {
        currentPageIndex--;
        renderPage();
    }
}

function openNav() { sidebar.style.width = "250px"; }
function closeNav() { sidebar.style.width = "0"; }


// event listeners
document.addEventListener('DOMContentLoaded', () => {
    nextBtn.addEventListener('click', goToNextPage);
    prevBtn.addEventListener('click', goToPreviousPage);
    menuIcon.addEventListener('click', openNav);
    document.querySelector('.closebtn').addEventListener('click', closeNav);


    document.querySelector('.modal-close').addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('timeline-modal');
        if (e.target === modal) {
            closeModal();
        }
    });

    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const index = parseInt(e.target.dataset.pageIndex);
            goToPage(index);
        });
    });

    renderPage();
});