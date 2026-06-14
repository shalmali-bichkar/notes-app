import{useState, useEffect} from 'react'
import {useAppSelector } from '../app/store.ts'
import NoteCard from './NoteCard'
import { getAllDBNotes } from '../database/database.ts'
import type {Note} from '../types.ts'
import { addNote } from '@/features/noteSlice.ts'

import type { AppDispatch } from '../app/store';
import {useDispatch} from 'react-redux'
// import type { RootState } from '../app/store.tsx'

// export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
// import{useSelector} from 'react-redux'
// import { TodoList } from 'ckeditor5'

function NoteCardList(){
    const dispatch = useDispatch<AppDispatch>()
    
    
    // getAllDBNotes().then((notes) => {
    //     console.log(notes); 
    //     notes.forEach((note: Note)=>{
    //         dispatch(addNote(note))
    //     });
    // });
    
    const notes = useAppSelector((state)=> state.notes.notes)
    return(
        <div className= "flex">
            {notes.map((note)=>(
                <div key={note.id}>
                    <NoteCard
                        id = {note.id}
                        title = {note.title}
                        description = {note.description}
                        content = {note.content}
                        tags = {["hsvsd","lsdkjn"]}
                                    
                    />
                </div>
            ))}
        
        </div>
            
    )

}

export default NoteCardList