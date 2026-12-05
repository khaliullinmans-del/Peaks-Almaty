const peaks = [
    // БРОНЗОВЫЕ
    {
        id: 1, name: "Пик Фурманова", height: 3053, level: "bronze", levelName: "Бронзовый",
        images: {
            summer: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=2070&auto=format&fit=crop"
        },
        time: "7–8 часов", distance: "14–15 км (туда-обратно)", gain: "~1360 м",
        difficulty: "Средняя", season: "Июнь – Сентябрь",
        description: "Самый популярный маршрут для первого знакомства с вершинами. Старт от Медеу. На полпути находятся знаменитые Небесные качели.",
        extraInfo: "Тропа хорошо натоптана, но в дождливую погоду скользко. Обязательно берите воду и перекус."
    },
    {
        id: 2, name: "Большой Алматинский пик (БАП)", height: 3680, level: "bronze", levelName: "Бронзовый",
        images: {
            summer: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2070&auto=format&fit=crop"
        },
        time: "12–15 часов", distance: "22–26 км", gain: "1680–2316 м",
        difficulty: "Высокая", season: "Июнь – Октябрь",
        description: "Пирамида, которую видно из любой точки города. Маршрут начинается от нижнего КПП.",
        extraInfo: "В верхней части — крутые осыпи. Нужна серьезная физическая подготовка."
    },
    {
        id: 3, name: "Пик Кумбель", height: 3200, level: "bronze", levelName: "Бронзовый",
        images: {
            summer: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1548777123-e216912df7d8?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=2070&auto=format&fit=crop"
        },
        time: "8–10 часов", distance: "19–28 км", gain: "1700–1987 м",
        difficulty: "Высокая", season: "Июнь – Сентябрь",
        description: "Один из самых длинных маршрутов бронзового уровня. Старт обычно от экопоста или «Ак-Булака».",
        extraInfo: "Выше Кок-Жайляу источников нет, берите запас воды."
    },
    {
        id: 4, name: "Пик Букреева", height: 3010, level: "bronze", levelName: "Бронзовый",
        images: {
            summer: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2070&auto=format&fit=crop"
        },
        time: "6–7 часов", distance: "12–14 км", gain: "~1000 м",
        difficulty: "Средняя", season: "Май – Октябрь",
        description: "Назван в честь известного альпиниста. Относительно доступный маршрут с красивыми видами.",
        extraInfo: "Отличный вариант для первого знакомства с вершинами Заилийского Алатау."
    },
    {
        id: 5, name: "Пик Чимбулачка", height: 3450, level: "bronze", levelName: "Бронзовый",
        images: {
            summer: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1548777123-e216912df7d8?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=2070&auto=format&fit=crop"
        },
        time: "9–11 часов", distance: "18–20 км", gain: "~1400 м",
        difficulty: "Средняя", season: "Июнь – Сентябрь",
        description: "Популярная вершина рядом с Шымбулаком. Красивые панорамы и доступный маршрут.",
        extraInfo: "Можно совместить с прогулкой по Шымбулаку."
    },

    // СЕРЕБРЯНЫЕ
    {
        id: 6, name: "Пик Советов", height: 4317, level: "silver", levelName: "Серебряный",
        images: {
            summer: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2070&auto=format&fit=crop"
        },
        time: "2 дня / 1 ночевка", distance: "~30 км", gain: "~2000+ м",
        difficulty: "Очень высокая (1А)", season: "Июль – Сентябрь",
        description: "Переход от хайкинга к альпинизму. Маршрут включает ночевку в лагере у слияния рек.",
        extraInfo: "Требуется опыт и снаряжение (каска, треккинговая обувь)."
    },
    {
        id: 7, name: "Пик Титова", height: 3871, level: "silver", levelName: "Серебряный",
        images: {
            summer: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=2070&auto=format&fit=crop"
        },
        time: "10–12 часов", distance: "~20 км", gain: "~1500 м",
        difficulty: "Высокая", season: "Июль – Сентябрь",
        description: "Полноценный день из Шымбулака через Малоалматинское ущелье. Живописный маршрут.",
        extraInfo: "Требует хорошей физической формы."
    },
    {
        id: 8, name: "Пик Турист", height: 3954, level: "silver", levelName: "Серебряный",
        images: {
            summer: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1548777123-e216912df7d8?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2070&auto=format&fit=crop"
        },
        time: "11–13 часов", distance: "~22 км", gain: "~1600 м",
        difficulty: "Высокая", season: "Июль – Сентябрь",
        description: "Вершина с отличными видами на окрестные ущелья. Популярна среди опытных туристов.",
        extraInfo: "Рекомендуется идти с гидом или опытным напарником."
    },
    {
        id: 9, name: "Пик Карнизный", height: 4075, level: "silver", levelName: "Серебряный",
        images: {
            summer: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=2070&auto=format&fit=crop"
        },
        time: "2 дня / 1 ночевка", distance: "~25 км", gain: "~1800 м",
        difficulty: "Очень высокая", season: "Июль – Сентябрь",
        description: "Технически несложный, но требующий выносливости маршрут. Название говорит само за себя — есть карнизы.",
        extraInfo: "Внимательно следите за погодой."
    },
    {
        id: 10, name: "Пик Героев Панфиловцев", height: 4120, level: "silver", levelName: "Серебряный",
        images: {
            summer: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2070&auto=format&fit=crop"
        },
        time: "2 дня / 1 ночевка", distance: "~28 км", gain: "~1900 м",
        difficulty: "Очень высокая", season: "Июль – Сентябрь",
        description: "Маршрут с богатой историей и красивыми видами. Требует хорошей подготовки.",
        extraInfo: "Возможны сильные ветра на гребне."
    },

    // ЗОЛОТЫЕ
    {
        id: 11, name: "Пик Нурсултан", height: 4376, level: "gold", levelName: "Золотой",
        images: {
            summer: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1548777123-e216912df7d8?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=2070&auto=format&fit=crop"
        },
        time: "2–3 дня", distance: "~35 км", gain: "~2200 м",
        difficulty: "Экспедиция (1Б)", season: "Июль – Август",
        description: "Одна из самых сложных вершин программы. Требует альпинистской подготовки.",
        extraInfo: "Обязательно наличие гида и специального снаряжения."
    },
    {
        id: 12, name: "Пик Молодежный", height: 4147, level: "gold", levelName: "Золотой",
        images: {
            summer: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2070&auto=format&fit=crop"
        },
        time: "2 дня / 1 ночевка", distance: "~30 км", gain: "~2000 м",
        difficulty: "Очень высокая", season: "Июль – Сентябрь",
        description: "Живописная вершина, популярная среди опытных туристов. Скальные участки требуют внимания.",
        extraInfo: "Рекомендуется страховка на скальном участке."
    },
    {
        id: 13, name: "Пик Хрищатого", height: 3950, level: "gold", levelName: "Золотой",
        images: {
            summer: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=2070&auto=format&fit=crop"
        },
        time: "2 дня / 1 ночевка", distance: "~28 км", gain: "~1800 м",
        difficulty: "Очень высокая", season: "Июль – Сентябрь",
        description: "Назван в честь известного альпиниста. Маршрут с элементами скалолазания.",
        extraInfo: "Требуется опыт скалолазания."
    },
    {
        id: 14, name: "Пик Каргалинский", height: 3675, level: "gold", levelName: "Золотой",
        images: {
            summer: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1548777123-e216912df7d8?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2070&auto=format&fit=crop"
        },
        time: "2 дня / 1 ночевка", distance: "~26 км", gain: "~1700 м",
        difficulty: "Высокая", season: "Июль – Сентябрь",
        description: "Удаленная вершина между ущельями. Требует ночевки и хорошей подготовки.",
        extraInfo: "Мало посещаемый маршрут, берите навигатор."
    },
    {
        id: 15, name: "Пик Каменский", height: 3674, level: "gold", levelName: "Золотой",
        images: {
            summer: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=2070&auto=format&fit=crop"
        },
        time: "2 дня / 1 ночевка", distance: "~25 км", gain: "~1600 м",
        difficulty: "Высокая", season: "Июль – Сентябрь",
        description: "Соседствует с Каргалинским пиком. Отличные виды и дикая природа.",
        extraInfo: "Маршрут для тех, кто уже имеет опыт многодневных походов."
    },
    {
        id: 16, name: "Пик Талгар", height: 4973, level: "gold", levelName: "Золотой",
        images: {
            summer: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop",
            winter: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=2070&auto=format&fit=crop",
            autumn: "https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2070&auto=format&fit=crop"
        },
        time: "~1 неделя", distance: "Экспедиция", gain: "Значительный",
        difficulty: "Экспедиция (3А+)", season: "Июль – Август",
        description: "Высшая точка Заилийского Алатау. Серьезное альпинистское мероприятие.",
        extraInfo: "Только для опытных альпинистов с гидом."
    }
];

const peaksGrid = document.getElementById('peaksGrid');
const modal = document.getElementById('peakModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.getElementById('closeModal');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentSeason = 'summer';

function renderPeaks(filter = 'all') {
    peaksGrid.innerHTML = '';
    const filteredPeaks = filter === 'all' ? peaks : peaks.filter(p => p.level === filter);

    filteredPeaks.forEach(peak => {
        const card = document.createElement('div');
        card.className = 'peak-card';
        card.innerHTML = `
            <img src="${peak.images[currentSeason]}" alt="${peak.name}" class="peak-img" loading="lazy">
            <div class="card-info">
                <div class="badge ${peak.level}">${peak.levelName}</div>
                <h3 class="peak-name">${peak.name}</h3>
                <div class="peak-height"><i class="fas fa-mountain"></i> ${peak.height} м</div>
            </div>
        `;
        card.addEventListener('click', () => openModal(peak));
        peaksGrid.appendChild(card);
    });
}

function openModal(peak) {
    // Карта Google
    const mapQuery = encodeURIComponent(`${peak.name} Алматы`);
    const googleMapUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
    // Карта 2ГИС (упрощенная ссылка для встраивания)
    const twogisUrl = `https://2gis.kz/almaty/search/${encodeURIComponent(peak.name)}`;

    modalBody.innerHTML = `
        <div class="photo-gallery">
            <img src="${peak.images.summer}" alt="Лето" class="peak-img" style="height: 150px; width: auto; border-radius: 10px;">
            <img src="${peak.images.winter}" alt="Зима" class="peak-img" style="height: 150px; width: auto; border-radius: 10px;">
            <img src="${peak.images.autumn}" alt="Осень" class="peak-img" style="height: 150px; width: auto; border-radius: 10px;">
        </div>

        <h2>${peak.name}</h2>
        <p style="color: #aaa; margin-bottom: 10px;">${peak.height} м • ${peak.levelName} уровень</p>

        <div class="season-selector">
            <button class="season-btn ${currentSeason === 'summer' ? 'active' : ''}" onclick="changeSeason('summer')">Лето</button>
            <button class="season-btn ${currentSeason === 'winter' ? 'active' : ''}" onclick="changeSeason('winter')">Зима</button>
            <button class="season-btn ${currentSeason === 'autumn' ? 'active' : ''}" onclick="changeSeason('autumn')">Осень</button>
        </div>

        <div class="detail-row"><span>Время в пути</span> <span>${peak.time}</span></div>
        <div class="detail-row"><span>Дистанция</span> <span>${peak.distance}</span></div>
        <div class="detail-row"><span>Набор высоты</span> <span>${peak.gain}</span></div>
        <div class="detail-row"><span>Сложность</span> <span>${peak.difficulty}</span></div>
        <div class="detail-row"><span>Сезон</span> <span>${peak.season}</span></div>

        <p style="margin-top: 15px; line-height: 1.6; color: #ddd;">${peak.description}</p>
        <p style="margin-top: 10px; line-height: 1.6; color: #bbb; font-size: 0.9rem;">${peak.extraInfo}</p>

        <div class="map-container">
            <div class="map-tabs">
                <button class="map-tab active" onclick="switchMap('google', '${peak.name}')">Google Maps</button>
                <button class="map-tab" onclick="switchMap('2gis', '${peak.name}')">2ГИС</button>
            </div>
            <iframe id="mapFrame" src="${googleMapUrl}" class="map-frame" allowfullscreen="" loading="lazy"></iframe>
        </div>

        <a href="${twogisUrl}" target="_blank" class="route-btn" style="margin-top: 15px; background: #4caf50; color: #fff;">
            Открыть в 2ГИС (полный маршрут)
        </a>
    `;
    modal.classList.add('active');
}
