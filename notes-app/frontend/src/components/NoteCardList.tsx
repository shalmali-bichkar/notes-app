import {useAppSelector } from '../app/store.ts'
import NoteCard from './NoteCard.tsx'
// import { getAllDBNotes } from '../database/database.ts'
// import type {Note} from '../types.ts'
// import { addNote } from '@/features/noteSlice.ts'
import type {Note} from '../types.ts'
import {useNotes} from '../hooks/useNotes.ts';
import { useTags } from '@/hooks/useTags.ts';
// import type { RootState } from '../app/store.tsx'

// export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
// import{useSelector} from 'react-redux'
// import { TodoList } from 'ckeditor5'

function NoteCardList(){
    
    const {loading, error} = useNotes();
    const {loadingTag, errorTag} = useTags();
  // setDisplayedTags(allTags);
  
    if(loadingTag) console.log(loadingTag);
    if(errorTag) console.log(errorTag);
    
  
    
    // getAllDBNotes().then((notes) => {
    //     console.log(notes); 
    //     notes.forEach((note: Note)=>{
    //         dispatch(addNote(note))
    //     });
    // });
    
    const notes = useAppSelector((state)=> state.notes.notes)
    const tags = useAppSelector((state)=> state.tags.tags)

    if(loading) return <p>Loading notes...</p>
    if(error) return <p>{error}</p>
    // if (loadingTag) return <p>Loading...</p>;
    // if (errorTag) return <p>{error}</p>;
    return(
        <div className= "flex">
            {notes.map((note:Note)=>(
                <div key={note.id}>
                    <NoteCard
                        id = {note.id}
                        title = {note.title}
                        description = {note.description}
                        content = {note.content}
                        tags = {note.tags}
                                    
                    />
                </div>
            ))}
        
        </div>
            
    )

}

export default NoteCardList