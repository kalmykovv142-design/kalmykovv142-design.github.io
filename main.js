// ============================================
// Инициализация при загрузке DOM (ЛР №12, 13)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initCanvas();
    initLessons();
    initVocabulary();
    initContactForm();
    initReviews();
});

// ============================================
// ЛР №10 — Canvas: диаграмма результатов
// ============================================
function initCanvas() {
    const canvas = document.getElementById('statsCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Градиентный фон
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, '#f5f7fa');
    gradient.addColorStop(1, '#e0e7ef');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Данные: средний балл по темам
    const topics = ['Simple', 'Continuous', 'Perfect', 'Passive', 'Conditionals'];
    const scores = [82, 75, 68, 88, 71];
    const barWidth = 80;
    const startX = 60;
    const maxHeight = 180;
    
    // Столбцы
    for (let i = 0; i < scores.length; i++) {
        const height = (scores[i] / 100) * maxHeight;
        const x = startX + i * (barWidth + 20);
        const y = canvas.height - height - 50;
        
        const barGradient = ctx.createLinearGradient(x, y, x, y + height);
        barGradient.addColorStop(0, '#3498db');
        barGradient.addColorStop(1, '#2980b9');
        ctx.fillStyle = barGradient;
        ctx.fillRect(x, y, barWidth, height);
        
        // Подписи
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(topics[i], x + barWidth/2, canvas.height - 25);
        ctx.fillText(scores[i], x + barWidth/2, y - 5);
    }
    
    // Заголовок
    ctx.font = 'bold 16px Arial';
    ctx.fillStyle = '#2c3e50';
    ctx.textAlign = 'left';
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 4;
    ctx.fillText('Средний балл класса (9 "А")', 20, 30);
    ctx.shadowBlur = 0;
}

// ============================================
// ЛР №12, 13, 14 — Уроки: фильтры, поиск, модалка
// ============================================
const lessons = [
    { id: 1, class: '5', topic: 'My Family', grammar: 'Present Simple', 
      desc: 'Знакомство с темой "Семья". Изучаем лексику и Present Simple.' },
    { id: 2, class: '5', topic: 'Animals', grammar: 'Plurals', 
      desc: 'Животные и множественное число существительных.' },
    { id: 3, class: '6', topic: 'Daily Routine', grammar: 'Present Simple vs Continuous', 
      desc: 'Распорядок дня. Сравнение Present Simple и Continuous.' },
    { id: 4, class: '7', topic: 'Travelling', grammar: 'Past Continuous', 
      desc: 'Путешествия. Past Continuous для описаний в прошлом.' },
    { id: 5, class: '7', topic: 'Famous People', grammar: 'Past Simple', 
      desc: 'Известные люди. Биографии в Past Simple.' },
    { id: 6, class: '8', topic: 'Mass Media', grammar: 'Passive Voice', 
      desc: 'СМИ. Страдательный залог во всех временах.' },
    { id: 7, class: '9', topic: 'Ecology', grammar: 'Conditionals', 
      desc: 'Экология. Условные предложения 1, 2, 3 типа.' },
    { id: 8, class: '9', topic: 'Science', grammar: 'Reported Speech', 
      desc: 'Наука. Косвенная речь.' },
    { id: 9, class: '10', topic: 'Global Issues', grammar: 'Advanced Grammar', 
      desc: 'Глобальные проблемы. Продвинутая грамматика.' },
    { id: 10, class: '11', topic: 'Future Careers', grammar: 'Essay Writing', 
      desc: 'Будущие профессии. Подготовка к ЕГЭ, написание эссе.' }
];

let visibleLessons = 6;

function initLessons() {
    const grid = document.getElementById('lessonsGrid');
    if (!grid) return;
    
    renderLessons();
    
    // Фильтр по классу
    document.getElementById('classFilter').addEventListener('change', renderLessons);
    // Живой поиск
    document.getElementById('searchInput').addEventListener('input', renderLessons);
    // Кнопка "Показать ещё"
    const loadBtn = document.getElementById('loadMoreBtn');
    if (loadBtn) {
        loadBtn.addEventListener('click', function() {
            showNotification('Загрузка дополнительных уроков...');
            setTimeout(() => {
                visibleLessons += 4;
                renderLessons();
            }, 800);
        });
    }
}

function renderLessons() {
    const grid = document.getElementById('lessonsGrid');
    if (!grid) return;
    
    const classFilter = document.getElementById('classFilter').value;
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    
    const filtered = lessons.filter(lesson => {
        const classMatch = classFilter === 'all' || lesson.class === classFilter;
        const searchMatch = lesson.topic.toLowerCase().includes(searchQuery) ||
                           lesson.grammar.toLowerCase().includes(searchQuery);
        return classMatch && searchMatch;
    });
    
    const shown = filtered.slice(0, visibleLessons);
    
    grid.innerHTML = '';
    shown.forEach(lesson => {
        const card = document.createElement('div');
        card.className = 'lesson-card';
        card.innerHTML = `
            <span class="class-badge">${lesson.class} класс</span>
            <h3>${lesson.topic}</h3>
            <p><strong>Грамматика:</strong> ${lesson.grammar}</p>
            <button class="btn-primary" style="margin-top:10px;">Подробнее</button>
        `;
        card.querySelector('button').addEventListener('click', (e) => {
            e.stopPropagation();
            openLessonModal(lesson);
        });
        grid.appendChild(card);
    });
    
    document.getElementById('lessonCounter').textContent = 
        `Найдено: ${filtered.length} уроков`;
}

function openLessonModal(lesson) {
    document.getElementById('modalTitle').textContent = lesson.topic;
    document.getElementById('modalClass').textContent = `Класс: ${lesson.class}`;
    document.getElementById('modalTopic').textContent = `Грамматика: ${lesson.grammar}`;
    document.getElementById('modalDescription').textContent = lesson.desc;
    document.getElementById('lessonModal').style.display = 'block';
}

// Закрытие модалки
document.addEventListener('click', function(e) {
    const modal = document.getElementById('lessonModal');
    if (e.target.classList.contains('close') || e.target === modal) {
        modal.style.display = 'none';
    }
});

// ============================================
// ЛР №13 — Лексика + localStorage
// ============================================
const vocabulary = [
    { en: 'mother', ru: 'мама', trans: '[ˈmʌðə]', audio: 'audio/mother.mp3' },
    { en: 'father', ru: 'папа', trans: '[ˈfɑːðə]', audio: 'audio/father.mp3' },
    { en: 'sister', ru: 'сестра', trans: '[ˈsɪstə]', audio: 'audio/sister.mp3' },
    { en: 'brother', ru: 'брат', trans: '[ˈbrʌðə]', audio: 'audio/brother.mp3' },
    { en: 'house', ru: 'дом', trans: '[haʊs]', audio: 'audio/house.mp3' },
    { en: 'school', ru: 'школа', trans: '[skuːl]', audio: 'audio/school.mp3' }
];

function initVocabulary() {
    const list = document.getElementById('wordList');
    if (!list) return;
    
    const myDict = JSON.parse(localStorage.getItem('my_dictionary') || '[]');
    
    list.innerHTML = '';
    vocabulary.forEach(word => {
        const isFavorite = myDict.includes(word.en);
        const item = document.createElement('div');
        item.className = 'word-item';
        item.innerHTML = `
            <div>
                <audio controls style="height:30px;">
                    <source src="${word.audio}" type="audio/mpeg">
                </audio>
                <strong>${word.en}</strong> ${word.trans} — ${word.ru}
            </div>
            <span class="star ${isFavorite ? 'active' : ''}" 
                  data-word="${word.en}">⭐</span>
        `;
        list.appendChild(item);
    });
    
    // Обработчик звёздочек
    document.querySelectorAll('.star').forEach(star => {
        star.addEventListener('click', function() {
            const word = this.dataset.word;
            toggleWordInDict(word);
            this.classList.toggle('active');
            showNotification(`Слово "${word}" ${this.classList.contains('active') ? 
                'добавлено в' : 'удалено из'} словарь!`);
        });
    });
    
    renderMyDictionary();
    
    // Кнопка очистки
    const clearBtn = document.getElementById('clearDictBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            localStorage.removeItem('my_dictionary');
            initVocabulary();
            showNotification('Словарь очищен');
        });
    }
}

function toggleWordInDict(word) {
    let myDict = JSON.parse(localStorage.getItem('my_dictionary') || '[]');
    if (myDict.includes(word)) {
        myDict = myDict.filter(w => w !== word);
    } else {
        myDict.push(word);
    }
    localStorage.setItem('my_dictionary', JSON.stringify(myDict));
    renderMyDictionary();
}

function renderMyDictionary() {
    const container = document.getElementById('myDictionary');
    if (!container) return;
    const myDict = JSON.parse(localStorage.getItem('my_dictionary') || '[]');
    if (myDict.length === 0) {
        container.innerHTML = '<p>Пока пусто... Нажмите ⭐ у любого слова</p>';
    } else {
        container.innerHTML = '<strong>Мои слова:</strong> ' + myDict.join(', ');
    }
}

// ============================================
// ЛР №5 — Форма контактов
// ============================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        // НЕ отменяем отправку — пусть mailto работает
        showNotification('✅ Сейчас откроется ваш почтовый клиент');
    });
}
// ============================================
// ЛР №16 — Отзывы через jQuery + localStorage
// ============================================
function initReviews() {
    if (typeof $ === 'undefined') return; // jQuery не загружен
    
    $(document).ready(function() {
        let reviews = JSON.parse(localStorage.getItem('teacher_reviews') || '[]');
        
        function displayReviews() {
            $('#reviewsList').empty();
            if (reviews.length === 0) {
                $('#reviewsList').html('<p>Пока нет отзывов. Будьте первым!</p>');
                return;
            }
            reviews.forEach(review => {
                $('#reviewsList').append(`
                    <div class="review-item">
                        <strong>${escapeHtml(review.name)}</strong>
                        <p>${escapeHtml(review.text)}</p>
                        <small>${escapeHtml(review.date)}</small>
                    </div>
                `);
            });
        }
        
        $('#reviewForm').submit(function(e) {
            e.preventDefault();
            const newReview = {
                name: $('#reviewName').val(),
                text: $('#reviewText').val(),
                date: new Date().toLocaleDateString('ru-RU')
            };
            reviews.push(newReview);
            localStorage.setItem('teacher_reviews', JSON.stringify(reviews));
            displayReviews();
            this.reset();
            showNotification('Спасибо за отзыв!');
        });
        
        displayReviews();
    });
}

// ============================================
// Уведомления (ЛР №14)
// ============================================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
        
    setTimeout(() => notification.classList.add('show'), 10);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

// Экранирование HTML (защита от XSS)
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#39;');
}

// ============================================
// Расписание занятий (schedule.html) - ДВЕ ТАБЛИЦЫ
// ============================================
function initSchedule() {
    const scheduleBody1 = document.getElementById('scheduleBody1');
    const scheduleBody2 = document.getElementById('scheduleBody2');
    if (!scheduleBody1 || !scheduleBody2) return;
    
    // Временные слоты
    const timeSlots1 = [
        '08:15 - 08:55',
        '09:40 - 10:20',
        '10:30 - 11:10',
        '11:30 - 12:10',
        '12:25 - 13:05',
        '13:15 - 13:55',
        '14:05 - 14:45',
        '14:55 - 15:35',
        '16:00 - 16:45',
        '17:00 - 17:45',
        '18:00 - 18:45',
        '19:00 - 19:45'
    ];
    const timeSlots2 = [
        '09:00 - 09:45',
        '09:55 - 10:40',
        '11:00 - 11:45',
        '12:00 - 12:45',
        '12:55 - 13:40',
        '13:50 - 14:35',
        '14:45 - 15:30',
        '16:00 - 16:45',
        '17:00 - 17:45',
        '18:00 - 18:45',
        '19:00 - 19:45'
    ];
    
    // Данные о занятых слотах
    // Индексы дней: 0=Пн, 1=Вт, 2=Ср, 3=Чт, 4=Пт, 5=Сб, 6=Вс
    const schedule = {
         0: { // Понедельник
            0: { class: 'ВД', topic: 'Разговоры о важном' },
            1: { class: 'Герасимов', topic: 'Надомник' },
            2: { class: 'Герасимов', topic: 'Надомник' },
            4: { class: '8А', topic: '' },
            5: { class: '10', topic: '' },
            6: { class: '6В', topic: '' },
            7: { class: '7Б', topic: '' }
        },
        1: { // Вторник
            1: { class: '5Б', topic: '' },
            2: { class: '5А', topic: '' },
            3: { class: '6Б', topic: '' },
            4: { class: '3А', topic: '' },
            5: { class: '6В', topic: '' },
            6: { class: '10', topic: '' }
        },
        2: { // Среда
            0: { class: 'ВД', topic: 'Классный час' },
            1: { class: '8А', topic: '' },
            2: { class: '6А', topic: '' },
            3: { class: '6Б', topic: '' },
            4: { class: '7Б', topic: '' },
            5: { class: '10', topic: '' },
            6: { class: 'Ломакина', topic: 'Надомник' },
            7: { class: 'Ломакина', topic: 'Надомник' }
        },
        3: { // Четверг
            0: { class: 'ВД', topic: 'Кружок' },
            1: { class: 'ВД', topic: 'Россия мои горизонты' },
            2: { class: '5Б', topic: '' },
            3: { class: '5А', topic: '' },
            4: { class: '8А', topic: '' },
            5: { class: '6А', topic: '' },
            6: { class: '6В', topic: '' },
            7: { class: '7Б', topic: '' }
        },
        4: { // Пятница
            1: { class: '6А', topic: '' },
            3: { class: '3А', topic: '' },
            4: { class: '6В', topic: '' },
            6: { class: 'Бедлинский', topic: 'Надомник' },
            7: { class: 'Бедлинский', topic: 'Надомник' }
        },
        5: { // Суббота
            // Все слоты свободны или перерыв
        },
        6: { // Воскресенье - выходной
            // Все слоты свободны или перерыв
	}
    };
    
    // Перерывы
    const breaks = {
        0: [3],
        1: [0, 7],
        4: [0, 2, 5]
    };
    
    // Функция генерации таблицы
    function buildTable(tbody, days, time) {
        tbody.innerHTML = '';
        
        time.forEach((time1, slotIndex) => {
            const row = document.createElement('tr');
            
            // Колонка времени
            const timeCell = document.createElement('td');
            timeCell.className = 'time-col';
            timeCell.textContent = time1;
            row.appendChild(timeCell);
            
            // Колонки дней
            days.forEach(dayIndex => {
                const cell = document.createElement('td');
                const dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
                
                // Проверяем, есть ли занятие
                if (schedule[dayIndex] && schedule[dayIndex][slotIndex]) {
                    cell.className = 'slot-busy';
                    const lesson = schedule[dayIndex][slotIndex];
                    cell.innerHTML = `
                        <span class="lesson-class">${lesson.class}</span>
                        <span class="lesson-topic">${lesson.topic}</span>
                    `;
                }
                // Проверяем, есть ли перерыв
                else if (breaks[dayIndex] && breaks[dayIndex].includes(slotIndex)) {
                    cell.className = 'slot-break';
                    cell.textContent = 'Перерыв';
                }
                // Свободный слот
                else {
                    cell.className = 'slot-free';
                    cell.textContent = 'Свободно';
                    cell.dataset.day = dayNames[dayIndex];
                    cell.dataset.fullDay = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'][dayIndex];
                    cell.dataset.time1 = time1;
                    
                    // Обработчик клика
                    cell.addEventListener('click', function() {
                        openBookingModal(this.dataset.fullDay, this.dataset.time1);
                    });
                }
                
                row.appendChild(cell);
            });
            
            tbody.appendChild(row);
        });
    }
    
    // Генерируем первую таблицу: Понедельник (0) и Четверг (3)
    buildTable(scheduleBody1, [0, 3, 5, 6], timeSlots1);
    
    // Генерируем вторую таблицу: Вторник (1), Среда (2), Пятница (4)
    buildTable(scheduleBody2, [1, 2, 4], timeSlots2);
    
    // Модальное окно
    const modal = document.getElementById('bookingModal');
    const closeBtn = modal.querySelector('.close');
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Обработка формы записи
    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const bookingInfo = document.getElementById('bookingInfo').textContent;
        
        // Сохраняем в localStorage
        let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings.push({
            parent: formData.get('parentName'),
            student: formData.get('studentName'),
            class: formData.get('studentClass'),
            phone: formData.get('phone'),
            comment: formData.get('comment'),
            time: bookingInfo,
            date: new Date().toLocaleString('ru-RU')
        });
        localStorage.setItem('bookings', JSON.stringify(bookings));
        
        showNotification('✅ Заявка на запись отправлена! Я свяжусь с вами.');
        modal.style.display = 'none';
        this.reset();
    });
}

function openBookingModal(day, time) {
    const modal = document.getElementById('bookingModal');
    const bookingInfo = document.getElementById('bookingInfo');
    bookingInfo.innerHTML = `<strong>День:</strong> ${day}<br><strong>Время:</strong> ${time}`;
    modal.style.display = 'block';
}
// Добавляем вызов в DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    initSchedule();
});