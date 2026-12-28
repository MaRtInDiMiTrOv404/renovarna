/* ==================================================
   FISK ENTERPRISE - GALLERY.JS
   Project cards from real images
   ================================================== */

(function () {
    'use strict';

    const projects = [
        { title: 'Завършен покрив', category: 'construction', categoryLabel: 'Строителство', desc: 'Нов покрив с керемиди, завършен до детайл.', img: '/api/img?v=2&f=fisk-roof.webp' },
        { title: 'Озеленен двор', category: 'outdoor', categoryLabel: 'Озеленяване', desc: 'Завършен двор с алея, трева и ограда.', img: '/api/img?v=2&f=fisk-yard.webp' },
        { title: 'Паркет рибена кост', category: 'interior', categoryLabel: 'Интериор', desc: 'Завършена подова настилка след ремонт.', img: '/api/img?v=2&f=fisk-floor.webp' },
        { title: 'Къща с ограда и портал', category: 'construction', categoryLabel: 'Строителство', desc: 'Завършена къща, готова за нанасяне.', img: '/api/img?v=2&f=fisk-house2.webp' },
        { title: 'Завършена къща до ключ', category: 'construction', categoryLabel: 'Строителство', desc: 'Модерна еднофамилна къща с завършена фасада, двор и озеленяване.', img: '/api/img?v=2&f=fisk-hero.webp' },
        { title: 'Фасада с дървена тераса', category: 'facade', categoryLabel: 'Фасади', desc: 'Завършена фасада с големи стъкла и дървена тераса.', img: '/api/img?v=2&f=fisk-facade.webp' },
        { title: 'Луксозна завършена баня', category: 'bathroom', categoryLabel: 'Бани', desc: 'Мраморна баня с душ кабина и LED огледало.', img: '/api/img?v=2&f=fisk-bathroom.webp' },
        { title: 'Модерна кухня', category: 'interior', categoryLabel: 'Интериор', desc: 'Завършена кухня с остров и паркет рибена кост.', img: '/api/img?v=2&f=fisk-kitchen.webp' },
        { title: 'Светла дневна', category: 'interior', categoryLabel: 'Интериор', desc: 'Завършен интериор с паркет и големи прозорци.', img: '/api/img?v=2&f=fisk-living.webp' },
        { title: 'Уютна спалня', category: 'interior', categoryLabel: 'Интериор', desc: 'Завършена спалня с топло осветление.', img: '/api/img?v=2&f=fisk-bedroom.webp' },
        // FACADES

        // INTERIOR
        {
            title: 'Трапезария с дървен под',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Завършена трапезария с голяма маса и излаз към тераса.',
            img: 'interior-01.jpg'
        },
        {
            title: 'Кухня с остров и паркет',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Модерна кухня с остров и паркет „рибена кост“.',
            img: 'interior-02.jpg'
        },
        {
            title: 'Светла дневна след ремонт',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Завършена дневна с дървен под и вградени шкафове.',
            img: 'interior-03.jpg'
        },
        {
            title: 'Кухня с барплот',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Кухня с остров, барплот и вградена винарна.',
            img: 'interior-04.jpg'
        },
        {
            title: 'Хол с ъглов диван',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Завършен хол с диван, скрито осветление и големи прозорци.',
            img: 'interior-05.jpg'
        },
        {
            title: 'Дневна с трапезария',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Отворено пространство с паркет „рибена кост“ и трапезна маса.',
            img: 'interior-06.jpg'
        },

        // BATHROOMS
        {
            title: 'Баня с голямо огледало',
            category: 'bathroom',
            categoryLabel: 'Бани',
            desc: 'Завършена баня с огледало, осветление и светли плочки.',
            img: 'bathroom-01.jpg'
        },
        {
            title: 'Душ зона с дървесен декор',
            category: 'bathroom',
            categoryLabel: 'Бани',
            desc: 'Завършена душ зона с плочки с дървесна шарка.',
            img: 'bathroom-05.jpg'
        },
        {
            title: 'Завършена баня с тоалетна',
            category: 'bathroom',
            categoryLabel: 'Бани',
            desc: 'Мраморна баня с мивка, душ и висяща тоалетна.',
            img: 'bathroom-06.jpg'
        },

        // CONSTRUCTION

        // OUTDOOR / FLOORING
    ];

    function renderProjects(filter) {
        filter = filter || 'all';
        const grid = document.getElementById('projectsGrid');
        if (!grid) return;
        grid.innerHTML = '';
        const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
        filtered.forEach((project, idx) => {
            const card = document.createElement('article');
            card.className = 'project-card reveal';
            card.style.transitionDelay = (idx * 0.05) + 's';
            card.innerHTML = `
                <div class="project-card__image">
                    <span class="project-card__category">${project.categoryLabel}</span>
                    <img src="${project.img.startsWith('/') ? project.img : 'assets/images/projects/' + project.img}" alt="${project.title}" loading="lazy">
                </div>
                <div class="project-card__body">
                    <h3 class="project-card__title">${project.title}</h3>
                    <p class="project-card__desc">${project.desc}</p>
                </div>
            `;
            grid.appendChild(card);
            setTimeout(() => card.classList.add('is-visible'), 50);
        });
    }

    renderProjects();

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            renderProjects(btn.dataset.filter);
        });
    });

})();
