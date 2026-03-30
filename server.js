const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const connectMongo = require('./config/dbMongo');
connectMongo();

const app = express();
app.use(express.json());

// Routes
const mongoRoutes = require('./routes/mongoRoutes');
const mysqlRoutes = require('./routes/mysqlRoutes');

app.use('/api/mongo/products', mongoRoutes);
app.use('/api/mysql/products', mysqlRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
