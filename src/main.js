import express from 'express';
import { config  } from 'dotenv';
config();

import { connectDB } from './config/db.js';
import productRouter from "./router/product.route.js";
import errorHandler from "./utils/error-handler.js";

const app = express();
const PORT = +process.env.PORT;

app.use(express.json());
await connectDB();

app.use('/products', productRouter)

app.use(errorHandler)

app.listen(PORT, () => console.log('server running on port', PORT));