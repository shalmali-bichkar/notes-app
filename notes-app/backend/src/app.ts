import express from 'express';
import cors from 'cors';
import notesRoutes from './routes/notesRoutes.js'
//mport { pool } from './config/db.js';
import tagsRoutes from './routes/tagRoutes.js'
const app = express();

app.use(cors());
app.use(express.json());

// app.get('/api/health', (req,res)=>{
//     res.status(200).json({
//         message: 'Backend is running'
//     })
// })

app.use('/api/notes', notesRoutes);
app.use('/api/tags', tagsRoutes);
export default app;