import { useState, useEffect, useCallback } from 'react';
import {noteService} from '../services/note.service'

import type{Note, updateDbNote, deleteDbNote, Tag, CreateDbNote} from '../types';
import type { AppDispatch } from '../app/store.ts';
import {useDispatch} from 'react-redux'
import {addNote, editNote, deleteNote, addNoteTag, deleteNoteTag, addAndDeleteNoteTags} from '../features/noteSlice'
export function useNotes(){
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string|null>(null);

    const dispatch = useDispatch<AppDispatch>()
    
    //GET
    const fetchNotes = useCallback(async ()=> {
        try{
            setLoading(true);
            setError(null);

            const data = await noteService.getAll();
            data.notes.forEach((note: Note)=>{
                dispatch(addNote(note))
            });
        }catch(err){
            setError(err instanceof Error? err.message : 'Error fetching notes');
        }finally{
            setLoading(false);
        }
    },[dispatch]);

    //POST
    const addDbNote = async(note: CreateDbNote) => {
        try{
            setError(null);

            const addNoteData = await noteService.create(note);
            console.log("NOTE DYATAAA", addNoteData);

            dispatch(addNote(addNoteData.note))
            return addNoteData;
        }  catch(err){
            setError(err instanceof Error? err.message : 'Error fetching notes')
            return null;
        }
    }

    //PUT
    const updateDbNote = async(note: updateDbNote) => {
        try{
            setError(null);
            const updatedNotedata = await noteService.update(note);
            dispatch(editNote(updatedNotedata.note))

            return updatedNotedata;
        }catch(err){
            setError(err instanceof Error? err.message : 'Error fetching notes')
            return null;
        }
    }
    const deleteDbNote = async(note: deleteDbNote) => {
        try{
            setError(null);
            const deleteNoteData = await noteService.deleteNote(note);
            dispatch(deleteNote({id:note.id}));

            return deleteNoteData;
        }catch(err) {
            setError(err instanceof Error? err.message : 'Error deleting note')
            return null;
        }
    }

    const addDbNoteTag = async(tag: Tag, noteId: string) => {
        try{
            setError(null);

            const addNoteTagData = await noteService.addNoteTag(tag, noteId);

            dispatch(addNoteTag({id: noteId, tag:addNoteTagData.tag}))
            return addNoteTagData;
        }  catch(err){
            setError(err instanceof Error? err.message : 'Error updating note tags')
            return null;
        }
    }

     const deleteDbNoteTag = async(tag: Tag, noteId: string) => {
        try{
            setError(null);

            const deleteNoteTagData = await noteService.deleteNoteTag(tag, noteId);

            dispatch(deleteNoteTag({id: noteId, tag:tag}))
            return deleteNoteTagData;
        }  catch(err){
            setError(err instanceof Error? err.message : 'Error updating note tags')
            return null;
        }
    }

    const addAndDeleteDbNoteTags = async(addTags: Tag[], deleteTags: Tag[], noteId: string) => {
        try{
            setError(null);

            const addNoteTagData = await noteService.addAndDeleteNoteTags(addTags, deleteTags, noteId);
            
            console.log(addNoteTagData.data.addedTags)
            console.log(addNoteTagData.data.removedTags)

            dispatch(addAndDeleteNoteTags({id: noteId, addTags: addNoteTagData.data.addedTags, removeTags:addNoteTagData.data.removedTags}))

            // dispatch(addNoteTag({id: noteId, tag:tag}))
            return addNoteTagData;
        }  catch(err){
            setError(err instanceof Error? err.message : 'Error updating note tags')
            return null;
        }
    }

    useEffect(() => {
        fetchNotes();
    }, [fetchNotes]);

    return {
        loading, 
        error,
        fetchNotes,
        addDbNote,
        updateDbNote,
        deleteDbNote,
        addDbNoteTag,
        deleteDbNoteTag,
        addAndDeleteDbNoteTags
    }

    
}