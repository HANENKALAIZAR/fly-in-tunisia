/* ================================================
   FLY'IN TUNISIA - Booking JavaScript
   ================================================ */

// ============================================
// Flight Data
// ============================================
const flights = [
    {
        id: 1,
        name: 'SPECIAL DESERT',
        description: 'Découvrez les beaux paysages dans le désert Tunisien! Que vous ayez un ULM ou non, c\'est possible !',
        duration: '60 minutes',
        price: 400,
        image: 'SS.jpg',
        location: 'Aérodrome de Bekalta'
    },
    {
        id: 2,
        name: '30 MINUTES',
        description: 'Vivez une expérience unique avec notre tour aérien de 30 minutes au-dessus de Mahdia. Survolez ses plages dorées, ses monuments historiques et ses paysages exceptionnels.',
        duration: '30 minutes',
        price: 200,
        image: 'air.jpg',
        location: 'Aérodrome de Bekalta'
    },
    {
        id: 3,
        name: '60 MINUTES',
        description: 'Découvrez le désert tunisien comme jamais auparavant avec notre tour aérien de 60 minutes. Survolez les majestueuses dunes et les paysages désertiques impressionnants.',
        duration: '60 minutes',
        price: 350,
        image: 'photo1.jpg',
        location: 'Aérodrome de Bekalta'
    }
];

// ============================================
// Booking State
// ============================================
let bookingState = {
    selectedFlight: null,
    selectedDate: null,
    selectedTime: null,
    passengers: 1,
    customerInfo: {
        name: '',
        email: '',
        phone: ''
    }
};

// ============================================
// Calendar State
// ============================================
let calendarState = {
    currentMonth: new Date().getMonth(),
    currentYear: new Date().getFullYear()
};

// ============================================
// Open Booking Modal
// ============================================
function openBookingModal(flightId) {
    const flight = flights.find(f => f.id === flightId) || flights[0];
    bookingState.selectedFlight = flight;

    // Update modal content
    document.getElementById('flightTitle').textContent = flight.name;
    document.getElementById('flightDuration').textContent = flight.duration;
    document.getElementById('flightPrice').textContent = flight.price + ' DT';

    const flightImage = document.getElementById('flightImage');
    if (flightImage) {
        flightImage.src = flight.image;
        flightImage.alt = flight.name;
    }

    // Pre-fill user info if logged in
    if (Auth.currentUser) {
        document.getElementById('fullName').value = Auth.currentUser.name || '';
        document.getElementById('email').value = Auth.currentUser.email || '';
        document.getElementById('phone').value = Auth.currentUser.phone || '';
    }

    // Initialize calendar
    generateCalendar();

    // Show modal
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

// ============================================
// Close Booking Modal
// ============================================
function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.style.display = 'none';
    }

    // Reset state
    bookingState.selectedDate = null;
    bookingState.selectedTime = null;

    // Clear selections
    document.querySelectorAll('.calendar-day.selected').forEach(el => {
        el.classList.remove('selected');
    });
    document.querySelectorAll('.time-slot.selected').forEach(el => {
        el.classList.remove('selected');
    });
}

// ============================================
// Calendar Generation
// ============================================
function generateCalendar() {
    const grid = document.getElementById('calendarGrid');
    if (!grid) return;

    const { currentMonth, currentYear } = calendarState;
    const today = new Date();

    // Update month display
    const monthNames = [
        'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
        'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
    ];

    const monthDisplay = document.getElementById('currentMonth');
    if (monthDisplay) {
        monthDisplay.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    }

    // Clear grid
    grid.innerHTML = '';

    // Day headers
    const dayNames = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
    dayNames.forEach(day => {
        const header = document.createElement('div');
        header.className = 'day-header';
        header.textContent = day;
        grid.appendChild(header);
    });

    // First day of month
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();

    // Days in month
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement('div');
        empty.className = 'calendar-day empty';
        grid.appendChild(empty);
    }

    // Day cells
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const isToday = date.toDateString() === today.toDateString();

        const dayCell = document.createElement('div');
        dayCell.className = 'calendar-day';
        dayCell.textContent = day;

        if (isPast) {
            dayCell.classList.add('disabled');
        } else {
            dayCell.addEventListener('click', () => selectDate(day));
        }

        if (isToday) {
            dayCell.classList.add('today');
        }

        // Check if selected
        if (bookingState.selectedDate) {
            const selected = new Date(bookingState.selectedDate);
            if (selected.getDate() === day &&
                selected.getMonth() === currentMonth &&
                selected.getFullYear() === currentYear) {
                dayCell.classList.add('selected');
            }
        }

        grid.appendChild(dayCell);
    }
}

// ============================================
// Month Navigation
// ============================================
function prevMonth() {
    if (calendarState.currentMonth === 0) {
        calendarState.currentMonth = 11;
        calendarState.currentYear--;
    } else {
        calendarState.currentMonth--;
    }

    // Don't go before current month
    const now = new Date();
    if (calendarState.currentYear < now.getFullYear() ||
        (calendarState.currentYear === now.getFullYear() &&
            calendarState.currentMonth < now.getMonth())) {
        calendarState.currentMonth = now.getMonth();
        calendarState.currentYear = now.getFullYear();
    }

    generateCalendar();
}

function nextMonth() {
    if (calendarState.currentMonth === 11) {
        calendarState.currentMonth = 0;
        calendarState.currentYear++;
    } else {
        calendarState.currentMonth++;
    }

    // Limit to 6 months ahead
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 6);

    if (new Date(calendarState.currentYear, calendarState.currentMonth) > maxDate) {
        calendarState.currentMonth = maxDate.getMonth();
        calendarState.currentYear = maxDate.getFullYear();
    }

    generateCalendar();
}

// ============================================
// Date Selection
// ============================================
function selectDate(day) {
    const date = new Date(calendarState.currentYear, calendarState.currentMonth, day);
    bookingState.selectedDate = date.toISOString();

    // Update UI
    document.querySelectorAll('.calendar-day').forEach(el => {
        el.classList.remove('selected');
    });

    event.target.classList.add('selected');

    // Show success feedback
    Toast.info(`Date sélectionnée: ${DateHelpers.formatDate(date)}`);
}

// ============================================
// Time Slot Selection
// ============================================
function selectTimeSlot(element) {
    // Remove previous selection
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('selected');
    });

    // Add selection
    element.classList.add('selected');
    bookingState.selectedTime = element.textContent;
}

// ============================================
// Submit Booking
// ============================================
function submitBooking(event) {
    if (event) event.preventDefault();

    // Validate form
    const fullName = document.getElementById('fullName')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const phone = document.getElementById('phone')?.value.trim();
    const passengers = document.getElementById('passengers')?.value || 1;

    // Validation
    if (!fullName || !email || !phone) {
        Toast.error('Veuillez remplir tous les champs');
        return false;
    }

    if (!bookingState.selectedDate) {
        Toast.error('Veuillez sélectionner une date');
        return false;
    }

    if (!bookingState.selectedTime) {
        Toast.error('Veuillez sélectionner un horaire');
        return false;
    }

    // Check if user is blacklisted
    if (Auth.isBlacklisted && Auth.isBlacklisted()) {
        Toast.error('Votre compte est sur liste noire. Vous ne pouvez pas effectuer de réservation.');
        return false;
    }

    // Create reservation
    const reservation = {
        id: 'RES-' + Date.now(),
        flight: bookingState.selectedFlight,
        date: bookingState.selectedDate,
        time: bookingState.selectedTime,
        passengers: parseInt(passengers),
        customer: {
            name: fullName,
            email: email,
            phone: phone
        },
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        price: bookingState.selectedFlight.price * parseInt(passengers)
    };

    // Save reservation
    const reservations = Storage.get('reservations') || [];
    reservations.push(reservation);
    Storage.set('reservations', reservations);

    // Show success
    Toast.success('Réservation confirmée ! Vous recevrez un email de confirmation.');

    // Close modal
    closeBookingModal();

    // Redirect to dashboard if logged in
    if (Auth.isLoggedIn()) {
        setTimeout(() => {
            window.location.href = 'LAST.html';
        }, 1500);
    }

    return false;
}

// ============================================
// Load User Reservations
// ============================================
function loadUserReservations() {
    const tableBody = document.getElementById('reservationTable');
    if (!tableBody || !Auth.currentUser) return;

    const allReservations = Storage.get('reservations') || [];
    const userReservations = allReservations.filter(
        r => r.customer.email === Auth.currentUser.email
    );

    tableBody.innerHTML = '';

    if (userReservations.length === 0) {
        tableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 20px;">
          <p>Aucune réservation trouvée.</p>
          <a href="try dashbord.html" class="btn btn-primary mt-4">Réserver un vol</a>
        </td>
      </tr>
    `;
    } else {
        userReservations.forEach((reservation, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
        <td>${reservation.flight.name}</td>
        <td>${DateHelpers.formatDate(reservation.date)}</td>
        <td>${reservation.time}</td>
        <td>${reservation.price} DT</td>
        <td class="reservation-actions">
          <button class="btn btn-primary btn-sm" onclick="showQRCode(${index})">
            <i class="fas fa-qrcode"></i> QR
          </button>
          <button class="btn btn-danger btn-sm" onclick="confirmCancelReservation(${index})">
            <i class="fas fa-times"></i> Annuler
          </button>
        </td>
      `;
            tableBody.appendChild(row);
        });
    }

    // Update count badge
    const countBadge = document.getElementById('reservationCount');
    if (countBadge) {
        countBadge.textContent = `${userReservations.length} réservation${userReservations.length !== 1 ? 's' : ''}`;
    }
}

// ============================================
// Cancel Reservation
// ============================================
function confirmCancelReservation(index) {
    const allReservations = Storage.get('reservations') || [];
    const userReservations = allReservations.filter(
        r => r.customer.email === Auth.currentUser.email
    );

    const reservation = userReservations[index];
    if (!reservation) return;

    // Check if cancellation is late (less than 2 hours before)
    const reservationDateTime = new Date(reservation.date);
    const [hours, minutes] = reservation.time.split(':');
    reservationDateTime.setHours(parseInt(hours), parseInt(minutes));

    const hoursUntilFlight = (reservationDateTime - new Date()) / (1000 * 60 * 60);
    const isLate = hoursUntilFlight < 2;

    // Show confirmation modal
    Modal.open('confirmModal');

    const content = document.querySelector('#confirmModal .modal-content');
    if (content) {
        if (isLate) {
            content.innerHTML = `
        <p style="color: var(--danger);">
          <i class="fas fa-exclamation-triangle"></i> <strong>Attention: Annulation tardive!</strong>
        </p>
        <p>Votre vol est prévu dans moins de 2 heures. Les annulations tardives entraînent l'ajout à notre liste noire.</p>
        <p style="margin-top: 10px; font-size: 0.9rem; color: var(--text-muted);">
          <i class="fas fa-info-circle"></i> Les clients en liste noire ne pourront plus effectuer de réservations.
        </p>
      `;
        } else {
            content.innerHTML = `
        <p>Êtes-vous sûr de vouloir annuler cette réservation ?</p>
        <p style="margin-top: 10px; font-size: 0.9rem; color: var(--text-muted);">
          <i class="fas fa-info-circle"></i> Annulation gratuite jusqu'à 2h avant le vol.
        </p>
      `;
        }
    }

    // Set up confirm button
    const confirmBtn = document.getElementById('confirmCancelBtn');
    if (confirmBtn) {
        confirmBtn.onclick = () => {
            cancelReservation(index, isLate);
            Modal.close('confirmModal');
        };
    }
}

function cancelReservation(index, isLate) {
    const allReservations = Storage.get('reservations') || [];
    const userEmail = Auth.currentUser.email;

    // Find and remove the reservation
    let removedCount = 0;
    const updatedReservations = allReservations.filter(r => {
        if (r.customer.email === userEmail && removedCount === index) {
            removedCount++;
            return false;
        }
        if (r.customer.email === userEmail) {
            removedCount++;
        }
        return true;
    });

    Storage.set('reservations', updatedReservations);

    // Handle late cancellation - add to blacklist
    if (isLate) {
        addToBlacklist(Auth.currentUser);
        Toast.error('Réservation annulée tardivement. Vous avez été ajouté à la liste noire.');
        showWarningBanner();
    } else {
        Toast.success('Réservation annulée avec succès.');
    }

    // Reload reservations
    loadUserReservations();
}

// ============================================
// Blacklist Management
// ============================================
function addToBlacklist(user) {
    const blacklist = Storage.get('blacklist') || [];

    if (!blacklist.some(item => item.email === user.email)) {
        blacklist.push({
            name: user.name,
            email: user.email,
            phone: user.phone,
            date: new Date().toISOString()
        });
        Storage.set('blacklist', blacklist);
    }
}

function showWarningBanner() {
    const container = document.getElementById('warningBanner');
    if (container && !container.innerHTML) {
        container.innerHTML = `
      <div class="warning-banner">
        <i class="fas fa-exclamation-triangle"></i>
        Votre compte est sur liste noire. Veuillez contacter notre service client.
      </div>
    `;
    }
}

function checkBlacklistStatus() {
    if (Auth.isBlacklisted && Auth.isBlacklisted()) {
        showWarningBanner();
    }
}

// ============================================
// QR Code Display
// ============================================
function showQRCode(index) {
    const allReservations = Storage.get('reservations') || [];
    const userReservations = allReservations.filter(
        r => r.customer.email === Auth.currentUser.email
    );

    const reservation = userReservations[index];
    if (!reservation) return;

    // Clear previous QR code
    const qrContainer = document.getElementById('qrcode');
    if (qrContainer) {
        qrContainer.innerHTML = '';

        // Generate QR code
        const qrData = `
ID: ${reservation.id}
Client: ${reservation.customer.name}
Vol: ${reservation.flight.name}
Date: ${DateHelpers.formatDate(reservation.date)}
Heure: ${reservation.time}
Prix: ${reservation.price} DT
    `.trim();

        if (typeof QRCode !== 'undefined') {
            new QRCode(qrContainer, {
                text: qrData,
                width: 200,
                height: 200,
                colorDark: '#003366',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.H
            });
        }
    }

    // Update reservation details
    const details = document.getElementById('qrReservationDetails');
    if (details) {
        details.innerHTML = `
      <p><strong>${reservation.flight.name}</strong></p>
      <p>${DateHelpers.formatDate(reservation.date)} à ${reservation.time}</p>
      <p>Réservation #${reservation.id}</p>
    `;
    }

    // Show modal
    Modal.open('qrModal');
}

// ============================================
// Initialize on page load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Load reservations if on dashboard page
    if (document.getElementById('reservationTable')) {
        loadUserReservations();
        checkBlacklistStatus();
    }

    // Attach book button handlers
    document.querySelectorAll('.book-btn').forEach((btn, index) => {
        btn.addEventListener('click', () => openBookingModal(index + 1));
    });

    // Booking form submit handler
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', submitBooking);
    }
});
