document.addEventListener('DOMContentLoaded', () => {
    const bookingDetails = JSON.parse(sessionStorage.getItem('bookingDetails'));
    const confirmationContent = document.getElementById('confirmation-content');
    const errorContent = document.getElementById('error-content');

    if (!bookingDetails || !bookingDetails.customer) {
        errorContent.classList.remove('hidden');
        return;
    }

    const { service, date, time, customer } = bookingDetails;
    
    const formattedDate = new Date(date).toLocaleDateString('es-ES', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    const formattedPrice = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(service.price);

    document.getElementById('greeting-message').textContent = `Hola ${customer.name.split(' ')[0]}, tu cita ha sido agendada con éxito.`;
    document.getElementById('service-name').textContent = service.name;
    document.getElementById('appointment-date').textContent = formattedDate;
    document.getElementById('appointment-time').textContent = time;
    document.getElementById('service-price').textContent = formattedPrice;
    document.getElementById('customer-email').textContent = customer.email;
    
    confirmationContent.classList.remove('invisible');

    document.getElementById('home-button').addEventListener('click', () => {
        sessionStorage.removeItem('bookingDetails');
    });
});
