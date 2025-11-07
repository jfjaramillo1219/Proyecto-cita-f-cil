document.addEventListener('DOMContentLoaded', () => {
    const bookingDetails = JSON.parse(sessionStorage.getItem('bookingDetails'));
    if (!bookingDetails || !bookingDetails.service || !bookingDetails.date || !bookingDetails.time) {
        window.location.href = 'servicios.html';
        return;
    }

    const customerForm = document.getElementById('customer-form');
    customerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(customerForm);
        bookingDetails.customer = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            notes: formData.get('notes'),
        };
        
        // --- Simular guardado de la cita ---
        const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
        const newAppointment = {
            id: Date.now(), // ID Único
            serviceId: bookingDetails.service.id,
            serviceName: bookingDetails.service.name,
            date: `${bookingDetails.date}T${bookingDetails.time}:00`,
            status: 'upcoming'
        };
        allAppointments.push(newAppointment);
        localStorage.setItem('appointments', JSON.stringify(allAppointments));
        
        // Guardar detalles finales para la página de confirmación
        sessionStorage.setItem('bookingDetails', JSON.stringify(bookingDetails));

        window.location.href = 'confirmacion.html';
    });
});
