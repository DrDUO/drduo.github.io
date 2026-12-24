/* Live deployments: turn the existing links into cards */
const chips = [...document.querySelectorAll('#projects a.chip')];
if (chips.length) {
    const grid = document.createElement('div');
    grid.className = 'live-grid';
    chips[0].before(grid);
    chips.forEach(a => {
        const name = a.textContent.trim();
        a.innerHTML = `<span class="globe"><i class="fa-solid fa-globe"></i></span>
            <span><strong>${name}</strong><small>${a.hostname}</small><span class="status">Live</span></span>
            <i class="fa-solid fa-arrow-up-right-from-square"></i>`;
        grid.append(a);
    });
}

/* Project sliders: one card per step, looping */
document.querySelectorAll('.rail').forEach(rail => {
    const head = rail.previousElementSibling;
    let busy = false, paused = false, startX = null;

    const visible = () => (innerWidth > 991 ? 3 : innerWidth > 575 ? 2 : 1);

    function move(dir) {
        if (busy || rail.children.length <= visible()) return;
        busy = true;
        const cards = [...rail.children];
        const step = cards[0].offsetWidth + parseFloat(getComputedStyle(rail).columnGap);
        if (dir < 0) rail.prepend(rail.lastElementChild);
        const frames = dir > 0 ? [0, -step] : [-step, 0];
        const runs = [...rail.children].map(card =>
            card.animate(frames.map(x => ({ transform: `translateX(${x}px)` })), { duration: 500, easing: 'ease' }));
        runs[0].onfinish = () => {
            if (dir > 0) rail.append(rail.firstElementChild);
            busy = false;
        };
    }

    head.querySelectorAll('[data-d]').forEach(button => button.addEventListener('click', e => {
        e.stopPropagation(); // replaces the old scroll behaviour
        move(Number(button.dataset.d));
    }));

    [rail, head].forEach(el => {
        el.addEventListener('mouseenter', () => (paused = true));
        el.addEventListener('mouseleave', () => (paused = false));
    });

    rail.addEventListener('touchstart', e => (startX = e.touches[0].clientX), { passive: true });
    rail.addEventListener('touchend', e => {
        const moved = e.changedTouches[0].clientX - startX;
        if (Math.abs(moved) > 40) move(moved < 0 ? 1 : -1);
    });

    setInterval(() => { if (!paused && !document.hidden) move(1); }, 4000);
});

/* Wrap each project picture in a laptop mock-up */
document.querySelectorAll('.rail .game img').forEach(img => {
    const laptop = document.createElement('span');
    laptop.className = 'laptop';
    laptop.innerHTML = '<span class="screen"></span><span class="base"></span>';
    img.before(laptop);
    laptop.firstChild.append(img);
});

/* Technical descriptions: [overview, ...key points] */
const DETAILS = {
    allexama: ['A PHP and MySQL examination platform for universities and colleges that runs at the venue without internet or external AI services.',
        'Four question types: multiple choice, fill in the blank, written answers marked on key points, and diagrams marked on shapes and connections.',
        'An offline marking engine gives a plain-language reason for every mark.', 'Random papers are drawn from several question sources, across four role-based portals.', 'The exam room offers a live timer, autosave, a maths keypad and a diagram builder.'],
    getitright: ['A web application for checking the originality of documents, designed to run on ordinary web hosting.',
        'Detects copied text, reworded text and AI-style passages (an estimate, not proof).', 'Produces a highlighted report that links to each matched source.',
        'Includes grammar correction, PDF conversion, a text reader, a credit wallet and an administration console.', 'Needs no paid search API, command line, queue or cache server.'],
    geoventra: ['A mobile-first attendance platform (web, installable PWA and Android) for large lecture halls.',
        'Checks who is marking through face matching with liveness, using a 128-point face vector.', 'Checks when, through a timed session and a 6-digit class code.',
        'Checks where, with a geofence that accounts for GPS accuracy and flags uncertain cases to the lecturer.', 'Designed for classes of up to about 2,000 students without classroom hardware or Wi-Fi.'],
    learncast: ['A live classroom that works over plain HTTP, with no plug-ins, WebSocket server or media server.',
        'Voice, whiteboard, screen sharing, chat, polls, raised hands and automatic attendance.', 'Students read small static files, so no PHP worker is held per viewer.',
        'Keeps delay bounded on weak uplinks by sending one upload at a time and adapting quality.', 'Voice uses about 65 kbps, which suits mobile data.'],
    memo360: ['A digital memorandum and approval workflow platform for institutions.',
        'The sender picks the endorsing officers and the office that gives the final decision.', 'Memos move in order; each officer can comment, approve, forward or reject.',
        'Every action is recorded with the person, comment and time.', 'The sender can track the memo at any stage.'],
    laduo: ['A support assistant for typed or spoken questions, built with PHP 8, MySQL or MariaDB and plain JavaScript.',
        'Answers come from a knowledge base the organisation edits or uploads as CSV, JSON or text.', 'User feedback shows which answers helped, and administrators review unanswered questions.',
        'Unsolved cases are e-mailed to the right officer with the full conversation.', 'Configured from an admin console, without code changes.'],
    visora: ['A browser-based HD voice and video calling application using personal 9-digit Call IDs.',
        'Signalling runs over HTTPS and MySQL, without a WebSocket daemon.', 'Media travels directly between browsers.',
        'Includes accounts, contacts, call history, presence, ringtones and password recovery.', 'Installable as a PWA and deployable on shared hosting through a web installer.'],
    'farm-guard': ['A wearable safety and security system designed for farmers in remote parts of Nigeria.',
        'Monitors heart rate, movement, surroundings and GPS position.', 'Processes data on the device and communicates over GSM and LoRaWAN.',
        'Alerts for geofence exits, falls, health emergencies, hazardous gas and temperature.', 'Events are logged to the cloud for predictive analytics and preventive advice.'],
    atlics: ['A proposed adaptive traffic light control system, with Lagos State as the case study. It is a design and documentation project.',
        'Computer vision and IoT sensors measure the queue on each approach.', 'Green time is allocated in proportion to demand.',
        'Edge computing decides locally, while the cloud coordinates junctions and updates models.', 'Fallback modes keep signals predictable during power or network failures.'],
    airpoint: ['A touchless interface that controls a browser desktop with hand gestures and a webcam.',
        'A hand-tracking model finds 21 landmarks, which an interaction engine turns into mouse actions.', 'Supports click, drag, scroll, zoom and screen switching.',
        'Camera frames are processed locally; no cloud or database is used.', 'Ships with a 3D desktop and 14 gesture-friendly apps on PHP.'],
    goalbox: ['A playable 11-a-side 3D football game that runs in a modern browser without installation.',
        'Stadiums, crowd, players and pitch are generated by code at run time.', 'Offside, fouls, cards, set pieces and substitutions.',
        '92 teams, 8 competitions and 14 stadiums, with a broadcast-style camera.', 'Plays with keyboard or touch.']
};

document.querySelector('#m').addEventListener('show.bs.modal', () => {
    const title = document.querySelector('#mt').textContent;
    const project = PROJECTS.find(p => p.t === title);
    const [overview, ...points] = DETAILS[project.k];
    const text = document.querySelector('#md');
    text.textContent = overview;
    document.querySelector('#m .tech')?.remove();
    text.insertAdjacentHTML('afterend', `<ul class="tech">${points.map(x => `<li>${x}</li>`).join('')}</ul>`);
});
