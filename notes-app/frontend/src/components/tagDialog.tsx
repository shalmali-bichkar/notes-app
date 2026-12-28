import { Button } from "@/components/ui/button"
import {useEffect, useState} from 'react'
import type {Tag} from '../types'
import { TagBadge } from "./Tag"
import CreatableTagSelect from './CreatableTagSelect';
import { tagSlice } from "@/features/tagSlice"
import {useLocation} from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '../app/store'
import { useNotes } from '../hooks/useNotes';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"


type TagsDialogProps = {
    noteTags: Tag[];
    id:string
};

export function TagsDialog({noteTags,id}: TagsDialogProps) {
  const {loading, error, addDbNoteTag,deleteDbNoteTag, addAndDeleteDbNoteTags } = useNotes();
  const [search,setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedTags,setSelectedTags] = useState<Tag[]>([]);
  const [toBeDelTags, setToBeDelTags] = useState<Tag[]>([]);
  const allTags = useSelector((state: RootState) => state.tags.tags)
  // console.log(allTags)
  const add = async(tag:Tag) => {
    console.log("tag clicked")
    const data = await addDbNoteTag(tag,id);
    if (data) {
        console.log('Tag added', tag);
    }
  }
  const addTag = (tag:Tag) => {
    setToBeDelTags(prev =>
        prev.some(t => t.id === tag.id) ? prev : [...prev, tag]
    );
  }
   const delTag = (tag:Tag) => {
    setToBeDelTags(prev => prev.filter(t => t.id !== tag.id));
  }
  const remove = async(tag:Tag) => {
    console.log("tag clicked")
    const data = await deleteDbNoteTag(tag,id);
    if (data) {
        console.log('Tag dleted', tag);
    }
    console.log("added");
  }
  const addAndDeleteNoteTags = async () => {
    try {
        // await Promise.all([
        //     ...selectedTags.map(tag => add(tag)),
        //     ...toBeDelTags.map(tag => remove(tag))
        // ]);
      
        const data = await addAndDeleteDbNoteTags(selectedTags, toBeDelTags, id);
        if (data) {
            console.log('Tags added AND deleted');
        }
        setSelectedTags([]);
        setToBeDelTags([]);
        setOpen(false);
    } catch (error) {
        console.error("Failed to update note tags", error);
    }
  };
  const availableTags = allTags.filter(
    (tag) => {
      return !noteTags.some(t => t.id === tag.id)
    }
  )
  // setDisplayedTags(allTags);
  
  // const location = useLocation();
  // const{tags} = location.state || {}

  //setDisplayedTags(tags)
  
//   const filteredTags = allTags.filter((tag: Tag) =>
//     tag.name.toLowerCase().includes(search.toLowerCase())
// );
  return (
    
    <Dialog 
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) {
          setSelectedTags([]);
          setToBeDelTags([]);
        }
      }}
    >
        <DialogTrigger asChild>
          <button className=" bg-pink-100  h-[24px] w-[40px] rounded-full cursor-pointer " >
            +
          </button>
        </DialogTrigger>
      <DialogContent className="bg-gray-200 text-black border-none">
        <DialogHeader>
          <DialogTitle>Tags</DialogTitle>
          <div className="my-[8px] flex justify-center">
            {/* <SearchBar search = {search} setSearch = {setSearch} ></SearchBar> */}
            <CreatableTagSelect tags = {availableTags} allTags = {allTags} setTags = {setSelectedTags}/>
          </div>
          <DialogDescription>
            {/* This is a dialog with scrollable content. */}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-wrap items-start content-start gap-y-2 -mx-4 no-scrollbar max-h-[240px] overflow-y-auto overflow-x-hidden  px-4">
          {/* {Array.from({ length: 10 }).map((_, index) => (
            <p key={index} className="mb-4 leading-normal">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            
          ))} */}
          {/* {noteTags.map((tag:Tag)=>(
              <div key={tag.id} className="">
                {toBeDelTags.some(t=>t.id === tag.id)?(
                  <TagBadge id = {id} tag = {tag} onClick = {() => delTag(tag)}  icon= "add"  className = "bg-pink-400 w-fit w-max-[460px]"></TagBadge>

                ):(
                  <TagBadge id = {id} tag = {tag} onClick = {() => addTag(tag)}  icon= "r"  className = "bg-pink-300 w-fit w-max-[460px]"></TagBadge>
                )}
              </div>
          ))} */}
          {noteTags
            .filter((tag:Tag) => !toBeDelTags.some(t=> t.id === tag.id))
            .map(tag =>(
              <TagBadge id = {id} tag = {tag} onClick = {() => addTag(tag)}  icon= "remove"  className = "bg-pink-300 w-fit h-[28px] tracking-[0.04em]  text-[14px] items-center justify-between "></TagBadge>
            ))
          }
          {toBeDelTags.length > 0 && noteTags.length != toBeDelTags.length && (
            <div className = "flex mr-2 ml-1 text-gray-500 "><p>|</p></div>
          )}
          {toBeDelTags.map((tag:Tag) => (
            <TagBadge id = {id} tag = {tag} onClick = {() => delTag(tag)}  icon= "add"  className = "bg-gray-200  border-pink-400 border-2 w-fit w-max-[460px] items-center  tracking-[0.04em]  text-[14px] justify-between line-through decoration-gray-500 decoration-[2px]"></TagBadge>
  
          ))}
        </div>
       <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              
              <Button type ="submit" onClick = {addAndDeleteNoteTags}>Save</Button>
              
            </DialogFooter>
      
      </DialogContent>
    </Dialog>
    
  )
}
