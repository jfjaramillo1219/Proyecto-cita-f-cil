document.addEventListener('DOMContentLoaded', () => {
    const bookingDetails = JSON.parse(sessionStorage.getItem('bookingDetails'));
    if (!bookingDetails || !bookingDetails.service) {
        window.location.href = 'servicios.html';
        return;
    }

    document.getElementById('service-name').textContent = bookingDetails.service.name;

    const calendarGrid = document.getElementById('calendar-grid');
    const timeSlotsContainer = document.getElementById('time-slots');
    const continueButton = document.getElementById('continue-button');
    
    let selectedDate = null;
    let selectedTime = null;

    function checkContinueButton() {
        if (selectedDate && selectedTime) {
            continueButton.classList.remove('opacity-50', 'pointer-events-none');
        } else {
            continueButton.classList.add('opacity-50', 'pointer-events-none');
        }
    }

    // --- Lógica del Calendario ---
    const daysInMonth = 31; // Simplificado para octubre de 2025
    const firstDayOffset = 2; // Miércoles
    let calendarHTML = `<div class="font-semibold text-neutral-soft text-sm">L</div><div class="font-semibold text-neutral-soft text-sm">M</div><div class="font-semibold text-neutral-soft text-sm">M</div><div class="font-semibold text-neutral-soft text-sm">J</div><div class="font-semibold text-neutral-soft text-sm">V</div><div class="font-semibold text-neutral-soft text-sm">S</div><div class="font-semibold text-neutral-soft text-sm">D</div>`;
    for (let i = 0; i < firstDayOffset; i++) { calendarHTML += `<div></div>`; }

    for (let day = 1; day <= daysInMonth; day++) {
        const isPast = day < 22; // Simulando que hoy es 22
        const disabledAttr = isPast ? 'disabled' : '';
        const classes = isPast ? 'text-neutral-light cursor-not-allowed' : 'hover:bg-neutral-light text-neutral-dark';
        calendarHTML += `<button class="day-btn w-10 h-10 rounded-md transition-colors ${classes}" data-day="${day}" ${disabledAttr}>${day}</button>`;
    }
    calendarGrid.innerHTML = calendarHTML;
    
    document.querySelectorAll('.day-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            selectedDate = e.target.dataset.day;
            
            document.querySelectorAll('.day-btn').forEach(btn => btn.classList.remove('bg-primary', 'text-white'));
            e.target.classList.add('bg-primary', 'text-white');

            renderTimeSlots();
            checkContinueButton();
        });
    });

    // --- Lógica de Horarios ---
    function renderTimeSlots() {
        const availableTimes = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'];
        let timeSlotsHTML = '';
        availableTimes.forEach(time => {
            const isOccupied = Math.random() > 0.7; // Simular horarios ocupados aleatoriamente
            const disabledAttr = isOccupied ? 'disabled' : '';
            const classes = isOccupied ? 'bg-neutral-light text-neutral-soft line-through cursor-not-allowed border-neutral-light' : 'border-neutral-light hover:bg-green-50 hover:border-success text-neutral-dark';
            timeSlotsHTML += `<button class="time-btn py-3 px-4 rounded-md font-semibold text-center transition-colors border-2 ${classes}" data-time="${time}" ${disabledAttr}>${time}</button>`;
        });
        timeSlotsContainer.innerHTML = timeSlotsHTML;

        document.querySelectorAll('.time-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                selectedTime = e.target.dataset.time;
                document.querySelectorAll('.time-btn').forEach(btn => btn.classList.remove('bg-success', 'text-white', 'border-success-dark'));
                e.target.classList.add('bg-success', 'text-white', 'border-success-dark');
                checkContinueButton();
            });
        });
    }

    continueButton.addEventListener('click', (e) => {
        if (!selectedDate || !selectedTime) {
            e.preventDefault();
            return;
        }
        bookingDetails.date = `2025-10-${selectedDate}`;
        bookingDetails.time = selectedTime;
        sessionStorage.setItem('bookingDetails', JSON.stringify(bookingDetails));
    });
});
