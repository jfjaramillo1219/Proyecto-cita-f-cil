document.addEventListener('DOMContentLoaded', () => {
    const sampleAppointments = [
        { id: 1, serviceId: 1, serviceName: 'Corte de Cabello', date: '2025-10-22T10:00:00', status: 'upcoming' },
        { id: 4, serviceId: 3, serviceName: 'Combo Completo', date: '2025-09-15T14:00:00', status: 'past' },
        { id: 5, serviceId: 2, serviceName: 'Diseño de Barba', date: '2025-09-10T16:00:00', status: 'cancelled' },
    ];

    // Inicializar con datos de ejemplo si no existen
    if (!localStorage.getItem('appointments')) {
        localStorage.setItem('appointments', JSON.stringify(sampleAppointments));
    }
    
    const allAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    const container = document.getElementById('appointments-container');
    const emptyState = document.getElementById('empty-state');

    if (allAppointments.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }

    const sortedAppointments = allAppointments.sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedAppointments.forEach(app => {
        const date = new Date(app.date);
        const formattedDate = date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'short' });
        const formattedTime = date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: true });

        const statusStyles = {
            upcoming: { borderColor: 'border-success', bgColor: 'bg-neutral-white', opacity: 'opacity-100' },
            past: { borderColor: 'border-neutral-soft', bgColor: 'bg-neutral-bg', opacity: 'opacity-60' },
            cancelled: { borderColor: 'border-alert-red', bgColor: 'bg-red-50', opacity: 'opacity-80' }
        };
        const style = statusStyles[app.status] || statusStyles.past;

        const buttonsHTML = app.status === 'upcoming' ? `
            <div class="flex gap-2 self-end sm:self-center">
                <button class="text-base font-semibold rounded-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 bg-neutral-white text-neutral-medium border-2 border-neutral-light hover:border-primary hover:text-primary focus:ring-blue-100 py-2 px-4 text-sm">Reagendar</button>
                <button class="text-base font-semibold rounded-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 py-2 px-4 text-sm bg-alert-red hover:bg-red-700 text-white">Cancelar</button>
            </div>` : '';

        const cancelledText = app.status === 'cancelled' ? `<p class="text-alert-red font-semibold text-sm">Cancelada</p>` : '';

        const cardHTML = \`
            <div class="w-full max-w-2xl mx-auto p-6 rounded-lg shadow-card border-l-4 \${style.borderColor} \${style.bgColor} \${style.opacity} flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <p class="font-bold text-lg text-neutral-dark flex items-center gap-2">
                        🗓️ \${formattedDate} - \${formattedTime}
                    </p>
                    <p class="text-neutral-soft text-base">\${app.serviceName || 'Servicio Desconocido'}</p>
                    \${cancelledText}
                </div>
                \${buttonsHTML}
            </div>\`;
        
        container.innerHTML += cardHTML;
    });
});
