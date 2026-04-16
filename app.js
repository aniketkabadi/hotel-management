/* =====================================================
   GRANDEUR HOTEL MANAGEMENT — app.js
   Frontend logic + API integration layer for MongoDB
   ===================================================== */

// ── State ──────────────────────────────────────────
const API = 'http://localhost:3000/api'; // Backend base URL

const state = {
  rooms: [],
  bookings: [],
  guests: [],
  staff: [],
  billing: [],
  events: []
};

// ── Mock seed data (used when backend unreachable) ──
const mockRooms = [
  { _id:'r1', number:'101', type:'Deluxe',     floor:1, price:3500,  status:'occupied',    guest:'Arjun Mehta',    amenities:['AC','TV','WiFi'] },
  { _id:'r2', number:'102', type:'Standard',   floor:1, price:2200,  status:'available',   guest:'',               amenities:['AC','TV'] },
  { _id:'r3', number:'201', type:'Suite',      floor:2, price:8500,  status:'occupied',    guest:'Priya Sharma',   amenities:['AC','TV','WiFi','Jacuzzi'] },
  { _id:'r4', number:'202', type:'Deluxe',     floor:2, price:3500,  status:'available',   guest:'',               amenities:['AC','TV','WiFi'] },
  { _id:'r5', number:'203', type:'Standard',   floor:2, price:2200,  status:'maintenance', guest:'',               amenities:['AC','TV'] },
  { _id:'r6', number:'301', type:'Penthouse',  floor:3, price:15000, status:'occupied',    guest:'Rahul Verma',    amenities:['AC','TV','WiFi','Jacuzzi','Butler'] },
  { _id:'r7', number:'302', type:'Suite',      floor:3, price:8500,  status:'available',   guest:'',               amenities:['AC','TV','WiFi','Jacuzzi'] },
  { _id:'r8', number:'401', type:'Deluxe',     floor:4, price:3500,  status:'occupied',    guest:'Sneha Patel',    amenities:['AC','TV','WiFi'] },
  { _id:'r9', number:'402', type:'Standard',   floor:4, price:2200,  status:'available',   guest:'',               amenities:['AC','TV'] },
  { _id:'r10',number:'403', type:'Suite',      floor:4, price:8500,  status:'occupied',    guest:'Kavya Nair',     amenities:['AC','TV','WiFi','Jacuzzi'] },
  { _id:'r11',number:'501', type:'Deluxe',     floor:5, price:3500,  status:'available',   guest:'',               amenities:['AC','TV','WiFi'] },
  { _id:'r12',number:'502', type:'Standard',   floor:5, price:2200,  status:'maintenance', guest:'',               amenities:['AC','TV'] },
];
const mockGuests = [
  { _id:'g1', name:'Shivu muley',    email:'shivani@email.com',   phone:'+91 98765 43210', city:'Mumbai',    stays:4, totalSpent:42000, avatar:'#c9a96e' },
  { _id:'g2', name:'Priya shinde',   email:'priya@email.com',   phone:'+91 97654 32109', city:'Delhi',     stays:2, totalSpent:28000, avatar:'#7eb8d4' },
  { _id:'g3', name:'Gayatri rao',    email:'gayuu@email.com',   phone:'+91 96543 21098', city:'Bangalore', stays:6, totalSpent:95000, avatar:'#a0c4a0' },
  { _id:'g4', name:'Dipali patil',    email:'dipali@email.com',   phone:'+91 95432 10987', city:'Ahmedabad', stays:1, totalSpent:7200,  avatar:'#e09090' },
  { _id:'g5', name:'Sneha more',     email:'sneha@email.com',   phone:'+91 94321 09876', city:'Kochi',     stays:3, totalSpent:35500, avatar:'#c9a96e' },
  { _id:'g6', name:'Vikram Singh',   email:'vikram@email.com',  phone:'+91 93210 98765', city:'Jaipur',    stays:5, totalSpent:61000, avatar:'#7eb8d4' },
  { _id:'g7', name:'Ananya Roy',     email:'ananya@email.com',  phone:'+91 92109 87654', city:'Kolkata',   stays:2, totalSpent:19000, avatar:'#a0c4a0' },
  { _id:'g8', name:'Rohan Desai',    email:'rohan@email.com',   phone:'+91 91098 76543', city:'Pune',      stays:7, totalSpent:82000, avatar:'#e09090' },
];
const mockBookings = [
  { _id:'b1', guestName:'Shivu muley',   room:'101', type:'Deluxe',    checkIn:'2025-05-01', checkOut:'2025-05-04', amount:10500, status:'confirmed' },
  { _id:'b2', guestName:'Priya shinde',  room:'201', type:'Suite',     checkIn:'2025-05-02', checkOut:'2025-05-05', amount:25500, status:'checked-in' },
  { _id:'b3', guestName:'Gayatri rao',   room:'301', type:'Penthouse', checkIn:'2025-04-28', checkOut:'2025-05-03', amount:75000, status:'checked-in' },
  { _id:'b4', guestName:'Dipali patil',   room:'401', type:'Deluxe',    checkIn:'2025-05-03', checkOut:'2025-05-05', amount:7000,  status:'confirmed' },
  { _id:'b5', guestName:'Sneha more',    room:'403', type:'Suite',     checkIn:'2025-05-01', checkOut:'2025-05-06', amount:42500, status:'checked-in' },
  { _id:'b6', guestName:'Vikram Singh',  room:'102', type:'Standard',  checkIn:'2025-05-10', checkOut:'2025-05-12', amount:4400,  status:'pending' },
  { _id:'b7', guestName:'Ananya Roy',    room:'202', type:'Deluxe',    checkIn:'2025-05-08', checkOut:'2025-05-10', amount:7000,  status:'pending' },
  { _id:'b8', guestName:'Rohan Desai',   room:'302', type:'Suite',     checkIn:'2025-04-25', checkOut:'2025-04-30', amount:42500, status:'checked-out' },
];
const mockStaff = [
  { name:'Suresh Kumar',    role:'Front Desk Manager', dept:'Reception',    contact:'+91 98100 11001', since:'2019-03-15', status:'active' },
  { name:'Meena Joshi',     role:'Head Housekeeper',   dept:'Housekeeping', contact:'+91 98100 11002', since:'2018-07-20', status:'active' },
  { name:'Rakesh Gupta',    role:'Chef',               dept:'Kitchen',      contact:'+91 98100 11003', since:'2020-01-10', status:'active' },
  { name:'Nisha Tiwari',    role:'Concierge',          dept:'Reception',    contact:'+91 98100 11004', since:'2021-09-05', status:'active' },
  { name:'Deepak Rao',      role:'Security Head',      dept:'Security',     contact:'+91 98100 11005', since:'2017-11-22', status:'active' },
  { name:'Pooja Malhotra',  role:'Event Coordinator',  dept:'Events',       contact:'+91 98100 11006', since:'2022-04-18', status:'on-leave' },
];
const mockBilling = [
  { inv:'INV-001', guest:'Rahul Verma',   room:'301', nights:5, amount:75000, paid:75000, status:'paid' },
  { inv:'INV-002', guest:'Priya Sharma',  room:'201', nights:3, amount:25500, paid:25500, status:'paid' },
  { inv:'INV-003', guest:'Kavya Nair',    room:'403', nights:5, amount:42500, paid:0,     status:'unpaid' },
  { inv:'INV-004', guest:'Arjun Mehta',   room:'101', nights:3, amount:10500, paid:5250,  status:'partial' },
  { inv:'INV-005', guest:'Sneha Patel',   room:'401', nights:2, amount:7000,  paid:7000,  status:'paid' },
  { inv:'INV-006', guest:'Rohan Desai',   room:'302', nights:5, amount:42500, paid:42500, status:'paid' },
];
const mockEvents = [
  { _id:'ev1', name:'Sharma Wedding Reception', type:'Wedding',     venue:'Grand Ballroom',    date:'2025-05-10', guests:250, amount:350000, status:'confirmed' },
  { _id:'ev2', name:'TechCorp Annual Meet',      type:'Conference',  venue:'Business Suite',    date:'2025-05-14', guests:80,  amount:120000, status:'confirmed' },
  { _id:'ev3', name:'Kapoor Birthday Gala',      type:'Birthday',    venue:'Terrace Garden',    date:'2025-05-18', guests:60,  amount:75000,  status:'upcoming' },
  { _id:'ev4', name:'Product Launch — Infosys',  type:'Corporate',   venue:'Conference Hall A', date:'2025-05-22', guests:120, amount:95000,  status:'upcoming' },
  { _id:'ev5', name:'Singh Anniversary Dinner',  type:'Anniversary', venue:'Rooftop Lounge',    date:'2025-04-28', guests:30,  amount:42000,  status:'completed' },
  { _id:'ev6', name:'MBA Alumni Reunion',         type:'Social',      venue:'Grand Ballroom',    date:'2025-04-20', guests:180, amount:160000, status:'completed' },
];

// ── Helpers ────────────────────────────────────────
const $ = id => document.getElementById(id);
const fmt = n => '₹' + n.toLocaleString('en-IN');
const avatarColors = ['#c9a96e','#7eb8d4','#a0c4a0','#e09090','#b0a0d4','#d4b0a0'];
const randomColor = name => avatarColors[name.charCodeAt(0) % avatarColors.length];
const initials = name => name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);

function badge(status) {
  const map = {
    'confirmed':  ['badge-blue',  'Confirmed'],
    'checked-in': ['badge-green', 'Checked In'],
    'checked-out':['badge-gold',  'Checked Out'],
    'pending':    ['badge-red',   'Pending'],
    'available':  ['badge-green', 'Available'],
    'occupied':   ['badge-gold',  'Occupied'],
    'maintenance':['badge-red',   'Maintenance'],
    'active':     ['badge-green', 'Active'],
    'on-leave':   ['badge-blue',  'On Leave'],
    'paid':       ['badge-green', 'Paid'],
    'unpaid':     ['badge-red',   'Unpaid'],
    'partial':    ['badge-gold',  'Partial'],
    'upcoming':   ['badge-blue',  'Upcoming'],
    'completed':  ['badge-gold',  'Completed'],
  };
  const [cls, label] = map[status] || ['badge-gold', status];
  return `<span class="badge ${cls}">${label}</span>`;
}

function showToast(msg, type='success') {
  const t = $('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3200);
}

// ── API calls (with mock fallback) ─────────────────
async function fetchData(endpoint) {
  try {
    const res = await fetch(`${API}/${endpoint}`);
    if (!res.ok) throw new Error();
    return await res.json();
  } catch {
    // silently return mock data
    return null;
  }
}
async function postData(endpoint, data) {
  try {
    const res = await fetch(`${API}/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error();
    return await res.json();
  } catch {
    return { ...data, _id: 'local_' + Date.now() };
  }
}
async function deleteData(endpoint) {
  try {
    await fetch(`${API}/${endpoint}`, { method: 'DELETE' });
    return true;
  } catch { return true; }
}

// ── Load all data ──────────────────────────────────
async function loadAll() {
  const [rooms, bookings, guests] = await Promise.all([
    fetchData('rooms'), fetchData('bookings'), fetchData('guests')
  ]);
  state.rooms    = rooms    || mockRooms;
  state.bookings = bookings || mockBookings;
  state.guests   = guests   || mockGuests;
  state.staff    = mockStaff;
  state.billing  = mockBilling;
  state.events   = mockEvents;
}

// ── Render: Dashboard ──────────────────────────────
function renderDashboard() {
  $('stat-rooms').textContent    = state.rooms.length;
  $('stat-bookings').textContent = state.bookings.filter(b=>b.status!=='checked-out').length;
  $('stat-guests').textContent   = state.bookings.filter(b=>b.status==='checked-in').length;

  const recentBody = $('recent-bookings-body');
  const recent = [...state.bookings].slice(0, 6);
  recentBody.innerHTML = recent.map(b => `
    <tr>
      <td>
        <div class="guest-name-cell">
          <div class="guest-avatar-sm" style="background:${randomColor(b.guestName)}">${initials(b.guestName)}</div>
          ${b.guestName}
        </div>
      </td>
      <td>${b.room}</td>
      <td>${b.checkIn}</td>
      <td>${b.checkOut}</td>
      <td>${badge(b.status)}</td>
    </tr>
  `).join('');
}

// ── Render: Rooms ──────────────────────────────────
function renderRooms(filter='all') {
  const grid = $('rooms-grid');
  const filtered = filter === 'all'
    ? state.rooms
    : state.rooms.filter(r => r.status === filter);

  grid.innerHTML = filtered.map(r => `
    <div class="room-card ${r.status}" data-id="${r._id}">
      <div class="room-number">${r.number}</div>
      <div class="room-type">${r.type} · Floor ${r.floor}</div>
      <div class="room-info">
        <span class="room-price">${fmt(r.price)}/night</span>
        <div class="room-status-dot"></div>
      </div>
      ${r.guest ? `<div class="room-guest"><i class="fa-solid fa-user" style="font-size:10px;color:var(--text-muted)"></i> ${r.guest}</div>` : ''}
    </div>
  `).join('');
}

// ── Render: Bookings ───────────────────────────────
function renderBookings() {
  $('bookings-body').innerHTML = state.bookings.map((b, i) => `
    <tr>
      <td style="color:var(--text-muted)">#${String(i+1).padStart(3,'0')}</td>
      <td>
        <div class="guest-name-cell">
          <div class="guest-avatar-sm" style="background:${randomColor(b.guestName)}">${initials(b.guestName)}</div>
          ${b.guestName}
        </div>
      </td>
      <td>${b.room}</td>
      <td><span class="tag gold">${b.type}</span></td>
      <td>${b.checkIn}</td>
      <td>${b.checkOut}</td>
      <td style="color:var(--gold)">${fmt(b.amount)}</td>
      <td>${badge(b.status)}</td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn-icon" title="Edit"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-icon del" title="Delete" onclick="deleteBooking('${b._id}')"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ── Render: Guests ─────────────────────────────────
function renderGuests() {
  $('guests-grid').innerHTML = state.guests.map(g => `
    <div class="guest-card">
      <div class="guest-avatar-lg" style="background:${g.avatar || randomColor(g.name)}">${initials(g.name)}</div>
      <div class="guest-card-name">${g.name}</div>
      <div class="guest-card-email">${g.email}</div>
      <div style="font-size:11px;color:var(--text-muted);margin-bottom:12px"><i class="fa-solid fa-phone" style="font-size:9px"></i> ${g.phone}</div>
      <div class="guest-card-stats">
        <div class="guest-stat-item">
          <div class="guest-stat-value">${g.stays}</div>
          <div class="guest-stat-label">Stays</div>
        </div>
        <div class="guest-stat-item">
          <div class="guest-stat-value">${fmt(g.totalSpent)}</div>
          <div class="guest-stat-label">Total Spent</div>
        </div>
        <div class="guest-stat-item">
          <div class="guest-stat-value">${g.city}</div>
          <div class="guest-stat-label">City</div>
        </div>
      </div>
    </div>
  `).join('');
}

// ── Render: Staff ──────────────────────────────────
function renderStaff() {
  $('staff-body').innerHTML = state.staff.map(s => `
    <tr>
      <td>
        <div class="guest-name-cell">
          <div class="guest-avatar-sm" style="background:${randomColor(s.name)}">${initials(s.name)}</div>
          ${s.name}
        </div>
      </td>
      <td>${s.role}</td>
      <td><span class="tag blue">${s.dept}</span></td>
      <td style="color:var(--text-secondary)">${s.contact}</td>
      <td style="color:var(--text-muted)">${s.since}</td>
      <td>${badge(s.status)}</td>
    </tr>
  `).join('');
}

// ── Events page is self-contained (see #page-events in index.html) ──

// ── Render: Billing ────────────────────────────────
function renderBilling() {
  $('billing-body').innerHTML = state.billing.map(b => `
    <tr>
      <td style="color:var(--gold);font-weight:500">${b.inv}</td>
      <td>
        <div class="guest-name-cell">
          <div class="guest-avatar-sm" style="background:${randomColor(b.guest)}">${initials(b.guest)}</div>
          ${b.guest}
        </div>
      </td>
      <td>${b.room}</td>
      <td>${b.nights} nights</td>
      <td style="color:var(--text-primary);font-weight:500">${fmt(b.amount)}</td>
      <td style="color:var(--green)">${fmt(b.paid)}</td>
      <td>${badge(b.status)}</td>
    </tr>
  `).join('');
}

// ── Modals ─────────────────────────────────────────
function openModal(title, bodyHTML) {
  $('modal-title').textContent = title;
  $('modal-body').innerHTML = bodyHTML;
  $('modal-overlay').classList.add('open');
}
function closeModal() {
  $('modal-overlay').classList.remove('open');
}

function addRoomModal() {
  openModal('Add New Room', `
    <div class="form-row">
      <div class="form-group">
        <label>Room Number</label>
        <input type="text" id="f-room-num" placeholder="e.g. 305" />
      </div>
      <div class="form-group">
        <label>Floor</label>
        <input type="number" id="f-room-floor" placeholder="3" min="1" />
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Room Type</label>
        <select id="f-room-type">
          <option>Standard</option><option>Deluxe</option>
          <option>Suite</option><option>Penthouse</option>
        </select>
      </div>
      <div class="form-group">
        <label>Price / Night (₹)</label>
        <input type="number" id="f-room-price" placeholder="3500" />
      </div>
    </div>
    <div class="form-group">
      <label>Status</label>
      <select id="f-room-status">
        <option value="available">Available</option>
        <option value="maintenance">Maintenance</option>
      </select>
    </div>
    <div class="modal-actions">
      <button class="btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn-primary" onclick="submitRoom()">Add Room</button>
    </div>
  `);
}

async function submitRoom() {
  const num   = $('f-room-num').value.trim();
  const floor = $('f-room-floor').value;
  const type  = $('f-room-type').value;
  const price = parseInt($('f-room-price').value);
  const status= $('f-room-status').value;
  if (!num || !floor || !price) { showToast('Please fill all fields.', 'error'); return; }
  const room = await postData('rooms', { number:num, floor:+floor, type, price, status, guest:'' });
  state.rooms.push(room);
  renderRooms();
  closeModal();
  showToast(`Room ${num} added successfully!`);
}

function addBookingModal() {
  const guestOpts = state.guests.map(g=>`<option>${g.name}</option>`).join('');
  const roomOpts  = state.rooms.filter(r=>r.status==='available').map(r=>`<option>${r.number}</option>`).join('');
  openModal('New Booking', `
    <div class="form-group">
      <label>Guest</label>
      <select id="f-bk-guest"><option value="">-- Select Guest --</option>${guestOpts}</select>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Room</label>
        <select id="f-bk-room"><option value="">-- Select Room --</option>${roomOpts}</select>
      </div>
      <div class="form-group">
        <label>Room Type</label>
        <select id="f-bk-type">
          <option>Standard</option><option>Deluxe</option>
          <option>Suite</option><option>Penthouse</option>
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Check-In Date</label>
        <input type="date" id="f-bk-in" />
      </div>
      <div class="form-group">
        <label>Check-Out Date</label>
        <input type="date" id="f-bk-out" />
      </div>
    </div>
    <div class="form-group">
      <label>Amount (₹)</label>
      <input type="number" id="f-bk-amt" placeholder="e.g. 10500" />
    </div>
    <div class="modal-actions">
      <button class="btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn-primary" onclick="submitBooking()">Create Booking</button>
    </div>
  `);
}

async function submitBooking() {
  const guest   = $('f-bk-guest').value;
  const room    = $('f-bk-room').value;
  const type    = $('f-bk-type').value;
  const checkIn = $('f-bk-in').value;
  const checkOut= $('f-bk-out').value;
  const amount  = parseInt($('f-bk-amt').value);
  if (!guest || !room || !checkIn || !checkOut || !amount) {
    showToast('Please fill all fields.', 'error'); return;
  }
  const bk = await postData('bookings', { guestName:guest, room, type, checkIn, checkOut, amount, status:'confirmed' });
  state.bookings.unshift(bk);
  // Mark room as occupied
  const r = state.rooms.find(x=>x.number===room);
  if (r) { r.status='occupied'; r.guest=guest; }
  renderBookings();
  renderDashboard();
  renderRooms();
  closeModal();
  showToast(`Booking for ${guest} created!`);
}

function addGuestModal() {
  openModal('Add Guest', `
    <div class="form-row">
      <div class="form-group">
        <label>Full Name</label>
        <input type="text" id="f-g-name" placeholder="Arjun Mehta" />
      </div>
      <div class="form-group">
        <label>City</label>
        <input type="text" id="f-g-city" placeholder="Mumbai" />
      </div>
    </div>
    <div class="form-group">
      <label>Email</label>
      <input type="email" id="f-g-email" placeholder="arjun@email.com" />
    </div>
    <div class="form-group">
      <label>Phone</label>
      <input type="text" id="f-g-phone" placeholder="+91 98765 43210" />
    </div>
    <div class="modal-actions">
      <button class="btn-ghost" onclick="closeModal()">Cancel</button>
      <button class="btn-primary" onclick="submitGuest()">Add Guest</button>
    </div>
  `);
}

async function submitGuest() {
  const name  = $('f-g-name').value.trim();
  const email = $('f-g-email').value.trim();
  const phone = $('f-g-phone').value.trim();
  const city  = $('f-g-city').value.trim();
  if (!name || !email) { showToast('Name and email required.', 'error'); return; }
  const guest = await postData('guests', { name, email, phone, city, stays:0, totalSpent:0, avatar: randomColor(name) });
  state.guests.push(guest);
  renderGuests();
  closeModal();
  showToast(`Guest ${name} added!`);
}

async function deleteBooking(id) {
  if (!confirm('Delete this booking?')) return;
  await deleteData(`bookings/${id}`);
  state.bookings = state.bookings.filter(b => b._id !== id);
  renderBookings();
  renderDashboard();
  showToast('Booking deleted.', 'error');
}

// ── Navigation ─────────────────────────────────────
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  $(`page-${page}`).classList.add('active');
  document.querySelector(`[data-page="${page}"]`)?.classList.add('active');
  $('page-title').textContent = page.charAt(0).toUpperCase() + page.slice(1);

  // Lazy render
  if (page === 'dashboard') renderDashboard();
  if (page === 'rooms')     renderRooms();
  if (page === 'bookings')  renderBookings();
  if (page === 'guests')    renderGuests();
  if (page === 'staff')     renderStaff();
  if (page === 'billing')   renderBilling();

  // Close sidebar on mobile
  if (window.innerWidth < 900) $('sidebar').classList.remove('open');
}

// ── Date display ───────────────────────────────────
function setDate() {
  const now = new Date();
  $('today-date').textContent = now.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
}

// ── Event Listeners ────────────────────────────────
document.querySelectorAll('.nav-item[data-page]').forEach(el => {
  el.addEventListener('click', e => { e.preventDefault(); navigateTo(el.dataset.page); });
});

document.querySelectorAll('.btn-ghost[data-page]').forEach(el => {
  el.addEventListener('click', () => navigateTo(el.dataset.page));
});

$('menu-toggle').addEventListener('click', () => {
  $('sidebar').classList.toggle('open');
});

$('modal-close').addEventListener('click', closeModal);
$('modal-overlay').addEventListener('click', e => {
  if (e.target === $('modal-overlay')) closeModal();
});

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-page]');
  if (btn && !btn.classList.contains('nav-item')) navigateTo(btn.dataset.page);
});

$('add-room-btn')?.addEventListener('click', addRoomModal);
$('add-booking-btn')?.addEventListener('click', addBookingModal);
$('add-guest-btn')?.addEventListener('click', addGuestModal);

// Room filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    renderRooms(btn.dataset.filter);
  });
});

// Make functions global for onclick handlers
window.deleteBooking = deleteBooking;
window.submitRoom    = submitRoom;
window.submitBooking = submitBooking;
window.submitGuest   = submitGuest;
window.closeModal    = closeModal;

// ── Init ───────────────────────────────────────────
async function init() {
  setDate();
  await loadAll();
  renderDashboard();
}
init();