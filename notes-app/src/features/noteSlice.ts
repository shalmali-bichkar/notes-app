import {createSlice, nanoid} from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

const initialState = {
    
    notes:[{id:"1", title:"title", description:"description",content:"content"}]
}

export const noteSlice = createSlice({
    name: 'note',
    initialState,
    reducers:{
        addNote: (state, action: PayloadAction<{ id:string;title: string; description: string;  }>)=>{
            const note = state.notes.find(t=>t.id === action.payload.id);
            if(!note){
                    const note = {
                    id : action.payload.id,
                    title: action.payload.title,
                    description: action.payload.description,
                    content: "",
                }
                state.notes.push(note)
            }
            
            
        },
        editNote: (state,action: PayloadAction<{id:string; content:string}>)=>{
            const note = state.notes.find(t=>t.id === action.payload.id);
            if(note){
                note.content = action.payload.content
            }
        },
        deleteNote: (state,action: PayloadAction<{id:string}>)=>{
            state.notes = state.notes.filter((note)=>note.id !== action.payload.id)
            console.log("deleted slice")
        },
    }


})

export const{addNote} = noteSlice.actions
export const{editNote} = noteSlice.actions
export const{deleteNote} = noteSlice.actions
export default noteSlice.reducer