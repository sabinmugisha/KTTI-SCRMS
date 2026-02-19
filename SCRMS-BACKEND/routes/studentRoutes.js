const express = require('express');
const router = express.Router();
const db = require('../config/db');


router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM students');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});


router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM students WHERE student_id = ?', [req.params.id]);
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ error: err.message }); }
});


router.post('/', async (req, res) => {
    const { first_name, last_name, gender, date_of_birth, phone, email } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO students (first_name, last_name, gender, date_of_birth, phone, email) VALUES (?, ?, ?, ?, ?, ?)',
            [first_name, last_name, gender, date_of_birth, phone, email]
        );
        res.status(201).json({ id: result.insertId, message: "Student created" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});


router.put('/:id', async (req, res) => {
    const { first_name, last_name, gender, phone, email } = req.body;
    try {
        await db.query(
            'UPDATE students SET first_name=?, last_name=?, gender=?, phone=?, email=? WHERE student_id=?',
            [first_name, last_name, gender, phone, email, req.params.id]
        );
        res.json({ message: "Student updated" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});


router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM students WHERE student_id = ?', [req.params.id]);
        res.json({ message: "Student deleted" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;