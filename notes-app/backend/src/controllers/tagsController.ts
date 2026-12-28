import {Request, Response} from 'express';
import { pool } from '../config/db.js';
import { randomUUID } from 'node:crypto';
export const getTags = async (req: Request, res: Response) => {
    try {
        // const result = await pool.query('SELECT * FROM notes');
        const result = await pool.query('SELECt * FROM tags');
        res.status(200).json({
            success: true,
            tags: result.rows
        })
    } catch (error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch tags'
        })
    }
};

export const createTag = async(req:Request, res: Response) =>{
    try{
        const {name} = req.body;
        const id: string = randomUUID();
        const result = await pool.query('INSERT INTO tags(id,name) VALUES($1, $2) RETURNING *', 
            [id, name]
        ); //values are supplied seperately through array
        
        res.status(201).json({
            success: true,
            tag: result.rows[0]
        });
    }catch (error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to create tag'
        })
    }
};

export const updateTag = async(req:Request, res: Response) =>{
    try{
        const {name} = req.body;
        const id = req.params.id;
        const result = await pool.query('UPDATE tags SET name = ($1) WHERE id = ($2) RETURNING *', 
            [name, id]
        );
        
        res.status(201).json({
            success: true,
            notes: result.rows[0]
        });
    }catch (error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to patch tag'
        })
    }
}

export const deleteTag = async(req:Request, res: Response) =>{
    try{
        const id = req.params.id;

        const result = await pool.query('DELETE from tags WHERE id = ($1)', 
            [id]
        );

        res.status(200).json({
            success: true
        })

    }catch(error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete tag'
        })
    }
}

