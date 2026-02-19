const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
    // Join query to show student and course names instead of just IDs
    const sql = `
        SELECT e.*, s.first_name, s.last_name, c.course_name 
        FROM enrollments e
        JOIN students s ON e.student_id = s.student_id
        JOIN courses c ON e.course_id = c.course_id
    `;
    const [rows] = await db.query(sql);
    res.json(rows);
});

router.post('/', async (req, res) => {
    const { student_id, course_id, enrollment_date, payment_status } = req.body;
    await db.query('INSERT INTO enrollments (student_id, course_id, enrollment_date, payment_status) VALUES (?, ?, ?, ?)', 
    [student_id, course_id, enrollment_date, payment_status]);
    res.json({ message: "Enrollment successful" });
});

router.delete('/:id', async (req, res) => {
    await db.query('DELETE FROM enrollments WHERE enrollment_id = ?', [req.params.id]);
    res.json({ message: "Enrollment cancelled" });
});

module.exports = router;