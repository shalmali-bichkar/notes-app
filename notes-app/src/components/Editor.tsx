import React, { useState, useEffect, useRef } from 'react';

import { CKEditor } from '@ckeditor/ckeditor5-react';
import {Link, NavLink, useLocation} from 'react-router-dom'
import {useDispatch} from 'react-redux'
import {editNote} from '../features/noteSlice'
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import type { AppDispatch } from '../app/store';
// import { editDBNote } from '../database/database.ts';
import './editor.css';
import  icon from '../assets/icon.png'


function Editor() {
    const location = useLocation();
    const{note} = location.state || {}
    
    const [data, setData] = useState<string>(note.noteContent);
    const [allowEdit, setAllowEdit] = useState<boolean>(note.editable);
    const dispatch = useDispatch<AppDispatch>()
    const editorRef = useRef<any>(null);

    console.log("ineditor")
    console.log(note.noteTitle)
    function convertToPlain(html : string){
      var tempDivElement = document.createElement("div");
      tempDivElement.innerHTML = html;
      return tempDivElement.textContent || tempDivElement.innerText || "";
    }
    // const html_comp= (<p>`${note.content}`</p>)
    // const comp_str = convertToPlain(html_comp)
    async function updateNote(id:string, newContent: string){
      editDBNote(id,newContent);
      console.log("database note edited")
    }
    const submitNote = () =>{
        console.log(data)
        console.log("done");
        const temp = convertToPlain(data);
        setData(temp)
        console.log(temp)
        // console.log(note.noteTitle)
        updateNote(note.noteId, temp)
        dispatch(editNote({id: note.noteId,content: temp}))
    
        
    }
    const onChangeData = (event: any, editor: any) => {
      setData(editor.getData());
      
    };
   

  //    useEffect(() => {
  //   return () => {
  //     if (editorRef.current) {
  //       editorRef.current.destroy()
  //         .then(() => {
  //           editorRef.current = null;
  //           console.log('CKEditor instance destroyed on unmount');
  //         })
  //         .catch((error: any) => {
  //           console.error('Error destroying CKEditor instance:', error);
  //         });
  //     }
  //   };
  // }, []);
    return (
        <div className="text-black h-full flex flex-col">
            <div className = "relative flex items-center justify-between h-[50px]">
              <div className = "flex items-center">
                <nav>
                  <Link to = "/">
                    <img className="rounded-full ml-3 mr-[6px] [filter:invert(54%)_sepia(58%)_saturate(2187%)_hue-rotate(305deg)_brightness(89%)_contrast(90%)]" src={icon} alt="product_image1" height={24} width={34}/>   
                  </Link>
                </nav>
                <div className="text-[18px] font-medium ">{note?.noteTitle}</div>
              </div>
              
              <div className = "flex">
                <div className = 'flex w-fit cursor-pointer '>
                {!allowEdit?
                  <button onClick = {()=>{setAllowEdit(!allowEdit)}} className = "bg-amber-50 px-2 rounded-lg mx-1 " type = 'submit'>Edit</button>
                  :null
                }
                </div>
                <nav className= 'flex w-fit '>
                  <Link to = "/">
                    <button className = "bg-amber-50 px-2  mx-1 rounded-lg cursor-pointer"type = "submit" >Cancel</button>
                  </Link>
                  <Link to = "/">
                    <button className = "bg-amber-50 px-2 mx-1 rounded-lg cursor-pointer"type = "submit" onClick = {submitNote}>Submit</button>
                  </Link>
                </nav>
              </div>
              
              
             
              

              
            </div>
            
            <div id="ckeditor-root" className = "editor-wrapper">
          
              <CKEditor
                
                editor={ClassicEditor}
                data={note.noteContent}
                
                onReady={(editor: any) => {
                  editorRef.current = editor;
                  console.log('Editor ready', editor);
                  // editor.editing.view.change((writer:any) => { //Opens a safe batch transaction inside CKEditor's internal view engine so your style changes stick across re-renders.
                  //   const root = editor.editing.view.document.getRoot();
                  //   writer.setStyle('height', '600px', root);//njects an inline CSS property
                  //   writer.setStyle('overflow-y', 'auto', root);
                  // });
                }}
                onChange = {onChangeData}
                disabled = {!allowEdit}
              />
              
            </div>
            
            
            
        </div>
  );
}
export default Editor;




        //   onReady={editor => console.log('Editor ready', editor)}