document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');
    const continueButton = document.getElementById('continue-button');
    const checkmarkIconHTML = `<div class="absolute top-3 right-3 bg-primary text-white rounded-full h-7 w-7 flex items-center justify-center"><svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg></div>`;

    // Limpiar cualquier detalle de reserva anterior al comenzar de nuevo
    sessionStorage.removeItem('bookingDetails');

    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            // Quitar la selección de todas las tarjetas
            serviceCards.forEach(c => {
                c.classList.remove('border-primary', 'bg-blue-50', 'ring-4', 'ring-blue-200');
                c.classList.add('border-transparent', 'hover:border-primary', 'hover:-translate-y-2', 'hover:shadow-elevated');
                const existingCheckmark = c.querySelector('.absolute');
                if (existingCheckmark) {
                    existingCheckmark.remove();
                }
            });

            // Aplicar la selección a la tarjeta clickeada
            card.classList.add('border-primary', 'bg-blue-50', 'ring-4', 'ring-blue-200');
            card.classList.remove('border-transparent', 'hover:border-primary', 'hover:-translate-y-2', 'hover:shadow-elevated');
            card.insertAdjacentHTML('beforeend', checkmarkIconHTML);

            // Guardar la selección en sessionStorage
            const bookingDetails = {
                service: {
                    id: card.dataset.id,
                    name: card.dataset.name,
                    price: card.dataset.price,
                    duration: card.dataset.duration
                },
                date: null,
                time: null,
                customer: null
            };
            sessionStorage.setItem('bookingDetails', JSON.stringify(bookingDetails));

            // Habilitar el botón de continuar
            continueButton.classList.remove('opacity-50', 'pointer-events-none');
        });
    });
});
