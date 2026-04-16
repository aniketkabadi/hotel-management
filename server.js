// =====================================================
// GRANDEUR HOTEL MANAGEMENT — server.js
// Node.js + Express + MongoDB (Mongoose)
// =====================================================

const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');
const dotenv     = require('dotenv');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.'));  // serve frontend files

// ── MongoDB Connection ─────────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/grandeur_hotel';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✦ MongoDB connected →', MONGO_URI))
  .catch(err => console.error('✗ MongoDB connection failed:', err.message));

// ── Schemas & Models ───────────────────────────────

// Room
const roomSchema = new mongoose.Schema({
  number:    { type: String, required: true, unique: true },
  type:      { type: String, enum: ['Standard','Deluxe','Suite','Penthouse'], default: 'Standard' },
  floor:     { type: Number, required: true },
  price:     { type: Number, required: true },
  status:    { type: String, enum: ['available','occupied','maintenance'], default: 'available' },
  guest:     { type: String, default: '' },
  amenities: [String],
}, { timestamps: true });

// Guest
const guestSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  email:       { type: String, required: true, unique: true },
  phone:       { type: String, default: '' },
  city:        { type: String, default: '' },
  idProof:     { type: String, default: '' },
  stays:       { type: Number, default: 0 },
  totalSpent:  { type: Number, default: 0 },
  avatar:      { type: String, default: '#c9a96e' },
}, { timestamps: true });

// Booking
const bookingSchema = new mongoose.Schema({
  guestName: { type: String, required: true },
  guestId:   { type: mongoose.Schema.Types.ObjectId, ref: 'Guest' },
  room:      { type: String, required: true },
  type:      { type: String, default: 'Standard' },
  checkIn:   { type: String, required: true },
  checkOut:  { type: String, required: true },
  amount:    { type: Number, required: true },
  status:    { type: String, enum: ['pending','confirmed','checked-in','checked-out','cancelled'], default: 'pending' },
  notes:     { type: String, default: '' },
}, { timestamps: true });

// Staff
const staffSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  role:    { type: String, required: true },
  dept:    { type: String, required: true },
  contact: { type: String, default: '' },
  since:   { type: String, default: '' },
  status:  { type: String, enum: ['active','on-leave','inactive'], default: 'active' },
}, { timestamps: true });

// Invoice
const invoiceSchema = new mongoose.Schema({
  inv:     { type: String, required: true, unique: true },
  guest:   { type: String, required: true },
  room:    { type: String, required: true },
  nights:  { type: Number, required: true },
  amount:  { type: Number, required: true },
  paid:    { type: Number, default: 0 },
  status:  { type: String, enum: ['paid','unpaid','partial'], default: 'unpaid' },
}, { timestamps: true });

const Room    = mongoose.model('Room',    roomSchema);
const Guest   = mongoose.model('Guest',   guestSchema);
const Booking = mongoose.model('Booking', bookingSchema);
const Staff   = mongoose.model('Staff',   staffSchema);
const Invoice = mongoose.model('Invoice', invoiceSchema);

// ── Helper: seed default data ──────────────────────
async function seedIfEmpty() {
  const count = await Room.countDocuments();
  if (count > 0) return;
  console.log('✦ Seeding initial data...');

  await Room.insertMany([
    { number:'101', type:'Deluxe',    floor:1, price:3500,  status:'occupied',    guest:'Arjun Mehta',  amenities:['AC','TV','WiFi'] },
    { number:'102', type:'Standard',  floor:1, price:2200,  status:'available',   guest:'',             amenities:['AC','TV'] },
    { number:'201', type:'Suite',     floor:2, price:8500,  status:'occupied',    guest:'Priya Sharma', amenities:['AC','TV','WiFi','Jacuzzi'] },
    { number:'301', type:'Penthouse', floor:3, price:15000, status:'occupied',    guest:'Rahul Verma',  amenities:['AC','TV','WiFi','Jacuzzi','Butler'] },
    { number:'401', type:'Deluxe',    floor:4, price:3500,  status:'available',   guest:'',             amenities:['AC','TV','WiFi'] },
    { number:'501', type:'Standard',  floor:5, price:2200,  status:'maintenance', guest:'',             amenities:['AC','TV'] },
  ]);

  await Guest.insertMany([
    { name:'Arjun Mehta',  email:'arjun@email.com',  phone:'+91 98765 43210', city:'Mumbai',    stays:4, totalSpent:42000 },
    { name:'Priya Sharma', email:'priya@email.com',  phone:'+91 97654 32109', city:'Delhi',     stays:2, totalSpent:28000 },
    { name:'Rahul Verma',  email:'rahul@email.com',  phone:'+91 96543 21098', city:'Bangalore', stays:6, totalSpent:95000 },
  ]);

  await Booking.insertMany([
    { guestName:'Arjun Mehta',  room:'101', type:'Deluxe',    checkIn:'2025-05-01', checkOut:'2025-05-04', amount:10500, status:'confirmed' },
    { guestName:'Priya Sharma', room:'201', type:'Suite',     checkIn:'2025-05-02', checkOut:'2025-05-05', amount:25500, status:'checked-in' },
    { guestName:'Rahul Verma',  room:'301', type:'Penthouse', checkIn:'2025-04-28', checkOut:'2025-05-03', amount:75000, status:'checked-in' },
  ]);

  console.log('✦ Seed complete.');
}

// ── ROOMS Routes ───────────────────────────────────
app.get('/api/rooms', async (req, res) => {
  try {
    const rooms = await Room.find().sort({ number: 1 });
    res.json(rooms);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/rooms/:id', async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ error: 'Room not found' });
    res.json(room);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/rooms', async (req, res) => {
  try {
    const room = new Room(req.body);
    await room.save();
    res.status(201).json(room);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.put('/api/rooms/:id', async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!room) return res.status(404).json({ error: 'Room not found' });
    res.json(room);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/rooms/:id', async (req, res) => {
  try {
    await Room.findByIdAndDelete(req.params.id);
    res.json({ message: 'Room deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── GUESTS Routes ──────────────────────────────────
app.get('/api/guests', async (req, res) => {
  try {
    const guests = await Guest.find().sort({ createdAt: -1 });
    res.json(guests);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/guests', async (req, res) => {
  try {
    const guest = new Guest(req.body);
    await guest.save();
    res.status(201).json(guest);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.put('/api/guests/:id', async (req, res) => {
  try {
    const guest = await Guest.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!guest) return res.status(404).json({ error: 'Guest not found' });
    res.json(guest);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/guests/:id', async (req, res) => {
  try {
    await Guest.findByIdAndDelete(req.params.id);
    res.json({ message: 'Guest deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── BOOKINGS Routes ────────────────────────────────
app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();

    // Update room status to occupied
    await Room.findOneAndUpdate(
      { number: req.body.room },
      { status: 'occupied', guest: req.body.guestName }
    );

    // Update guest stay count
    await Guest.findOneAndUpdate(
      { name: req.body.guestName },
      { $inc: { stays: 1, totalSpent: req.body.amount } }
    );

    res.status(201).json(booking);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.put('/api/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    // If checked out, free the room
    if (req.body.status === 'checked-out') {
      await Room.findOneAndUpdate(
        { number: booking.room },
        { status: 'available', guest: '' }
      );
    }

    res.json(booking);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (booking) {
      await Room.findOneAndUpdate(
        { number: booking.room },
        { status: 'available', guest: '' }
      );
    }
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── STAFF Routes ───────────────────────────────────
app.get('/api/staff', async (req, res) => {
  try {
    const staff = await Staff.find().sort({ name: 1 });
    res.json(staff);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/staff', async (req, res) => {
  try {
    const member = new Staff(req.body);
    await member.save();
    res.status(201).json(member);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// ── INVOICES Routes ────────────────────────────────
app.get('/api/invoices', async (req, res) => {
  try {
    const invoices = await Invoice.find().sort({ createdAt: -1 });
    res.json(invoices);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/invoices', async (req, res) => {
  try {
    const invoice = new Invoice(req.body);
    await invoice.save();
    res.status(201).json(invoice);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// ── Dashboard Stats Route ──────────────────────────
app.get('/api/stats', async (req, res) => {
  try {
    const [totalRooms, occupiedRooms, activeBookings, totalGuests] = await Promise.all([
      Room.countDocuments(),
      Room.countDocuments({ status: 'occupied' }),
      Booking.countDocuments({ status: { $in: ['confirmed','checked-in'] } }),
      Guest.countDocuments(),
    ]);
    const revenue = await Booking.aggregate([
      { $match: { status: { $in: ['confirmed','checked-in','checked-out'] } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    res.json({
      totalRooms, occupiedRooms, availableRooms: totalRooms - occupiedRooms,
      activeBookings, totalGuests,
      revenue: revenue[0]?.total || 0
    });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Start Server ───────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  console.log(`\n  ✦ Grandeur Hotel Management`);
  console.log(`  ✦ Server running → http://localhost:${PORT}`);
  console.log(`  ✦ MongoDB       → ${MONGO_URI}\n`);
  await seedIfEmpty();
});

module.exports = app;