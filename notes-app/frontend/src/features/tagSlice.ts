import {createSlice, nanoid} from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Tag } from '../types';

interface TagState {
    tags: Tag[];
}

const initialState: TagState = {
    tags: []
};

export const tagSlice = createSlice({
    name: 'tag',
    initialState,
    reducers:{
        addTag: (state, action: PayloadAction<{ id:string;name: string; }>)=>{
            const tag = state.tags.find(t=>t.id === action.payload.id);
            if(!tag){
                    const tag = {
                    id : action.payload.id,
                    name: action.payload.name,
                }
                state.tags.push(tag)
            }    
        },
        
        // editNote: (state,action: PayloadAction<{id:string; content:string}>)=>{
        //     const note = state.notes.find(t=>t.id === action.payload.id);
        //     if(note){
        //         console.log("nnote in note slice edit",note)

        //         note.content = action.payload.content
        //     }
        // },
        // deleteNote: (state,action: PayloadAction<{id:string}>)=>{
        //     state.notes = state.notes.filter((note)=>note.id !== action.payload.id)
        //     console.log("deleted slice")
        // },
        
    }
})

export const{addTag} = tagSlice.actions
// export const{editNote} = noteSlice.actions
// export const{deleteNote} = noteSlice.actions
// export const{addTag} = noteSlice.actions
// export const{deleteTag} = noteSlice.actions

export default tagSlice.reducer