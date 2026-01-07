require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

const articleRoutes = require('./routes/article');
app.use('/article', articleRoutes);

const userRoutes = require('./routes/userRoutes'); // tambahkan ini
app.use('/users', userRoutes); // dan ini

app.use('/uploads', express.static('uploads'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});