import { useState, useEffect } from 'react';
import {noteService} from '../services/note.service'

import type{Note} from '../types';

export function useNotes(){
    const [notes,setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string|null>(null);

    //GET
    const fetchNotes = async ()=> {
        try{
            setLoading(true);
            setError(null);

            const data = await noteService.getAll();
            setNotes(data);
        }catch(err){
            setError(err instanceof Error? err.message : 'Error fetching notes');
        }finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    return {
        notes,
        loading, 
        error,
        fetchNotes
    }
}