/* ==================================================
   FISK ENTERPRISE - GALLERY.JS
   Project cards from real images
   ================================================== */

(function () {
    'use strict';

    const projects = [
        { title: 'Завършена къща до ключ', category: 'construction', categoryLabel: 'Строителство', desc: 'Модерна еднофамилна къща с завършена фасада, двор и озеленяване.', img: '/api/img?v=2&f=fisk-hero.webp' },
        { title: 'Фасада с дървена тераса', category: 'facade', categoryLabel: 'Фасади', desc: 'Завършена фасада с големи стъкла и дървена тераса.', img: '/api/img?v=2&f=fisk-facade.webp' },
        { title: 'Луксозна завършена баня', category: 'bathroom', categoryLabel: 'Бани', desc: 'Мраморна баня с душ кабина и LED огледало.', img: '/api/img?v=2&f=fisk-bathroom.webp' },
        { title: 'Модерна кухня', category: 'interior', categoryLabel: 'Интериор', desc: 'Завършена кухня с остров и паркет рибена кост.', img: '/api/img?v=2&f=fisk-kitchen.webp' },
        { title: 'Светла дневна', category: 'interior', categoryLabel: 'Интериор', desc: 'Завършен интериор с паркет и големи прозорци.', img: '/api/img?v=2&f=fisk-living.webp' },
        { title: 'Уютна спалня', category: 'interior', categoryLabel: 'Интериор', desc: 'Завършена спалня с топло осветление.', img: '/api/img?v=2&f=fisk-bedroom.webp' },
        // FACADES
        {
            title: 'Модерна жилищна сграда',
            category: 'facade',
            categoryLabel: 'Фасади',
            desc: 'Цялостно строителство на двуетажна жилищна сграда с бяла фасада и големи прозорци.',
            img: 'facade-01.jpg'
        },
        {
            title: 'Външна тераса и веранда',
            category: 'facade',
            categoryLabel: 'Фасади',
            desc: 'Изграждане на външна тераса с дървена настилка и стъклени парапети.',
            img: 'facade-02.jpg'
        },
        {
            title: 'Завършена къща с двор',
            category: 'facade',
            categoryLabel: 'Фасади',
            desc: 'Завършен екстериор на двуетажна къща с озеленен двор и пътеки.',
            img: 'facade-03.jpg'
        },
        {
            title: 'Сграда в процес на строеж',
            category: 'facade',
            categoryLabel: 'Фасади',
            desc: 'Строителен обект с метална носеща конструкция и монтаж на фасадни профили.',
            img: 'facade-04.jpg'
        },
        {
            title: 'Триетажна жилищна сграда',
            category: 'facade',
            categoryLabel: 'Фасади',
            desc: 'Цялостно строителство на триетажна сграда с мазилка и прозорци.',
            img: 'facade-05.jpg'
        },
        {
            title: 'Къща с външно стълбище',
            category: 'facade',
            categoryLabel: 'Фасади',
            desc: 'Двуетажна къща с балкон, външно стълбище и озеленяване.',
            img: 'facade-06.jpg'
        },

        // INTERIOR
        {
            title: 'Просторен хол с кухня',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Модерен хол с паркет "херинга", бял кухненски остров и голяма маса.',
            img: 'interior-01.jpg'
        },
        {
            title: 'Завършен хол с паркет',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Дълга дневна с паркет "риба кост", бяла мебел и голям прозорец.',
            img: 'interior-02.jpg'
        },
        {
            title: 'Модерна кухня и трапезария',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Отворено пространство с кухня, барплот, вградени уреди и шарен паркет.',
            img: 'interior-03.jpg'
        },
        {
            title: 'Хол с ъглов диван',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Модерно обзаведен хол с ламинат, скрито осветление и декоративни панели.',
            img: 'interior-04.jpg'
        },
        {
            title: 'Спалня с гардероб',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Завършена спалня с бял гардероб, легло и балконски прозорец.',
            img: 'interior-05.jpg'
        },
        {
            title: 'Модерна спалня с тапет',
            category: 'interior',
            categoryLabel: 'Интериор',
            desc: 'Спалня с двойно легло, тапет с растителен мотив и дървена табла.',
            img: 'interior-06.jpg'
        },

        // BATHROOMS
        {
            title: 'Луксозна баня с вана',
            category: 'bathroom',
            categoryLabel: 'Бани',
            desc: 'Модерна баня с мраморни плочки, вана и декоративна стена.',
            img: 'bathroom-01.jpg'
        },
        {
            title: 'Баня с душ кабина',
            category: 'bathroom',
            categoryLabel: 'Бани',
            desc: 'Завършена баня с мраморни плочки, душ кабина и вградено осветление.',
            img: 'bathroom-02.jpg'
        },
        {
            title: 'Тоалетна с акцент',
            category: 'bathroom',
            categoryLabel: 'Бани',
            desc: 'Малка тоалетна със светлозелен акцент, огледало и рафтове.',
            img: 'bathroom-03.jpg'
        },
        {
            title: 'Модерна баня с висяща тоалетна',
            category: 'bathroom',
            categoryLabel: 'Бани',
            desc: 'Съвременна баня с висяща тоалетна, мивка и душ кабина.',
            img: 'bathroom-04.jpg'
        },
        {
            title: 'Баня с дъбов под',
            category: 'bathroom',
            categoryLabel: 'Бани',
            desc: 'Завършена баня с душ кабина, тоалетна и бял гардероб с огледало.',
            img: 'bathroom-05.jpg'
        },
        {
            title: 'Завършена баня с мебели',
            category: 'bathroom',
            categoryLabel: 'Бани',
            desc: 'Модерна баня с бяла мебел, огледало, врата и стени от светъл камък.',
            img: 'bathroom-06.jpg'
        },

        // CONSTRUCTION
        {
            title: 'Строителна площадка',
            category: 'construction',
            categoryLabel: 'Строителство',
            desc: 'Метален скелет на сграда и бетонирани пътеки в активен строителен обект.',
            img: 'construction-01.jpg'
        },
        {
            title: 'Армиран бетонен под',
            category: 'construction',
            categoryLabel: 'Строителство',
            desc: 'Подготовка на армиран бетонен под с метална арматурна мрежа.',
            img: 'construction-02.jpg'
        },
        {
            title: 'Дървена покривна конструкция',
            category: 'construction',
            categoryLabel: 'Строителство',
            desc: 'Монтаж на дървена покривна конструкция (гредоред) върху бетонна плоча.',
            img: 'construction-03.jpg'
        },
        {
            title: 'Хидроизолация на покрив',
            category: 'construction',
            categoryLabel: 'Строителство',
            desc: 'Положена хидроизолация и армировъчна мрежа на покривна плоча.',
            img: 'construction-04.jpg'
        },
        {
            title: 'Фундамент с арматура',
            category: 'construction',
            categoryLabel: 'Строителство',
            desc: 'Изкоп с армировка и кофраж, подготвен за бетониране на фундамент.',
            img: 'construction-05.jpg'
        },
        {
            title: 'Монтаж на гипсокартон',
            category: 'construction',
            categoryLabel: 'Строителство',
            desc: 'Довършителни работи – монтаж на гипсокартонени конструкции по тавана.',
            img: 'construction-06.jpg'
        },

        // OUTDOOR / FLOORING
        {
            title: 'Дървена тераса',
            category: 'outdoor',
            categoryLabel: 'Озеленяване',
            desc: 'Открита веранда с дървена/композитна настилка и гледка към двора.',
            img: 'outdoor-01.jpg'
        },
        {
            title: 'Външна настилка',
            category: 'outdoor',
            categoryLabel: 'Озеленяване',
            desc: 'Монтаж на гранитогрес на външна тераса с подготвена основа.',
            img: 'outdoor-02.jpg'
        },
        {
            title: 'Каменна настилка и стълби',
            category: 'outdoor',
            categoryLabel: 'Озеленяване',
            desc: 'Външен изглед с каменна настилка, стълби и озеленяване.',
            img: 'outdoor-03.jpg'
        },
        {
            title: 'Модерен вход и антре',
            category: 'outdoor',
            categoryLabel: 'Озеленяване',
            desc: 'Завършен вход с зелена стена, бял гардероб, огледало и ламинат.',
            img: 'outdoor-04.jpg'
        },
        {
            title: 'Градина и озеленяване',
            category: 'outdoor',
            categoryLabel: 'Озеленяване',
            desc: 'Облагородяване на двор с градински растения и пътеки.',
            img: 'outdoor-05.jpg'
        }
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
