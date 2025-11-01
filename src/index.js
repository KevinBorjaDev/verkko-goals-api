import express from "express";
import dotenv from "dotenv";
import { DBConnection } from "./config/db.js";
import goalRoutes from './routes/goal.routes.js'

dotenv.config()
const app = express();

app.use(express.json())

DBConnection();

app.use('/goals', goalRoutes)

// Test Route
app.get('/', (req, res) => {
  res.send('Test')
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('SERVIDOR LEVANTADO')
})