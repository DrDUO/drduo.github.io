const $ = s => document.querySelector(s),
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
[
    ['edu', 'Education and integrity'],
    ['work', 'Workflow and communication'],
    ['lab', 'IoT, vision and games']
].forEach(([c, name]) => {
    $('#rails').insertAdjacentHTML('beforeend', `<div class="head"><h3 class="sub">${name}</h3><div><button data-d="-1" aria-label="Scroll left"><i class="fa-solid fa-chevron-left"></i></button> <button data-d="1" aria-label="Scroll right"><i class="fa-solid fa-chevron-right"></i></button></div></div><div class="rail">${PROJECTS.filter(p=>p.c===c).map(p=>`<button class="game" data-k="${p.k}"><img src="${p.i[0]}" alt="${p.t} preview" loading="lazy"><i class="fa-solid fa-play"></i><div><strong>${p.t}</strong><small>${p.st}</small></div></button>`).join('')}</div>`);
});
document.addEventListener('click', e => {
    const d = e.target.closest('[data-d]'),
        g = e.target.closest('.game');
    if (d) d.closest('.head').nextElementSibling.scrollBy({
        left: d.dataset.d * 350,
        behavior: 'smooth'
    });
    if (g) {
        const p = PROJECTS.find(x => x.k === g.dataset.k);
        $('#mt').textContent = p.t;
        $('#md').textContent = p.s;
        $('#ml').href = 'https://github.com/DrDUO/' + p.k;
        $('#car .carousel-inner').innerHTML = p.i.map((s, n) => `<div class="carousel-item ${n?'':'active'}"><img src="${s}" alt="${p.t} design ${n+1}"></div>`).join('');
        bootstrap.Modal.getOrCreateInstance('#m').show();
    }
    if (e.target.closest('#burger')) document.body.classList.toggle(innerWidth > 991 ? 'closed' : 'open');
    else if (e.target.closest('#side a')) document.body.classList.remove('open');
});
if (!still) {
    document.querySelectorAll('.tilt').forEach(el => {
        el.addEventListener('pointermove', e => {
            const r = el.getBoundingClientRect(),
                x = (e.clientX - r.left) / r.width - .5,
                y = (e.clientY - r.top) / r.height - .5;
            el.style.transform = `perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg)`
        });
        el.addEventListener('pointerleave', () => el.style.transform = '');
    });

}

const counter = $('[data-count]');
new IntersectionObserver((es, o) => {
    if (!es[0].isIntersecting) return;
    o.disconnect();
    let start;
    requestAnimationFrame(function step(t) {
        start ??= t;
        const k = Math.min((t - start) / 4000, 1);
        counter.textContent = Math.floor(k * counter.dataset.count).toLocaleString('en-US') + (k < 1 ? '' : '+');
        if (k < 1) requestAnimationFrame(step);
    });
}).observe(counter);