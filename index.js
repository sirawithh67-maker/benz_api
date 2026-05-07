const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// ข้อมูลรถยนต์
const benzCars = [
    {
        id: 1,
        model: 'Mercedes-AMG GT 63 S',
        class: 'AMG Performance',
        image: 'https://media.ed.edmunds-media.com/mercedes-benz/amg-gt/2021/oem/2021_mercedes-benz_amg-gt_4dr-hatchback_63-s_fq_oem_1_815.jpg',
        price: '14,990,000 THB'
    },
    {
        id: 2,
        model: 'Mercedes-Benz S 580 e',
        class: 'S-Class (Luxury)',
        image: 'https://media.ed.edmunds-media.com/mercedes-benz/s-class/2022/oem/2022_mercedes-benz_s-class_sedan_s-580-4matic_fq_oem_1_815.jpg',
        price: '7,280,000 THB'
    },
    {
        id: 3,
        model: 'Mercedes-Benz G 63 AMG',
        class: 'G-Class (Off-Road)',
        image: 'https://media.ed.edmunds-media.com/mercedes-benz/g-class/2021/oem/2021_mercedes-benz_g-class_suv_amg-g-63_fq_oem_1_815.jpg',
        price: '17,920,000 THB'
    },
    {
        id: 4,
        model: 'Mercedes-EQS 500',
        class: 'EQ (100% Electric)',
        image: 'https://media.ed.edmunds-media.com/mercedes-benz/eqs-sedan/2022/oem/2022_mercedes-benz_eqs-sedan_sedan_eqs-580-4matic_fq_oem_1_815.jpg',
        price: '7,900,000 THB'
    }
];

// Endpoint สำหรับดึงข้อมูลรถ
app.get('/api/cars', (req, res) => {
    res.status(200).json(benzCars);
});

// หน้าแรกของ API
app.get('/', (req, res) => {
    res.send('Welcome to Mercedes-Benz API');
});

// Export สำหรับ Vercel
module.exports = app;

// รันบนเครื่อง Local
if (process.env.NODE_ENV !== 'production') {
    app.listen(3333, () => console.log('Server running on port 3333'));
}