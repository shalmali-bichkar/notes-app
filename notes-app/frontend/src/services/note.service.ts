import type{Note,CreateDbNote, AddNoteTagResponse,DeleteNoteTagResponse, updateDbNote, deleteDbNote, NotesResponse, DeleteNoteResponse, CreateUpdateNotesResponse, Tag, AddAndDeleteNoteTagResponse} from '../types';

const BASE_URL = `${import.meta.env.VITE_API_URL}/api/notes`;
const BASE_URL_TAGS = `${import.meta.env.VITE_API_URL}/api/tags`;

export const noteService = {
    getAll: async (): Promise<NotesResponse> => {
        const response = await fetch(BASE_URL);
        // const data: NotesResponse = await response.json();

        // console.log("Fetched notes:", data.notes);

        // console.log(data.notes);
        if(!response.ok){
             throw new Error('Failed to fetch notes');
        }
        return response.json();
    },

    create: async(note: CreateDbNote): Promise<CreateUpdateNotesResponse> => {
        const response = await fetch(BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(note)
        });
        if(!response.ok){
            throw new Error('Failed to create note');
        }
        return response.json();
    },

    update: async(note: updateDbNote): Promise<CreateUpdateNotesResponse> => {
        const response = await fetch(`${BASE_URL}/${note.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({content: note.content}) //imp(needs to be set as object)
        });
        if(!response.ok){
            throw new Error('Failed to update note');
        }
        return response.json();
    },
    deleteNote: async(note: deleteDbNote): Promise<DeleteNoteResponse> =>{
        console.log(note.id)
        const  response = await fetch(`${BASE_URL}/${note.id}`,{
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'                
            }
        })
        if(!response.ok){
            throw new Error('Failed to delete note');
        }
        return response.json();
    },
    addNoteTag: async(tag: Tag, noteId: string): Promise<AddNoteTagResponse> =>{
        const  response = await fetch(`${BASE_URL}/${noteId}/${tag.id}`,{
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'                
            }
        })
        if(!response.ok){
            throw new Error('Failed to update note tags');
        }
        return response.json();
    },
    deleteNoteTag: async(tag: Tag, noteId: string): Promise<DeleteNoteTagResponse> =>{
        const  response = await fetch(`${BASE_URL}/${noteId}/${tag.id}`,{
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'                
            }
        })
        if(!response.ok){
            throw new Error('Failed to delete note tags');
        }
        return response.json();
    },
    addAndDeleteNoteTags: async(addTags: Tag[], removeTags: Tag[], noteId: string): Promise<AddAndDeleteNoteTagResponse> =>{
        const  response = await fetch(`${BASE_URL}/${noteId}/tags`,{
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'                
            },
            body: JSON.stringify({
                addTags: addTags.map(tag =>tag.id),
                removeTags:removeTags.map(tag => tag.id)
            })
        })
        if(!response.ok){
            console.log(response)
            throw new Error('Failed to update note tags');
        }
        return response.json();
    },

}   