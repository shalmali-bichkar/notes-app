import {Request, Response} from 'express';
import { pool } from '../config/db.js';

export const getNotes = async (req: Request, res: Response) => {
    try {
        const result = await pool.query('SELECT * FROM notes');

        res.status(200).json({
            success: true,
            notes: result.rows
        })
    } catch (error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch users'
        })
    }
};

export const createNote = async(req:Request, res: Response) =>{
    try{
        const {title, description, content} = req.body;

        const result = await pool.query('INSERT INTO notes(title, description, content) VALUES($1, $2, $3) RETURNING *', 
            [title, description, content]
        ); //values are supplied seperately through array
        
        res.status(201).json({
            success: true,
            notes: result.rows[0]
        });
    }catch (error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to create note'
        })
    }
};

export const updateNote = async(req:Request, res: Response) =>{
    try{
        const {content} = req.body;
        const id = req.params.id;

        const result = await pool.query('UPDATE notes SET content = ($1) WHERE id = ($2) RETURNING *', 
            [content, id]
        );
        
        res.status(201).json({
            success: true,
            notes: result.rows[0]
        });
    }catch (error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to patch note'
        })
    }
}

export const deleteNote = async(req:Request, res: Response) =>{
    try{
        const id = req.params.id;

        const result = await pool.query('DELETE from notes WHERE id = ($1)', 
            [id]
        );

        res.status(200).json({
            success: true
        })

    }catch(error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete note'
        })
    }
}