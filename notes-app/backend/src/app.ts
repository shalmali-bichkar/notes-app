import express from 'express';
import cors from 'cors';
import notesRoutes from './routes/notesRoutes.js'
//mport { pool } from './config/db.js';

const app = express();

app.use(cors());
app.use(express.json());

// app.get('/api/health', (req,res)=>{
//     res.status(200).json({
//         message: 'Backend is running'
//     })
// })

app.use('/api/notes', notesRoutes);

export default app;