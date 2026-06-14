import React, { useState, useEffect, useRef } from 'react';

import { CKEditor } from '@ckeditor/ckeditor5-react';
import {Link, NavLink, useLocation} from 'react-router-dom'
import {useDispatch} from 'react-redux'
import {editNote} from '../features/noteSlice'
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import type { AppDispatch } from '../app/store';
import { editDBNote } from '../database/database.ts';


function Editor() {
    const location = useLocation();
    const{note} = location.state || {}
    
    const [data, setData] = useState<string>(note.noteContent);
    const [allowEdit, setAllowEdit] = useState<boolean>(note.editable);
    const dispatch = useDispatch<AppDispatch>()
    const editorRef = useRef<any>(null);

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
        <div className="text-black h-500px flex flex-col">
            <h2>CKEditor 5 in React</h2>
            <div id="ckeditor-root" className = "min-h-[300px]">
              <CKEditor
                
                editor={ClassicEditor}
                data={note.noteContent}
                
                onReady={(editor: any) => {
                  editorRef.current = editor;
                  console.log('Editor ready', editor);
                }}
                onChange = {onChangeData}
                disabled = {!allowEdit}
              />
            </div>
            
            <nav>
              <Link to = "/">
                <button className = "bg-amber-50 p-[4px] rounded-lg"type = "submit" >Cancel</button>
              </Link>
              <Link to = "/">
                <button className = "bg-amber-50 p-[4px] rounded-lg"type = "submit" onClick = {submitNote}>Submit</button>
              </Link>
            
            </nav>
            <div>
              {!allowEdit?
                <button onClick = {()=>{setAllowEdit(!allowEdit)}} className = "bg-amber-50 p-[4px] rounded-lg " type = 'submit'>Edit</button>
                :null
              }
              </div>
        </div>
  );
}
export default Editor;




        //   onReady={editor => console.log('Editor ready', editor)}