const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', async (req, res) => {
    const [rows] = await db.query('SELECT * FROM courses');
    res.json(rows);
});

router.post('/', async (req, res) => {
    const { course_name, department, duration, fee, status } = req.body;
    await db.query('INSERT INTO courses (course_name, department, duration, fee, status) VALUES (?, ?, ?, ?, ?)', 
    [course_name, department, duration, fee, status]);
    res.json({ message: "Course added" });
});

router.put('/:id', async (req, res) => {
    const { course_name, department, duration, fee, status } = req.body;
    await db.query('UPDATE courses SET course_name=?, department=?, duration=?, fee=?, status=? WHERE course_id=?', 
    [course_name, department, duration, fee, status, req.params.id]);
    res.json({ message: "Course updated" });
});

router.delete('/:id', async (req, res) => {
    await db.query('DELETE FROM courses WHERE course_id = ?', [req.params.id]);
    res.json({ message: "Course deleted" });
});

module.exports = router;