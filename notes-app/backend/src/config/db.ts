import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

pool.on('error',(err)=>{ //manages multiple database connections so you don't have to establish a new connection every time an API request arrives.
    console.error('Unexpected database error', err);
})