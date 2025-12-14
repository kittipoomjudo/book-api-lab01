const express = require('express');

//เรียกใช้ ฟังก์ชั่น Router ใน express เก็บไว้ในตัวแปร router 
const router = express.Router();

// Middleware สำหรับ router นี้
router.use((req, res, next) => {
    console.log('User router middleware books');
    next();
});

// Routes
router.get('/', (req, res) => {
    res.json({ message: 'Get all books' });
});

router.get('/:id', (req, res) => {
    res.json({ message: `Get books ${req.params.id}` });
});

router.post('/', (req, res) => {
    res.json({ message: 'Create book' });
});

router.put('/:id', (req, res) => {
    res.json({ message: `Update book ${req.params.id}` });
});

router.delete('/:id', (req, res) => {
    res.json({ message: `Delete book ${req.params.id}` });
});

module.exports = router;
