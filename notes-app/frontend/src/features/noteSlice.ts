import {createSlice, nanoid} from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Note, Tag,  } from '../types';

interface NoteState {
    notes: Note[];
}

const initialState: NoteState = {
    notes: []
};

export const noteSlice = createSlice({
    name: 'note',
    initialState,
    reducers:{
        addNote: (state, action: PayloadAction<{ id:string;title: string; description: string; content:string; tags : Tag[] }>)=>{
            const note = state.notes.find(t=>t.id === action.payload.id);
            if(!note){
                    const note = {
                    id : action.payload.id,
                    title: action.payload.title,
                    description: action.payload.description,
                    content: action.payload.content,
                    tags: action.payload.tags,
                }
                state.notes.push(note)
                console.log("note in noteslice add", note);
            }
            
            
        },
        editNote: (state,action: PayloadAction<{id:string; content:string}>)=>{
            const note = state.notes.find(t=>t.id === action.payload.id);
            if(note){
                console.log("nnote in note slice edit",note)

                note.content = action.payload.content
            }
        },
        deleteNote: (state,action: PayloadAction<{id:string}>)=>{
            state.notes = state.notes.filter((note)=>note.id !== action.payload.id)
            console.log("deleted slice")
        },
        addNoteTag: (state,action: PayloadAction<{id:string, tag:Tag}>)=>{
            const note = state.notes.find(n => n.id === action.payload.id);
            if(note){
                const exists = note.tags.some(t => t.id === action.payload.tag.id);
                if(!exists){
                    note.tags.push(action.payload.tag)
                } 
                // console.log("tag added in tagslice", action.payload.tag)
            }
        },
        
        deleteNoteTag: (state,action: PayloadAction<{id:string, tag:Tag}>)=>{
            const note = state.notes.find(t => t.id === action.payload.id);
            if(note){
                note.tags = note.tags.filter(tag => tag.id != action.payload.tag.id)
            }
        },

        addAndDeleteNoteTags: (state,action: PayloadAction<{id:string, addTags:Tag[], removeTags :Tag[]}>)=>{
            const {id, addTags, removeTags} = action.payload;
            const note = state.notes.find(n => n.id === id);
            if(note){
                note.tags = [
                    ...note.tags.filter(
                        tag => !removeTags.some(t=> t.id === tag.id)
                    ),
                    ...addTags.filter(
                        tag => !note.tags.some(t => t.id === tag.id)
                    )
                ]
                
                // console.log("tag added in tagslice", action.payload.tag)
            }
        },
        // addAndDeleteNoteTag: 
    }


})

export const{addNote} = noteSlice.actions
export const{editNote} = noteSlice.actions
export const{deleteNote} = noteSlice.actions
export const{addNoteTag} = noteSlice.actions
export const{deleteNoteTag} = noteSlice.actions
export const{addAndDeleteNoteTags} = noteSlice.actions

export default noteSlice.reducer