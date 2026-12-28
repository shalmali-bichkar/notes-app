import { useState, useEffect, useCallback } from 'react';
import {tagService} from '../services/tag.service'

import type{Tag, CreateTag} from '../types';
import type { AppDispatch } from '../app/store.ts';
import {useDispatch} from 'react-redux'
import {addTag, } from '../features/tagSlice'

export function useTags(){
    const [loadingTag, setLoadingTag] = useState<boolean>(true);
    const [errorTag, setErrorTag] = useState<string|null>(null);
    const dispatch = useDispatch<AppDispatch>()
    
    
    //GET
    const fetchTags = useCallback(async ()=> {
        try{
            setLoadingTag(true);
            setErrorTag(null);
            
            const data = await tagService.getAll();
            data.tags.forEach((tag: Tag)=>{
                dispatch(addTag(tag))
            });
            // console.log(data)
            // console.log("DONEEEE")
        }catch(err){
            setErrorTag(err instanceof Error? err.message : 'Error fetching notes');
        }finally{
            setLoadingTag(false);
        }
    },[dispatch]);

    //POST
    const addDbTag = async(name: CreateTag) => {
        try{
            setErrorTag(null);

            const addTagData = await tagService.create(name);

            dispatch(addTag(addTagData.tag));
            return addTagData.tag;
        }  catch(err){
            setErrorTag(err instanceof Error? err.message : 'Error fetching notes')
            return null;
        }
    }
    
    useEffect(() => {
        fetchTags();
    }, [fetchTags]);

    return {
        loadingTag, 
        errorTag,
        fetchTags,
        addDbTag
    }
}