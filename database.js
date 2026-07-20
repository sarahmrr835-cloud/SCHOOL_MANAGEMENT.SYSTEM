const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./school.db');

db.serialize(() => {
    // 1. Users Table (For login permissions)
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT CHECK(role IN ('admin', 'teacher', 'student')) NOT NULL
    )`);

    // 2. Students Table
    db.run(`CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        grade TEXT NOT NULL
    )`);

    // 3. Faculty/Teachers Table
    db.run(`CREATE TABLE IF NOT EXISTS faculty (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        department TEXT NOT NULL
    )`);

    // 4. Attendance Table
    db.run(`CREATE TABLE IF NOT EXISTS attendance (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER,
        date TEXT NOT NULL,
        status TEXT CHECK(status IN ('Present', 'Absent')) NOT NULL,
        FOREIGN KEY(student_id) REFERENCES students(id)
    )`);

    // 5. Results Table
    db.run(`CREATE TABLE IF NOT EXISTS results (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER,
        subject TEXT NOT NULL,
        marks REAL NOT NULL,
        FOREIGN KEY(student_id) REFERENCES students(id)
    )`);

    // Insert Default Accounts for Testing (Username: admin/teacher/student | Password: 123)
    db.run(`INSERT OR IGNORE INTO users (username, password, role) VALUES 
        ('admin', '123', 'admin'),
        ('teacher', '123', 'teacher'),
        ('student', '123', 'student')`);
});

module.exports = db;
