import {Request, Response} from 'express';
import { pool } from '../config/db.js';
import { randomUUID } from 'node:crypto';

const isValidId = (id: string) => {
    return typeof id === "string" && id.trim().length > 0;
};

export const getNotes = async (req: Request, res: Response) => {
    try {
        // const result = await pool.query('SELECT * FROM notes');
        const result = await pool.query(`
            SELECT 
                n.id,
                n.title,
                n.description,
                n.content,
                COALESCE(
                    JSON_AGG(
                        JSON_BUILD_OBJECT(
                            'id', t.id,
                            'name', t.name
                        )
                    ) FILTER (WHERE t.id IS NOT NULL),
                    '[]'::json
                ) AS tags
            FROM notes AS n
            LEFT JOIN notes_tags AS tn ON n.id = tn.note_id
            LEFT JOIN tags AS t ON t.id = tn.tag_id
            GROUP BY n.id, n.title, n.description, n.content;
        `);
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
    const id: string = randomUUID();
    const {title, description, content} = req.body;

    try{

        if(typeof title !== "string" || !title.trim()){
            return res.status(400).json({
                success:false,
                message: "Valid title required"
            })
        }
        const result = await pool.query('INSERT INTO notes(id,title, description, content) VALUES($1, $2, $3, $4) RETURNING *', 
            [id,title.trim(), description, content]
        ); //values are supplied seperately through array
        
        res.status(201).json({
            success: true,
            note:{
                ...result.rows[0],
                tags: []
            }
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
    const {content} = req.body;
    const id = req.params.id;

    
    if (typeof id !== "string" || !isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid note ID"
        });
    }

    try{
        
        console.log("update notes content", content);
        console.log("update notes id", id);
        const result = await pool.query('UPDATE notes SET content = ($1) WHERE id = ($2) RETURNING *', 
            [content, id]
        );
        
        res.status(201).json({
            success: true,
            note: result.rows[0]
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
    const id = req.params.id;

    if (typeof id !== "string" || !isValidId(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid note ID"
        });
    }

    const client = await pool.connect();

    try{
        console.log(id);

        // const result = await pool.query('DELETE from notes WHERE id = ($1)', 
        //     [id]
        // );
        await client.query("BEGIN");

        await client.query(
            `DELETE FROM notes_tags WHERE note_id = $1`,
            [id]
        );

        const result = await client.query(
            `DELETE FROM notes WHERE id = $1 RETURNING *`,
            [id]
        );

        await client.query("COMMIT");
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

export const updateNoteTag = async(req: Request, res: Response) =>{
    try{
        const note_id = req.params.noteId;
        const tag_id = req.params.tagId;

        const result = await pool.query('insert into notes_tags(note_id,tag_id) values ($1,$2)', [note_id,tag_id])

        res.status(200).json({
            success: true,
            tag:result.rows[0]
        })
    }catch(error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to edit note tags'
        })
    }
}

export const deleteNoteTag = async(req:Request, res: Response) =>{
    try{
        const note_id = req.params.noteId;
        const tag_id = req.params.tagId;

        const result = await pool.query('DELETE from notes_tags WHERE note_id = ($1) and tag_id = ($2)', 
            [note_id,tag_id]
        );

        res.status(200).json({
            success: true
        })

    }catch(error){
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete note tag'
        })
    }
}
export const updateAndDeleteNoteTags = async(req:Request, res:Response) => {

    const noteId = req.params.noteId;
    const {addTags = [], removeTags =[]} = req.body;

    const client = await pool.connect();

    try{
        
        await client.query("BEGIN");

        await client.query(`DELETE FROM notes_tags WHERE note_id = $1 AND tag_id = ANY($2::text[])`, [noteId, removeTags])
        await client.query(`INSERT INTO notes_tags(note_id,tag_id) SELECT $1, unnest($2::text[]) ON CONFLICT DO NOTHING`, [noteId, addTags]);

        const added = await client.query(
            `SELECT id, name FROM tags WHERE id = ANY($1::text[])`,
            [addTags]
        );

        const removed = await client.query(
            `SELECT id, name FROM tags WHERE id = ANY($1::text[])`,
            [removeTags]
        );
        await client.query("COMMIT");

        res.json({
            success: true,
            data: {
                addedTags: added.rows,
                removedTags: removed.rows
            }
        });
    
    }catch(error){
        console.error(error);
        await client.query("ROLLBACK");
        res.status(500).json({
            noteId: noteId,
            addTags: addTags,
            removeTags: removeTags,
            success: false,
            message: 'Failed to update ad delete tags'
        })
    }finally{
        client.release()
    }
}