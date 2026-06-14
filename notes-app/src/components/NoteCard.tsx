import type { AppDispatch } from '../app/store';
import {useDispatch} from 'react-redux'
import {editNote, deleteNote} from '../features/noteSlice'

import {useNavigate} from 'react-router-dom'
import { removeDBNote } from '../database/database';
type ICardProps = {
    id: string,
    title: string,
    description: string,
    content: string,
    tags:string[]
}
export default function NoteCard({
    id,
    title,
    description,
    content,
    tags
}: ICardProps){
    const navigate = useNavigate()
    const dispatch = useDispatch<AppDispatch>()
    const edit = ()=>{
        console.log('btn clicked')
        const noteData = {noteId:id, noteContent: content, editable: true}
        navigate('/editor',{state:{note:noteData}})
    }
     const view = ()=>{
        console.log('btn clicked')
        const noteData = {noteId:id, noteContent: content, editable: false}
        navigate('/editor',{state:{note:noteData}})
    }
    async function delNote(){
        await removeDBNote(id);
        dispatch(deleteNote({id: id}));
        console.log("deleted");
    }   
    return(
        <div className=" m-2 flex-col w-[250px] self-start overflow-hidden h-[300px] p-2 text-[16px] text-black bg-pink-200 shadow-xl rounded-lg" >
            <div className="text-[20px] pb-2">{title}</div>
            <div>{description}</div>
            <div>{content}</div>
            <button onClick = {view} className = 'bg-amber-300'> View</button>
            <button onClick = {edit} className = 'bg-amber-300'> Edit</button>
            <button onClick = {delNote} className = 'bg-amber-300'> Delete</button>
        </div>
    )
}