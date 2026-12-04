import type { AppDispatch } from '../app/store';
import {useDispatch} from 'react-redux'
import {editNote, deleteNote} from '../features/noteSlice'

import  viewIcon from '../assets/viewIcon.svg'
import  editIcon from '../assets/editIcon.svg'
import  deleteIcon from '../assets/deleteIcon.svg'

import {useNavigate} from 'react-router-dom'
// import { removeDBNote } from '../database/database';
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
        const noteData = {noteId:id, noteTitle:title, noteContent: content, editable: true}
       
        navigate('/editor/s{id}',{state:{note:noteData}})
    }
     const view = ()=>{
        console.log('btn clicked')
        const noteData = {noteId:id, noteTitle:title, noteContent: content, editable: false}
        navigate('/editor/${id}',{state:{note:noteData}})
    }
    async function delNote(){
        // await removeDBNote(id);
        dispatch(deleteNote({id: id}));
        console.log("deleted");
    }   
    return(
        <div className="flex flex-col justify-between m-2 w-[240px] self-start overflow-hidden h-[280px] p-4 py-6 text-[16px] text-black bg-pink-200 shadow-xl rounded-lg" >
             <div className="w-full">
                <div className="text-[18px] pb-2">{title}</div>
                <div className="text-[16px]">{description}</div>
                
            </div>
            <div>
            <div className = "flex my-4">
                {tags?.map((tag,index)=>(
                    <div key={index} className="px-4 mx-1 py-1 text-xs bg-pink-300 rounded-full w-fit">
                        {tag}
                    </div>
                ))}
            </div>
            <div className ='flex w-full items-center justify-around' >
                <button onClick = {view} className = 'cursor-pointer'> 
                    <img className=" mx-3 [filter:invert(86%)_sepia(100%)_saturate(3949%)_hue-rotate(4deg)_brightness(56%)_contrast(75%)]" src={viewIcon} alt="product_image1" height={24} width={24}/>
                </button>   
                <button onClick = {edit} className = 'cursor-pointer'>
                    <img className=" mx-3 [filter:invert(86%)_sepia(100%)_saturate(3949%)_hue-rotate(4deg)_brightness(56%)_contrast(75%)]" src={editIcon} alt="product_image1" height={24} width={24}/>
                </button>
                <button onClick = {delNote} className = 'cursor-pointer'>
                    <img className=" mx-3 [filter:invert(86%)_sepia(100%)_saturate(3949%)_hue-rotate(4deg)_brightness(56%)_contrast(75%)]" src={deleteIcon} alt="product_image1" height={24} width={24}/>
                </button>
            </div>
            </div>
        </div>
    )
}