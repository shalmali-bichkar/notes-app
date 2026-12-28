import { Button } from "@/components/ui/button"
import {useState} from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {Link, NavLink} from 'react-router-dom'
import {useNavigate} from 'react-router-dom'
import { Label } from "@/components/ui/label"

import {nanoid} from '@reduxjs/toolkit'
import { useNotes } from '../hooks/useNotes';

export default function DialogDemo() {
  const[title, setTitle] = useState("")
  const[description, setDescription] = useState("")
  
  const navigate = useNavigate()
  const { loading, error, addDbNote } = useNotes();

  const addNoteHandler = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent page refresh


    const note_id = nanoid()
    console.log("generated id:", note_id)
    console.log("hyallo");
    const noteData = {noteId: note_id, noteContent: " ", editable:true}
    
    const newNote = await addDbNote({id:note_id, title: title,description: description, content : "", tags : []});
    if (newNote) {
      console.log('Note added!');
      console.log(newNote)
    }
    
    navigate(`/editor/${note_id}`,{state:{ note: noteData}})
    setDescription('')
    setTitle('')
  }
  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;
  
  // const addNoteHandler = (e: any) =>{
  //   console.log("hlo")
  //   console.log(title)
  //   e.preventDefault()
  //   const note_id = nanoid()
    
  //   const noteData = {noteId: note_id, noteContent: " ", editable:true}
  //   //dispatch(addNote({id:note_id, title: title,description: description}))
  //   //addDBNote({id:note_id, title: title,description: description, content : ""})
    
  //   navigate('/editor',{state:{ note: noteData}})
  //   setDescription('')
  //   setTitle('')
  // }

  
  return (
    <Dialog>
        <DialogTrigger asChild>
          <Button className="h-[50px] text-[20px] right-3 absolute bottom-0 mb-8 z-10 bg-pink-300 rounded-2xl" >
            Create new note
            <div className = "flex justify-center items-center  w-[36px] h-[36px] bg-amber-50 text-black rounded-full"> + </div>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit = {addNoteHandler}>
            <DialogHeader>
              <DialogTitle>New Note</DialogTitle>
              <DialogDescription>
                Create new new note to add.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Label htmlFor="name-1">Title</Label>
                <Input id="name-1" 
                name="name" 
                placeholder="Enter title" 
                value = {title}
                onChange = {(e)=>setTitle(e.target.value)}
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="username-1">Description</Label>
                <Input id="username-1" 
                  name="username" 
                  placeholder="enter description" 
                  value = {description} 
                  onChange = {(e)=>setDescription(e.target.value)} />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              
              <Button type ="submit">Create</Button>

              
              {/* 
              <nav>
              <Link to = "/editor" >
                <button type="submit">Create</button>

              </Link>
              </nav> */}
              
            </DialogFooter>
          </form>
      </DialogContent>
      
    </Dialog>
    
  )
}
