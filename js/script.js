document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. ФИЛЬТР КАТАЛОГА ---
    const filterForm = document.getElementById('catalog-filters');
    if (filterForm) {
        filterForm.addEventListener('input', function() {
            const maxPrice = document.getElementById('price-range').value;
            document.getElementById('price-label').innerText = maxPrice + ' ₽';
            
            const guests = document.getElementById('guests-select').value;
            const hasBanya = document.getElementById('filter-banya').checked;
            
            const cards = document.querySelectorAll('.catalog-card');
            let visibleCount = 0;

            cards.forEach(card => {
                const cardPrice = parseInt(card.dataset.price);
                const cardGuests = parseInt(card.dataset.guests);
                const cardBanya = card.dataset.banya === 'true';

                let show = true;
                if (cardPrice > maxPrice) show = false;
                if (guests !== 'all' && cardGuests < parseInt(guests)) show = false;
                if (hasBanya && !cardBanya) show = false;

                if (show) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            const errorMsg = document.getElementById('error-message');
            if (visibleCount === 0) {
                errorMsg.style.display = 'block';
                errorMsg.innerText = 'По вашим параметрам ничего не найдено. Попробуйте изменить фильтры.';
            } else {
                errorMsg.style.display = 'none';
            }
        });
    }

    // --- 2. ДИНАМИЧЕСКАЯ ПОДГРУЗКА ДАННЫХ ОБЪЕКТА ---
    const urlParams = new URLSearchParams(window.location.search);
    const houseId = urlParams.get('house');
    
    if (houseId) {
        const houses = {
            'les': { title: 'Дом «Лесной»', info: 'До 4 гостей • 150 км от Уфы', desc: 'Тишина соснового леса, своя баня и утренний кофе у воды. Идеален для отдыха вдвоем или с ребенком.', img: 'images/house-les.jpg', price: 6500 },
            'berloga': { title: 'Дом «Берлога»', info: 'До 6 гостей • 150 км от Уфы', desc: 'Идеальный выбор для дружной компании. Огромная терраса с обеденным столом, а вечером вас ждет горячий чан на дровах.', img: 'images/house-berloga.jpg', price: 8000 },
            'hizhina': { title: 'Дом «Хижина»', info: 'До 2 гостей • 150 км от Уфы', desc: 'Компактный и стильный домик с панорамным окном прямо над кроватью. Идеальное место, чтобы проснуться и сразу увидеть верхушки сосен.', img: 'images/house-hizhina.jpg', price: 5000 },
            'usadba': { title: 'Дом «Усадьба»', info: 'До 10 гостей • 150 км от Уфы', desc: 'Двухэтажный коттедж с просторной кухней-гостиной и камином. Большой закрытый двор с беседкой и собственной баней.', img: 'images/house-usadba.jpg', price: 9500 }
        };

        const data = houses[houseId];
        if (data) {
            document.title = data.title + ' — Башкирский очаг';
            document.getElementById('house-title').innerText = data.title;
            document.getElementById('house-info').innerText = data.info;
            document.getElementById('house-desc').innerText = data.desc;
            document.getElementById('house-img-main').src = data.img;
            
            const basePrice = data.price;
            const calcForm = document.getElementById('booking-calc');
            if (calcForm) {
                const nightsInput = document.getElementById('calc-nights');
                const guestsInput = document.getElementById('calc-guests');
                const banyaCheck = document.getElementById('calc-banya');
                const totalSpan = document.getElementById('calc-total');
                const errorDiv = document.getElementById('calc-error');

                function calculateTotal() {
                    const nights = parseInt(nightsInput.value);
                    const guests = parseInt(guestsInput.value);
                    errorDiv.style.display = 'none';
                    if (isNaN(nights) || nights < 1) {
                        errorDiv.innerText = 'Укажите количество ночей (минимум 1)';
                        errorDiv.style.display = 'block';
                        totalSpan.innerText = '0 ₽';
                        return;
                    }
                    let total = nights * basePrice;
                    if (guests > 4) total += (guests - 4) * 500 * nights; 
                    if (banyaCheck.checked) total += 2000 * nights; 
                    totalSpan.innerText = total.toLocaleString('ru-RU') + ' ₽';
                }
                nightsInput.addEventListener('input', calculateTotal);
                guestsInput.addEventListener('input', calculateTotal);
                banyaCheck.addEventListener('change', calculateTotal);
                calculateTotal();
            }
        }
    }

    // --- 3. ВАЛИДАЦИЯ ФОРМЫ ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            let isValid = true;
            
            const name = document.getElementById('form-name');
            const phone = document.getElementById('form-phone');
            const date = document.getElementById('form-date');

            document.querySelectorAll('.form-group').forEach(el => el.classList.remove('error'));

            if (name.value.trim() === '') { name.parentElement.classList.add('error'); isValid = false; }
            const phoneRegex = /^[0-9+]{10,15}$/;
            if (!phoneRegex.test(phone.value.trim())) { phone.parentElement.classList.add('error'); isValid = false; }
            if (date.value === '') { date.parentElement.classList.add('error'); isValid = false; }

            if (isValid) {
                alert('Спасибо! Ваша заявка успешно отправлена (Учебная имитация).');
                contactForm.reset();
            }
        });
    }
});