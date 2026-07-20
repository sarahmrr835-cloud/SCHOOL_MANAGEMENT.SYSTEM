const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Server HTML route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// LOGIN ENDPOINT
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    db.get(`SELECT role FROM users WHERE username = ? AND password = ?`, [username, password], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(401).json({ error: "Invalid credentials" });
        res.json({ success: true, role: row.role });
    });
});

// REGISTRATION: Add Student
app.post('/api/students', (req, res) => {
    const { name, email, grade } = req.body;
    db.run(`INSERT INTO students (name, email, grade) VALUES (?, ?, ?)`, [name, email, grade], function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ id: this.lastID });
    });
});

// REGISTRATION: Add Faculty
app.post('/api/faculty', (req, res) => {
    const { name, email, department } = req.body;
    db.run(`INSERT INTO faculty (name, email, department) VALUES (?, ?, ?)`, [name, email, department], function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ id: this.lastID });
    });
});

// ATTENDANCE: Submit
app.post('/api/attendance', (req, res) => {
    const { student_id, date, status } = req.body;
    db.run(`INSERT INTO attendance (student_id, date, status) VALUES (?, ?, ?)`, [student_id, date, status], function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ id: this.lastID });
    });
});

// RESULTS: Submit Marks
app.post('/api/results', (req, res) => {
    const { student_id, subject, marks } = req.body;
    db.run(`INSERT INTO results (student_id, subject, marks) VALUES (?, ?, ?)`, [student_id, subject, marks], function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ id: this.lastID });
    });
});

// DASHBOARD DATA FETCH
app.get('/api/dashboard', (req, res) => {
    const data = {};
    db.get("SELECT COUNT(*) as count FROM students", [], (e, r1) => {
        data.totalStudents = r1 ? r1.count : 0;
        db.get("SELECT COUNT(*) as count FROM faculty", [], (e, r2) => {
            data.totalFaculty = r2 ? r2.count : 0;
            db.all("SELECT s.name, r.subject, r.marks FROM results r JOIN students s ON r.student_id = s.id", [], (e, r3) => {
                data.results = r3 || [];
                db.all("SELECT s.name, a.date, a.status FROM attendance a JOIN students s ON a.student_id = s.id", [], (e, r4) => {
                    data.attendance = r4 || [];
                    res.json(data);
                });
            });
        });
    });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

module.exports = app;
