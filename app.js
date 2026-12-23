/* =================================================================
   DATA LAYER & DEFAULT SEED DATA (100% FRONTEND LOCALSTORAGE)
================================================================== */
const KEYS = {
    doctors: 'carehealth_v2_doctors',
    packages: 'carehealth_v2_packages',
    appointments: 'carehealth_v2_appointments',
    ambulances: 'carehealth_v2_ambulances',
    users: 'carehealth_v2_users',
    session: 'carehealth_v2_session'
};

const SEED_DOCTORS = [
    { id: 'doc1', name: 'Dr. Ujjawal', dept: 'General Medicine', qual: 'MBBS, MD', exp: 10, timing: '09:00 AM – 02:00 PM', days: 'Mon - Sat', room: 'Room 101 (Ground Floor)', fee: 500, status: 'Available Today', rating: '4.9' },
    { id: 'doc2', name: 'Dr. Tanishq', dept: 'Cardiology', qual: 'MD, DM', exp: 8, timing: '11:00 AM – 04:00 PM', days: 'Mon, Wed, Fri', room: 'Room 204 (2nd Floor)', fee: 800, status: 'Available Today', rating: '4.9' },
    { id: 'doc3', name: 'Dr. Utkarsh', dept: 'Pediatrics', qual: 'MBBS, DCH', exp: 12, timing: '10:00 AM – 01:00 PM', days: 'Mon - Sat', room: 'Room 105 (Ground Floor)', fee: 600, status: 'Available Today', rating: '4.8' },
    { id: 'doc4', name: 'Dr. Priya Sharma', dept: 'Orthopedics', qual: 'MS Ortho', exp: 9, timing: '04:00 PM – 08:00 PM', days: 'Tue, Thu, Sat', room: 'Room 108 (1st Floor)', fee: 700, status: 'Evening OPD Only', rating: '4.9' }
];

const SEED_PACKAGES = [
    {
        id: 'pkg1', name: 'Basic Wellness Pack', price: 999, popular: false,
        features: ['Complete Blood Count (CBC)', 'Fasting Blood Sugar', 'Lipid Profile (Cholesterol)', 'Urine Routine Examination', 'General Physician Consultation']
    },
    {
        id: 'pkg2', name: 'Full Body Comprehensive', price: 2499, popular: true,
        features: ['All 65+ Blood & Urine Parameters', 'Liver & Kidney Function Test', 'Thyroid Profile (T3, T4, TSH)', 'Vitamin D & B12 Levels', 'ECG & Free Dietitian Consult']
    },
    {
        id: 'pkg3', name: 'Senior Citizen Care', price: 1899, popular: false,
        features: ['HbA1c (3-Month Diabetes Check)', 'Bone Calcium & Uric Acid', 'Chest X-Ray & ECG', 'Kidney & Heart Risk Markers', 'Priority Zero-Wait Checkup']
    }
];

const SEED_APPOINTMENTS = [
    { id: 'CH-1041', patientName: 'Aarav Verma', age: 29, gender: 'Male', contact: '9876543210', email: 'patient@carehealth.com', itemLabel: 'Dr. Tanishq — Cardiology', dept: 'Cardiology', fee: 800, mode: 'In-Clinic', date: new Date().toISOString().split('T')[0], time: '11:30', symptoms: 'Routine heart checkup', status: 'Confirmed', paymentStatus: 'Paid', paymentMethod: 'UPI' },
    { id: 'CH-1042', patientName: 'Neha Gupta', age: 34, gender: 'Female', contact: '9811223344', email: 'guest', itemLabel: 'Full Body Comprehensive', dept: 'Diagnostics', fee: 2499, mode: 'In-Clinic', date: new Date().toISOString().split('T')[0], time: '09:30', symptoms: 'Annual preventive checkup', status: 'Completed', paymentStatus: 'Paid', paymentMethod: 'Card' },
    { id: 'CH-1043', patientName: 'Rohit Kumar', age: 42, gender: 'Male', contact: '9910022334', email: 'guest', itemLabel: 'Dr. Ujjawal — General Medicine', dept: 'General Medicine', fee: 500, mode: 'Video', date: new Date().toISOString().split('T')[0], time: '12:00', symptoms: 'Seasonal viral fever', status: 'Pending', paymentStatus: 'Pending', paymentMethod: '-' }
];

const SEED_AMBULANCES = [
    { id: 'AMB-201', patientName: 'Suresh Tiwari', phone: '9871204567', email: 'patient@carehealth.com', pickup: 'Near KIET Main Gate, NH-58, Muradnagar', type: 'ALS', status: 'Requested', vehicle: 'Unassigned', driver: 'Pending', createdAt: '10 mins ago' },
    { id: 'AMB-200', patientName: 'Meera Devi', phone: '9818765432', email: 'guest', pickup: 'Raj Nagar Extension, Ghaziabad', type: 'BLS', status: 'En Route', vehicle: 'UP-14-ET-4088', driver: 'Rakesh Yadav (+91 98101 11223)', createdAt: '28 mins ago' }
];

const SEED_USERS = [
    { name: 'Aarav Verma', email: 'patient@carehealth.com', password: 'patient123', role: 'patient' },
    { name: 'Hospital Director', email: 'admin@carehealth.com', password: 'admin123', role: 'owner' }
];

function loadStore(key, fallback) {
    const raw = localStorage.getItem(key);
    if (!raw) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return JSON.parse(JSON.stringify(fallback));
    }
    return JSON.parse(raw);
}
function saveStore(key, data) { localStorage.setItem(key, JSON.stringify(data)); }

let doctors = loadStore(KEYS.doctors, SEED_DOCTORS);
let packagesList = loadStore(KEYS.packages, SEED_PACKAGES);
let appointments = loadStore(KEYS.appointments, SEED_APPOINTMENTS);
let ambulances = loadStore(KEYS.ambulances, SEED_AMBULANCES);
let users = loadStore(KEYS.users, SEED_USERS);
let session = JSON.parse(localStorage.getItem(KEYS.session) || 'null');

let activeDeptFilter = 'All';
let authRole = 'patient';
let isRegisterMode = false;
let currentOwnerTab = 'overview';

/* =================================================================
   UTILITIES
================================================================== */
function showToast(msg, isError = false) {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = 'toast' + (isError ? ' error' : '');
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3400);
}
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
function getInitials(name) {
    return name.replace(/^Dr\.\s*/i, '').split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
}
function formatINR(num) { return '₹' + Number(num || 0).toLocaleString('en-IN'); }

function statusBadge(status) {
    const map = {
        'Available Today': 'badge-green', 'Confirmed': 'badge-blue', 'Completed': 'badge-green', 'Paid': 'badge-green',
        'Evening OPD Only': 'badge-amber', 'Pending': 'badge-amber', 'Dispatched': 'badge-amber', 'En Route': 'badge-blue',
        'On Leave': 'badge-red', 'Cancelled': 'badge-red', 'Requested': 'badge-red'
    };
    return `<span class="badge ${map[status] || 'badge-gray'}">${status}</span>`;
}

/* =================================================================
   PATIENT PORTAL RENDERERS
================================================================== */
function updateNavUI() {
    const desktop = document.getElementById('desktopNavActions');
    const mobile = document.getElementById('mobileNavActions');
    let html = '';

    if (!session) {
        html = `
            <button class="btn btn-outline btn-sm" onclick="openAuthModal('patient')">Login / Sign Up</button>
            <button class="btn btn-primary btn-sm" onclick="openAuthModal('owner')">Hospital Admin</button>
        `;
    } else if (session.role === 'owner') {
        html = `
            <button class="btn btn-primary btn-sm" onclick="enterOwnerDashboard()">Open Admin Dashboard</button>
            <button class="btn btn-outline btn-sm" onclick="logout()">Sign Out</button>
        `;
    } else {
        html = `
            <button class="btn btn-outline btn-sm" onclick="openMyBookingsModal()">My Bookings</button>
            <span class="badge badge-blue" style="padding:0.45rem 0.8rem;">${session.name}</span>
            <button class="btn btn-ghost btn-sm" onclick="logout()">Logout</button>
        `;
    }
    desktop.innerHTML = html;
    mobile.innerHTML = html;
}

function renderDeptPills() {
    const depts = ['All', ...new Set(doctors.map(d => d.dept))];
    document.getElementById('deptFilterPills').innerHTML = depts.map(d =>
        `<button class="pill-btn ${activeDeptFilter === d ? 'active' : ''}" onclick="setDeptFilter('${d}')">${d}</button>`
    ).join('');
}

function setDeptFilter(dept) {
    activeDeptFilter = dept;
    renderDeptPills();
    renderDoctors();
}

function renderDoctors() {
    const q = (document.getElementById('doctorSearch').value || '').toLowerCase();
    const filtered = doctors.filter(d => {
        const matchDept = activeDeptFilter === 'All' || d.dept === activeDeptFilter;
        const matchQ = d.name.toLowerCase().includes(q) || d.dept.toLowerCase().includes(q) || d.qual.toLowerCase().includes(q);
        return matchDept && matchQ;
    });

    document.getElementById('heroActiveDocs').textContent = doctors.filter(d => d.status !== 'On Leave').length;

    const grid = document.getElementById('doctorsGrid');
    if (!filtered.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:2rem;color:var(--muted);">No doctors match your search filter.</div>`;
    } else {
        grid.innerHTML = filtered.map(d => `
            <div class="doctor-card">
                <div style="margin-bottom:0.85rem;">${statusBadge(d.status)}</div>
                <div class="doc-top">
                    <div class="doc-avatar">${getInitials(d.name)}</div>
                    <div class="doc-meta">
                        <h3>${d.name} <span title="Verified" style="color:var(--primary);font-size:0.85rem;">✓</span></h3>
                        <div class="doc-specialty">${d.dept} (${d.qual})</div>
                        <div class="doc-rating">★ ${d.rating || '4.9'} • ${d.exp} Yrs Exp.</div>
                    </div>
                </div>
                <div class="doc-details">
                    <div><span>OPD Timing</span><strong>${d.timing}</strong></div>
                    <div><span>Days</span><strong>${d.days}</strong></div>
                    <div><span>Room</span><strong>${d.room.split('(')[0]}</strong></div>
                </div>
                <div class="doc-card-footer">
                    <div class="doc-fee">${formatINR(d.fee)}<small>Consultation</small></div>
                    <button class="btn btn-primary btn-sm" ${d.status === 'On Leave' ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : `onclick="selectForBooking('doc:${d.id}')"`}>
                        ${d.status === 'On Leave' ? 'Unavailable' : 'Book Slot'}
                    </button>
                </div>
            </div>
        `).join('');
    }

    document.getElementById('opdTableBody').innerHTML = doctors.map(d => `
        <tr>
            <td><strong>${d.name}</strong></td>
            <td>${d.dept}</td>
            <td>${d.days}</td>
            <td>${d.timing}</td>
            <td>${d.room}</td>
            <td>${statusBadge(d.status)}</td>
        </tr>
    `).join('');
}

function renderPackages() {
    document.getElementById('packagesGrid').innerHTML = packagesList.map(p => `
        <div class="package-card ${p.popular ? 'featured' : ''}">
            ${p.popular ? '<span class="popular-ribbon">Most Popular</span>' : ''}
            <h3 style="font-size:1.25rem;">${p.name}</h3>
            <div class="package-price">${formatINR(p.price)}</div>
            <ul class="package-features">
                ${p.features.map(f => `<li><span class="check-mark">✔</span><span>${f}</span></li>`).join('')}
            </ul>
            <button class="btn ${p.popular ? 'btn-primary' : 'btn-outline'} btn-full" onclick="selectForBooking('pkg:${p.id}')">Book Package</button>
        </div>
    `).join('');
}

function renderBookingDropdown() {
    const sel = document.getElementById('aptSelection');
    sel.innerHTML = `
        <option value="">-- Choose a Doctor or Health Package --</option>
        <optgroup label="Specialists">
            ${doctors.filter(d => d.status !== 'On Leave').map(d => `<option value="doc:${d.id}">${d.name} — ${d.dept} (${formatINR(d.fee)})</option>`).join('')}
        </optgroup>
        <optgroup label="Health Packages">
            ${packagesList.map(p => `<option value="pkg:${p.id}">${p.name} (${formatINR(p.price)})</option>`).join('')}
        </optgroup>
    `;
}

function selectForBooking(value) {
    document.getElementById('aptSelection').value = value;
    document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' });
    showToast('Selection added to booking form');
}

function selectMode(cardEl, mode) {
    document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
    cardEl.classList.add('selected');
    cardEl.querySelector('input').checked = true;
}

function pickSlot(btn, val) {
    document.querySelectorAll('.slot-chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('aptTime').value = val;
}

function selectAmbType(type, el) {
    document.getElementById('ambTypeInput').value = type;
    document.querySelectorAll('.amb-type-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
}

/* =================================================================
   PATIENT SUBMISSIONS & DIGITAL RECEIPT
================================================================== */
function handleAppointmentSubmit(e) {
    e.preventDefault();
    const selVal = document.getElementById('aptSelection').value;
    if (!selVal) return showToast('Please select a doctor or health package', true);

    const [kind, id] = selVal.split(':');
    let itemLabel = '', dept = 'Diagnostics', fee = 0;

    if (kind === 'doc') {
        const doc = doctors.find(d => d.id === id);
        itemLabel = `${doc.name} — ${doc.dept}`;
        dept = doc.dept;
        fee = doc.fee;
    } else {
        const pkg = packagesList.find(p => p.id === id);
        itemLabel = pkg.name;
        dept = 'Diagnostics';
        fee = pkg.price;
    }

    const token = 'CH-' + Math.floor(1050 + Math.random() * 8900);
    const mode = document.querySelector('input[name="aptMode"]:checked').value;
    const newApt = {
        id: token,
        patientName: document.getElementById('aptName').value.trim(),
        age: document.getElementById('aptAge').value,
        gender: document.getElementById('aptGender').value,
        contact: document.getElementById('aptContact').value.trim(),
        email: session ? session.email : 'guest',
        itemLabel, dept, fee, mode,
        date: document.getElementById('aptDate').value,
        time: document.getElementById('aptTime').value,
        symptoms: document.getElementById('aptSymptoms').value.trim() || 'Routine visit',
        status: 'Pending',
        paymentStatus: 'Pending',
        paymentMethod: '-'
    };

    appointments.unshift(newApt);
    saveStore(KEYS.appointments, appointments);
    e.target.reset();
    document.getElementById('aptDate').valueAsDate = new Date();
    showReceipt('Appointment Confirmed', token, [
        ['Patient', `${newApt.patientName} (${newApt.age} yrs, ${newApt.gender})`],
        ['Doctor / Package', newApt.itemLabel],
        ['Consultation Mode', newApt.mode],
        ['Date & Time', `${newApt.date} at ${newApt.time}`],
        ['Fee Payable at Desk', `${formatINR(newApt.fee)} (UPI / Card / Cash)`]
    ]);
    showToast(`Appointment ${token} booked successfully!`);
}

function handleAmbulanceSubmit(e) {
    e.preventDefault();
    const id = 'AMB-' + Math.floor(210 + Math.random() * 780);
    const req = {
        id,
        patientName: document.getElementById('ambPatientName').value.trim(),
        phone: document.getElementById('ambPhone').value.trim(),
        email: session ? session.email : 'guest',
        pickup: document.getElementById('ambPickup').value.trim(),
        type: document.getElementById('ambTypeInput').value,
        status: 'Requested',
        vehicle: 'Assigning nearest unit...',
        driver: 'Control room calling...',
        createdAt: 'Just now'
    };

    ambulances.unshift(req);
    saveStore(KEYS.ambulances, ambulances);
    e.target.reset();
    showReceipt('Emergency Ambulance Requested', id, [
        ['Caller / Patient', req.patientName],
        ['Emergency Phone', req.phone],
        ['Ambulance Type', req.type],
        ['Pickup Landmark', req.pickup],
        ['Status', 'Control Room Notified (ETA ~15 mins)']
    ]);
    showToast(`Emergency dispatch ${id} sent to control room!`);
}

function showReceipt(title, token, rows) {
    document.getElementById('receiptTitle').textContent = title;
    document.getElementById('receiptToken').textContent = token;
    document.getElementById('receiptDetails').innerHTML = rows.map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join('');
    openModal('receiptModal');
}

function openMyBookingsModal() {
    const email = session ? session.email : null;
    const myApts = email ? appointments.filter(a => a.email === email || a.email === 'guest') : appointments;
    const myAmbs = email ? ambulances.filter(a => a.email === email || a.email === 'guest') : ambulances;

    const steps = ['Requested', 'Dispatched', 'En Route', 'Completed'];
    const ambHtml = myAmbs.length ? myAmbs.map(a => {
        const idx = steps.indexOf(a.status);
        return `
            <div style="border:1px solid #fecaca;background:#fff5f5;border-radius:12px;padding:1rem;margin-bottom:0.85rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                    <strong>${a.id} • ${a.type} Ambulance (${a.patientName})</strong>
                    ${statusBadge(a.status)}
                </div>
                <p style="font-size:0.84rem;color:#475569;margin-top:0.35rem;">Pickup: ${a.pickup} | Vehicle: <strong>${a.vehicle}</strong> | Driver: <strong>${a.driver}</strong></p>
                <div class="stepper">
                    ${steps.map((s, i) => `<div class="step-pill ${i < idx ? 'done' : i === idx ? 'current' : ''}">${s}</div>`).join('')}
                </div>
            </div>
        `;
    }).join('') : '<p style="font-size:0.88rem;color:var(--muted);margin-bottom:1rem;">No active ambulance requests.</p>';

    const aptHtml = myApts.length ? myApts.map(a => `
        <div style="border:1px solid var(--border);border-radius:12px;padding:1rem;margin-bottom:0.75rem;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
            <div>
                <strong>${a.id} — ${a.itemLabel}</strong>
                <div style="font-size:0.84rem;color:var(--muted);">${a.patientName} • ${a.date} at ${a.time} (${a.mode}) • ${formatINR(a.fee)}</div>
            </div>
            <div style="display:flex;gap:0.4rem;align-items:center;">
                ${statusBadge(a.status)}
                ${statusBadge(a.paymentStatus)}
            </div>
        </div>
    `).join('') : '<p style="font-size:0.88rem;color:var(--muted);">No appointments booked yet.</p>';

    document.getElementById('myBookingsContent').innerHTML = `
        <h4 style="color:var(--crimson-dark);margin-bottom:0.6rem;font-size:0.95rem;">Live Ambulance Tracking</h4>
        ${ambHtml}
        <h4 style="color:var(--navy);margin:1.2rem 0 0.6rem;font-size:0.95rem;">Doctor &amp; Package Appointments</h4>
        ${aptHtml}
    `;
    openModal('myBookingsModal');
}

/* =================================================================
   AUTHENTICATION (PATIENT & OWNER)
================================================================== */
function openAuthModal(role = 'patient') {
    isRegisterMode = false;
    switchAuthRole(role);
    openModal('authModal');
}

function switchAuthRole(role) {
    authRole = role;
    isRegisterMode = false;
    document.getElementById('roleTabPatient').classList.toggle('active', role === 'patient');
    document.getElementById('roleTabOwner').classList.toggle('active', role === 'owner');
    document.getElementById('regNameGroup').classList.add('hidden');
    document.getElementById('authSwitchWrap').classList.toggle('hidden', role === 'owner');
    document.getElementById('authEmail').value = '';
    document.getElementById('authPassword').value = '';

    if (role === 'owner') {
        document.getElementById('demoCredText').innerHTML = '<strong>Owner Demo:</strong> admin@carehealth.com / admin123';
        document.getElementById('authSubmitBtn').textContent = 'Sign In to Management Dashboard';
        document.getElementById('authSideHeading').textContent = 'Hospital Management Console';
        document.getElementById('authSideSub').textContent = 'Control OPD rosters, ambulance dispatch, patient appointments, and daily billing from one dashboard.';
    } else {
        document.getElementById('demoCredText').innerHTML = '<strong>Patient Demo:</strong> patient@carehealth.com / patient123';
        document.getElementById('authSubmitBtn').textContent = 'Sign In as Patient';
        document.getElementById('authSideHeading').textContent = 'Welcome to CareHealth Portal';
        document.getElementById('authSideSub').textContent = 'Access digital OPD tokens, track ambulance dispatch live, or manage your family appointments.';
    }
}

function toggleRegisterMode() {
    isRegisterMode = !isRegisterMode;
    document.getElementById('regNameGroup').classList.toggle('hidden', !isRegisterMode);
    document.getElementById('authSubmitBtn').textContent = isRegisterMode ? 'Create Patient Account' : 'Sign In as Patient';
    document.getElementById('authSwitchWrap').innerHTML = isRegisterMode
        ? `Already registered? <a href="javascript:void(0)" style="color:var(--primary);font-weight:700;" onclick="toggleRegisterMode()">Sign in here</a>`
        : `New patient? <a href="javascript:void(0)" style="color:var(--primary);font-weight:700;" onclick="toggleRegisterMode()">Create an account</a>`;
}

function fillDemoCredentials() {
    if (authRole === 'owner') {
        document.getElementById('authEmail').value = 'admin@carehealth.com';
        document.getElementById('authPassword').value = 'admin123';
    } else {
        document.getElementById('authEmail').value = 'patient@carehealth.com';
        document.getElementById('authPassword').value = 'patient123';
    }
}

function handleAuthSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('authEmail').value.trim().toLowerCase();
    const password = document.getElementById('authPassword').value;

    if (isRegisterMode && authRole === 'patient') {
        const name = document.getElementById('authName').value.trim();
        if (!name) return showToast('Please enter your full name', true);
        if (users.some(u => u.email === email)) return showToast('Email already registered. Please sign in.', true);
        const newUser = { name, email, password, role: 'patient' };
        users.push(newUser);
        saveStore(KEYS.users, users);
        session = { name: newUser.name, email: newUser.email, role: 'patient' };
        localStorage.setItem(KEYS.session, JSON.stringify(session));
        closeModal('authModal');
        updateNavUI();
        showToast(`Account created! Welcome, ${newUser.name}`);
        return;
    }

    const found = users.find(u => u.email === email && u.password === password && u.role === authRole);
    if (!found) return showToast('Invalid email or password. Try "Fill Demo".', true);

    session = { name: found.name, email: found.email, role: found.role };
    localStorage.setItem(KEYS.session, JSON.stringify(session));
    closeModal('authModal');
    updateNavUI();

    if (session.role === 'owner') {
        enterOwnerDashboard();
        showToast('Signed in to Hospital Management Dashboard');
    } else {
        showToast(`Welcome back, ${session.name}`);
    }
}

function logout() {
    session = null;
    localStorage.removeItem(KEYS.session);
    document.getElementById('ownerDashboard').classList.add('hidden');
    document.getElementById('patientPortal').classList.remove('hidden');
    updateNavUI();
    showToast('Signed out successfully');
}

/* =================================================================
   OWNER (HOSPITAL MANAGEMENT) DASHBOARD LOGIC
================================================================== */
function enterOwnerDashboard() {
    document.getElementById('patientPortal').classList.add('hidden');
    document.getElementById('ownerDashboard').classList.remove('hidden');
    document.getElementById('ownerAdminBadge').textContent = session ? session.name : 'Hospital Admin';
    renderOwnerDashboard();
}

function viewPatientSite() {
    document.getElementById('ownerDashboard').classList.add('hidden');
    document.getElementById('patientPortal').classList.remove('hidden');
    renderDeptPills();
    renderDoctors();
    renderPackages();
    renderBookingDropdown();
    updateNavUI();
}

function switchOwnerTab(tab) {
    currentOwnerTab = tab;
    document.querySelectorAll('.side-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.owner-tab').forEach(t => t.classList.add('hidden'));
    document.getElementById('tab-' + tab).classList.remove('hidden');

    const titles = {
        overview: 'Hospital Operations Overview',
        appointments: 'Appointments Management',
        ambulance: 'Emergency Ambulance Dispatch Center',
        doctors: 'Doctors & OPD Schedule Control',
        packages: 'Health Checkup Packages',
        billing: 'Billing & Revenue Tracker'
    };
    document.getElementById('ownerTabTitle').textContent = titles[tab];
    renderOwnerDashboard();
}

function renderOwnerDashboard() {
    document.getElementById('sideAptCount').textContent = appointments.filter(a => a.status === 'Pending').length;
    document.getElementById('sideAmbCount').textContent = ambulances.filter(a => a.status !== 'Completed').length;

    renderOverviewTab();
    renderOwnerAppointments();
    renderOwnerAmbulances();
    renderOwnerDoctors();
    renderOwnerPackages();
    renderOwnerBilling();
}

function renderOverviewTab() {
    const pendingAmb = ambulances.filter(a => a.status === 'Requested');
    document.getElementById('ownerEmergencyAlert').innerHTML = pendingAmb.length ? `
        <div class="alert-banner">
            <div>
                <strong>EMERGENCY ALERT: ${pendingAmb.length} Pending Ambulance Dispatch Request(s)</strong>
                <div style="font-size:0.85rem;color:#fecaca;">Latest: ${pendingAmb[0].patientName} — ${pendingAmb[0].pickup} (${pendingAmb[0].type})</div>
            </div>
            <button class="btn btn-sm" style="background:#fff;color:#991b1b;" onclick="switchOwnerTab('ambulance')">Assign Ambulance Now →</button>
        </div>
    ` : '';

    const paidTotal = appointments.filter(a => a.paymentStatus === 'Paid').reduce((s, a) => s + Number(a.fee), 0);
    const pendingTotal = appointments.filter(a => a.paymentStatus === 'Pending' && a.status !== 'Cancelled').reduce((s, a) => s + Number(a.fee), 0);

    document.getElementById('ownerKpiGrid').innerHTML = `
        <div class="kpi-card"><small>Total Appointments</small><h3>${appointments.length}</h3><span class="badge badge-blue">${appointments.filter(a => a.status === 'Pending').length} Pending</span></div>
        <div class="kpi-card"><small>Active Ambulance Dispatches</small><h3 style="color:var(--crimson);">${ambulances.filter(a => a.status !== 'Completed').length}</h3><span class="badge badge-red">${pendingAmb.length} Needs Driver</span></div>
        <div class="kpi-card"><small>Active Specialists</small><h3>${doctors.filter(d => d.status !== 'On Leave').length} / ${doctors.length}</h3><span class="badge badge-green">OPD Synced</span></div>
        <div class="kpi-card"><small>Collected Revenue</small><h3 style="color:var(--teal);">${formatINR(paidTotal)}</h3><span class="badge badge-amber">${formatINR(pendingTotal)} Pending</span></div>
    `;

    // Department Bar Chart
    const deptCounts = {};
    appointments.forEach(a => deptCounts[a.dept] = (deptCounts[a.dept] || 0) + 1);
    const maxDept = Math.max(1, ...Object.values(deptCounts));
    document.getElementById('deptChart').innerHTML = Object.entries(deptCounts).map(([dept, count]) => `
        <div class="bar-row">
            <div class="bar-label"><span>${dept}</span><span>${count} booking(s)</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:${(count / maxDept) * 100}%"></div></div>
        </div>
    `).join('') || '<p style="color:var(--muted);font-size:0.88rem;">No data yet.</p>';

    // Payment Mode Bar Chart
    const modes = ['UPI', 'Card', 'Cash'];
    const modeSums = modes.map(m => ({
        mode: m,
        sum: appointments.filter(a => a.paymentStatus === 'Paid' && a.paymentMethod === m).reduce((s, a) => s + Number(a.fee), 0)
    }));
    const maxMode = Math.max(1, ...modeSums.map(x => x.sum));
    document.getElementById('paymentChart').innerHTML = modeSums.map(m => `
        <div class="bar-row">
            <div class="bar-label"><span>${m.mode}</span><span>${formatINR(m.sum)}</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:${(m.sum / maxMode) * 100}%;background:linear-gradient(90deg,#0d9488,#38bdf8);"></div></div>
        </div>
    `).join('');

    document.getElementById('recentActivityBody').innerHTML = appointments.slice(0, 5).map(a => `
        <tr>
            <td><strong>${a.id}</strong></td>
            <td>${a.patientName}</td>
            <td>${a.itemLabel}</td>
            <td>${a.date} • ${a.time}</td>
            <td>${statusBadge(a.status)}</td>
            <td>${statusBadge(a.paymentStatus)}</td>
        </tr>
    `).join('');
}

function renderOwnerAppointments() {
    const q = (document.getElementById('ownerAptSearch').value || '').toLowerCase();
    const st = document.getElementById('ownerAptStatusFilter').value;
    const rows = appointments.filter(a => {
        const matchS = st === 'All' || a.status === st;
        const matchQ = a.patientName.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.contact.includes(q) || a.itemLabel.toLowerCase().includes(q);
        return matchS && matchQ;
    });

    document.getElementById('ownerAptTableBody').innerHTML = rows.map(a => `
        <tr>
            <td><strong>${a.id}</strong></td>
            <td><strong>${a.patientName}</strong><br><small style="color:var(--muted);">${a.contact} • ${a.mode}</small></td>
            <td>${a.itemLabel}<br><small style="color:var(--muted);">${a.symptoms}</small></td>
            <td>${a.date}<br><small style="color:var(--muted);">${a.time}</small></td>
            <td><strong>${formatINR(a.fee)}</strong><br>${statusBadge(a.paymentStatus)} ${a.paymentMethod !== '-' ? `<small>(${a.paymentMethod})</small>` : ''}</td>
            <td>${statusBadge(a.status)}</td>
            <td>
                <div style="display:flex;gap:0.3rem;flex-wrap:wrap;">
                    ${a.status === 'Pending' ? `<button class="btn btn-primary btn-sm" onclick="updateAptStatus('${a.id}','Confirmed')">Confirm</button>` : ''}
                    ${a.status === 'Confirmed' ? `<button class="btn btn-outline btn-sm" onclick="updateAptStatus('${a.id}','Completed')">Complete</button>` : ''}
                    ${a.paymentStatus === 'Pending' && a.status !== 'Cancelled' ? `<button class="btn btn-outline btn-sm" onclick="markPaidPrompt('${a.id}')">Mark Paid</button>` : ''}
                    ${a.status !== 'Cancelled' && a.status !== 'Completed' ? `<button class="btn btn-ghost btn-sm" style="color:var(--crimson);" onclick="updateAptStatus('${a.id}','Cancelled')">Cancel</button>` : ''}
                    <button class="btn btn-ghost btn-sm" onclick="deleteAppointment('${a.id}')">Delete</button>
                </div>
            </td>
        </tr>
    `).join('') || `<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:1.5rem;">No appointments found.</td></tr>`;
}

function updateAptStatus(id, status) {
    const a = appointments.find(x => x.id === id);
    if (!a) return;
    a.status = status;
    saveStore(KEYS.appointments, appointments);
    renderOwnerDashboard();
    showToast(`Appointment ${id} marked as ${status}`);
}

function markPaidPrompt(id) {
    const method = prompt('Enter payment method (UPI, Card, or Cash):', 'UPI');
    if (!method) return;
    const clean = ['UPI', 'Card', 'Cash'].find(m => m.toLowerCase() === method.trim().toLowerCase()) || 'UPI';
    markAptPaid(id, clean);
}

function markAptPaid(id, method) {
    const a = appointments.find(x => x.id === id);
    if (!a) return;
    a.paymentStatus = 'Paid';
    a.paymentMethod = method;
    saveStore(KEYS.appointments, appointments);
    renderOwnerDashboard();
    showToast(`Payment recorded via ${method} for ${id}`);
}

function deleteAppointment(id) {
    appointments = appointments.filter(x => x.id !== id);
    saveStore(KEYS.appointments, appointments);
    renderOwnerDashboard();
    showToast(`Appointment ${id} removed`);
}

/* Ambulance Dispatch Center */
function renderOwnerAmbulances() {
    const steps = ['Requested', 'Dispatched', 'En Route', 'Completed'];
    document.getElementById('ownerAmbList').innerHTML = ambulances.map(a => `
        <div style="border:1px solid var(--border);border-radius:14px;padding:1.2rem;background:#f8fafc;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.75rem;">
                <div>
                    <strong style="font-size:1rem;color:var(--navy);">${a.id} • ${a.type} Unit — ${a.patientName}</strong>
                    <div style="font-size:0.84rem;color:var(--muted);">Phone: ${a.phone} • Pickup: ${a.pickup} • ${a.createdAt}</div>
                </div>
                ${statusBadge(a.status)}
            </div>
            <div class="form-grid-2" style="margin-bottom:0.85rem;">
                <input type="text" id="veh-${a.id}" class="form-control" value="${a.vehicle}" placeholder="Vehicle No. (e.g., UP-14-ET-9012)">
                <input type="text" id="drv-${a.id}" class="form-control" value="${a.driver}" placeholder="Driver Name & Contact">
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.6rem;flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" onclick="assignAmbulance('${a.id}')">Save Vehicle &amp; Driver</button>
                <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
                    ${steps.map(s => `<button class="btn btn-sm ${a.status === s ? 'btn-danger' : 'btn-outline'}" onclick="updateAmbStatus('${a.id}','${s}')">${s}</button>`).join('')}
                </div>
            </div>
        </div>
    `).join('') || '<p style="color:var(--muted);">No ambulance dispatch requests.</p>';
}

function assignAmbulance(id) {
    const a = ambulances.find(x => x.id === id);
    if (!a) return;
    a.vehicle = document.getElementById('veh-' + id).value.trim() || 'UP-14-ET-4099';
    a.driver = document.getElementById('drv-' + id).value.trim() || 'Assigned Driver';
    if (a.status === 'Requested') a.status = 'Dispatched';
    saveStore(KEYS.ambulances, ambulances);
    renderOwnerDashboard();
    showToast(`Driver & vehicle assigned to ${id}`);
}

function updateAmbStatus(id, status) {
    const a = ambulances.find(x => x.id === id);
    if (!a) return;
    a.status = status;
    saveStore(KEYS.ambulances, ambulances);
    renderOwnerDashboard();
    showToast(`Ambulance ${id} status updated to ${status}`);
}

/* Doctors CRUD */
function renderOwnerDoctors() {
    document.getElementById('ownerDocTableBody').innerHTML = doctors.map(d => `
        <tr>
            <td><strong>${d.name}</strong><br><small style="color:var(--muted);">${d.qual} • ${d.exp} yrs</small></td>
            <td>${d.dept}</td>
            <td>${d.timing}<br><small style="color:var(--muted);">${d.days}</small></td>
            <td>${d.room}</td>
            <td><strong>${formatINR(d.fee)}</strong></td>
            <td>${statusBadge(d.status)}</td>
            <td>
                <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
                    <button class="btn btn-outline btn-sm" onclick="toggleDocAvailability('${d.id}')">Toggle Status</button>
                    <button class="btn btn-outline btn-sm" onclick="openDoctorModal('${d.id}')">Edit</button>
                    <button class="btn btn-ghost btn-sm" style="color:var(--crimson);" onclick="deleteDoctor('${d.id}')">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function openDoctorModal(id = null) {
    document.getElementById('editDocId').value = id || '';
    document.getElementById('docModalTitle').textContent = id ? 'Edit Specialist Doctor' : 'Add Specialist Doctor';
    if (id) {
        const d = doctors.find(x => x.id === id);
        document.getElementById('docNameInput').value = d.name;
        document.getElementById('docDeptInput').value = d.dept;
        document.getElementById('docQualInput').value = d.qual;
        document.getElementById('docExpInput').value = d.exp;
        document.getElementById('docTimingInput').value = d.timing;
        document.getElementById('docDaysInput').value = d.days;
        document.getElementById('docRoomInput').value = d.room;
        document.getElementById('docFeeInput').value = d.fee;
        document.getElementById('docStatusInput').value = d.status;
    } else {
        document.getElementById('docNameInput').value = '';
        document.getElementById('docDeptInput').value = '';
        document.getElementById('docQualInput').value = 'MBBS, MD';
        document.getElementById('docExpInput').value = 8;
        document.getElementById('docTimingInput').value = '10:00 AM – 03:00 PM';
        document.getElementById('docDaysInput').value = 'Mon - Sat';
        document.getElementById('docRoomInput').value = 'Room 110 (1st Floor)';
        document.getElementById('docFeeInput').value = 600;
        document.getElementById('docStatusInput').value = 'Available Today';
    }
    openModal('doctorFormModal');
}

function saveDoctor(e) {
    e.preventDefault();
    const id = document.getElementById('editDocId').value;
    const obj = {
        id: id || 'doc' + Date.now(),
        name: document.getElementById('docNameInput').value.trim(),
        dept: document.getElementById('docDeptInput').value.trim(),
        qual: document.getElementById('docQualInput').value.trim(),
        exp: Number(document.getElementById('docExpInput').value),
        timing: document.getElementById('docTimingInput').value.trim(),
        days: document.getElementById('docDaysInput').value.trim(),
        room: document.getElementById('docRoomInput').value.trim(),
        fee: Number(document.getElementById('docFeeInput').value),
        status: document.getElementById('docStatusInput').value,
        rating: '4.9'
    };
    if (id) {
        const idx = doctors.findIndex(x => x.id === id);
        doctors[idx] = obj;
    } else {
        doctors.push(obj);
    }
    saveStore(KEYS.doctors, doctors);
    closeModal('doctorFormModal');
    renderOwnerDashboard();
    showToast(`${obj.name} saved & synced to Patient Portal`);
}

function toggleDocAvailability(id) {
    const d = doctors.find(x => x.id === id);
    const cycle = ['Available Today', 'Evening OPD Only', 'On Leave'];
    d.status = cycle[(cycle.indexOf(d.status) + 1) % cycle.length];
    saveStore(KEYS.doctors, doctors);
    renderOwnerDashboard();
    showToast(`${d.name} is now "${d.status}"`);
}

function deleteDoctor(id) {
    doctors = doctors.filter(x => x.id !== id);
    saveStore(KEYS.doctors, doctors);
    renderOwnerDashboard();
    showToast('Doctor removed from OPD roster');
}

/* Packages CRUD */
function renderOwnerPackages() {
    document.getElementById('ownerPkgGrid').innerHTML = packagesList.map(p => `
        <div class="package-card" style="padding:1.4rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <h4>${p.name}</h4>
                ${p.popular ? '<span class="badge badge-blue">Featured</span>' : ''}
            </div>
            <div class="package-price" style="font-size:1.6rem;margin:0.5rem 0 0.85rem;">${formatINR(p.price)}</div>
            <ul class="package-features" style="margin-bottom:1rem;">
                ${p.features.map(f => `<li><span class="check-mark">✔</span><span>${f}</span></li>`).join('')}
            </ul>
            <div style="display:flex;gap:0.5rem;">
                <button class="btn btn-outline btn-sm btn-full" onclick="openPackageModal('${p.id}')">Edit</button>
                <button class="btn btn-ghost btn-sm" style="color:var(--crimson);" onclick="deletePackage('${p.id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

function openPackageModal(id = null) {
    document.getElementById('editPkgId').value = id || '';
    document.getElementById('pkgModalTitle').textContent = id ? 'Edit Health Package' : 'Add Health Package';
    if (id) {
        const p = packagesList.find(x => x.id === id);
        document.getElementById('pkgNameInput').value = p.name;
        document.getElementById('pkgPriceInput').value = p.price;
        document.getElementById('pkgFeaturesInput').value = p.features.join('\n');
        document.getElementById('pkgPopularInput').checked = !!p.popular;
    } else {
        document.getElementById('pkgNameInput').value = '';
        document.getElementById('pkgPriceInput').value = 1499;
        document.getElementById('pkgFeaturesInput').value = '';
        document.getElementById('pkgPopularInput').checked = false;
    }
    openModal('packageFormModal');
}

function savePackage(e) {
    e.preventDefault();
    const id = document.getElementById('editPkgId').value;
    const obj = {
        id: id || 'pkg' + Date.now(),
        name: document.getElementById('pkgNameInput').value.trim(),
        price: Number(document.getElementById('pkgPriceInput').value),
        features: document.getElementById('pkgFeaturesInput').value.split('\n').map(s => s.trim()).filter(Boolean),
        popular: document.getElementById('pkgPopularInput').checked
    };
    if (id) {
        packagesList[packagesList.findIndex(x => x.id === id)] = obj;
    } else {
        packagesList.push(obj);
    }
    saveStore(KEYS.packages, packagesList);
    closeModal('packageFormModal');
    renderOwnerDashboard();
    showToast(`Package "${obj.name}" saved`);
}

function deletePackage(id) {
    packagesList = packagesList.filter(x => x.id !== id);
    saveStore(KEYS.packages, packagesList);
    renderOwnerDashboard();
    showToast('Health package deleted');
}

/* Billing & Revenue */
function renderOwnerBilling() {
    const paid = appointments.filter(a => a.paymentStatus === 'Paid');
    const pending = appointments.filter(a => a.paymentStatus === 'Pending' && a.status !== 'Cancelled');
    const sum = arr => arr.reduce((t, a) => t + Number(a.fee), 0);

    document.getElementById('billingKpiGrid').innerHTML = `
        <div class="kpi-card"><small>Total Collected</small><h3 style="color:var(--green);">${formatINR(sum(paid))}</h3></div>
        <div class="kpi-card"><small>Pending Receivables</small><h3 style="color:var(--amber);">${formatINR(sum(pending))}</h3></div>
        <div class="kpi-card"><small>UPI Collections</small><h3>${formatINR(sum(paid.filter(a => a.paymentMethod === 'UPI')))}</h3></div>
        <div class="kpi-card"><small>Card &amp; Cash</small><h3>${formatINR(sum(paid.filter(a => a.paymentMethod !== 'UPI')))}</h3></div>
    `;

    document.getElementById('billingTableBody').innerHTML = appointments.filter(a => a.status !== 'Cancelled').map(a => `
        <tr>
            <td><strong>${a.id}</strong></td>
            <td>${a.patientName}</td>
            <td>${a.itemLabel}</td>
            <td><strong>${formatINR(a.fee)}</strong></td>
            <td>${statusBadge(a.paymentStatus)}</td>
            <td>${a.paymentMethod}</td>
            <td>
                ${a.paymentStatus === 'Pending' ? `
                    <div style="display:flex;gap:0.3rem;">
                        <button class="btn btn-outline btn-sm" onclick="markAptPaid('${a.id}','UPI')">UPI</button>
                        <button class="btn btn-outline btn-sm" onclick="markAptPaid('${a.id}','Card')">Card</button>
                        <button class="btn btn-outline btn-sm" onclick="markAptPaid('${a.id}','Cash')">Cash</button>
                    </div>
                ` : '<span style="color:var(--green);font-weight:700;font-size:0.84rem;">Settled ✓</span>'}
            </td>
        </tr>
    `).join('');
}

function resetDemoData() {
    if (!confirm('Reset all appointments, ambulances, doctors, and packages back to initial demo data?')) return;
    doctors = JSON.parse(JSON.stringify(SEED_DOCTORS));
    packagesList = JSON.parse(JSON.stringify(SEED_PACKAGES));
    appointments = JSON.parse(JSON.stringify(SEED_APPOINTMENTS));
    ambulances = JSON.parse(JSON.stringify(SEED_AMBULANCES));
    saveStore(KEYS.doctors, doctors);
    saveStore(KEYS.packages, packagesList);
    saveStore(KEYS.appointments, appointments);
    saveStore(KEYS.ambulances, ambulances);
    renderOwnerDashboard();
    showToast('Demo dataset restored');
}

/* =================================================================
   MOBILE MENU, LIVE CLOCK & INIT
================================================================== */
document.getElementById('hamburgerBtn').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('open');
});
function closeMobileMenu() { document.getElementById('mobileMenu').classList.remove('open'); }

function updateClock() {
    const el = document.getElementById('ownerClock');
    if (el) {
        el.textContent = new Date().toLocaleString('en-IN', {
            weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit'
        });
    }
}
setInterval(updateClock, 1000);

(function init() {
    document.getElementById('aptDate').valueAsDate = new Date();
    updateClock();
    renderDeptPills();
    renderDoctors();
    renderPackages();
    renderBookingDropdown();
    updateNavUI();
    if (session && session.role === 'owner') enterOwnerDashboard();
})();
