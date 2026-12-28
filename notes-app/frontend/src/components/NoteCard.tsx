
import  viewIcon from '../assets/viewIcon.svg'
import  editIcon from '../assets/editIcon.svg'
import  deleteIcon from '../assets/deleteIcon.svg'
import { useNotes } from '../hooks/useNotes';
import { TagsDialog } from './tagDialog'
import type {Tag} from '../types'
import {TagBadge} from './Tag.tsx'

import {useNavigate} from 'react-router-dom'
type ICardProps = {
    id: string,
    title: string,
    description: string,
    content: string,
    tags:Tag[]
}
export default function NoteCard({
    id,
    title,
    description,
    content,
    tags
}: ICardProps){
    const navigate = useNavigate()
    const { loading, error, deleteDbNote } = useNotes();
    
    const edit = ()=>{
        console.log('btn clicked')
        const noteData = {noteId:id, noteTitle:title, noteContent: content, editable: true}
        console.log("note data in notecard", noteData)
        navigate(`/editor/${id}`,{state:{note:noteData}})
    }
    const view = ()=>{
        console.log('btn clicked')
        const noteData = {noteId:id, noteTitle:title, noteContent: content, editable: false}
        navigate('/editor/${id}',{state:{note:noteData}})
    }
    const delNote = async() =>{
        const data = await deleteDbNote({id: id});
        if (data) {
            console.log('Note deleted');
        }
        console.log("deleted");
    }   
    if (loading) return <p>Loading...</p>;

    if (error) return <p>{error}</p>;
    return(
        <div className="flex flex-col justify-between m-2 w-[240px] self-start overflow-hidden h-[280px] p-4 py-6 text-[16px] text-black bg-pink-200 shadow-xl rounded-lg" >
             <div className="w-full">
                <div className="text-[18px] pb-2 line-clamp-1">{title}</div>
                <div className="text-[16px] whitespace-normal break-words line-clamp-5">{description}</div>
                
            </div>
            <div>
            <div className = "flex my-4 space justify-center">
                <div className = "flex flex-nowrap gap-2 overflow-hidden w-full">
                {tags?.map((tag,index)=>(
                    <div>
                        <TagBadge tag = {tag} id ={id} icon = {null} className = "w-[66px] truncate"></TagBadge>
                    </div>
            
                
                ))}
                </div>
            
                <div><TagsDialog
                 noteTags={tags}
                 id = {id}
                ></TagsDialog></div>

            </div>
            <div className ='flex w-full items-center justify-around' >
                <button onClick = {view} className = 'cursor-pointer'> 
                    <img className=" mx-3 [filter:invert(86%)_sepia(100%)_saturate(3949%)_hue-rotate(4deg)_brightness(56%)_contrast(75%)]" src={viewIcon} alt="product_image1" height={22} width={22}/>
                </button>   
                <button onClick = {edit} className = 'cursor-pointer'>
                    <img className=" mx-3 [filter:invert(86%)_sepia(100%)_saturate(3949%)_hue-rotate(4deg)_brightness(56%)_contrast(75%)]" src={editIcon} alt="product_image1" height={22} width={22}/>
                </button>
                <button onClick = {delNote} className = 'cursor-pointer'>
                    <img className=" mx-3 [filter:invert(86%)_sepia(100%)_saturate(3949%)_hue-rotate(4deg)_brightness(56%)_contrast(75%)]" src={deleteIcon} alt="product_image1" height={22} width={22}/>
                </button>
                
            </div>
            </div>
        </div>
    )
}