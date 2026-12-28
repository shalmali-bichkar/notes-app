
import React from 'react';
import CreatableSelect from 'react-select/creatable';
import { useTags } from '../hooks/useTags';
import Select, { components } from 'react-select';
import type { MultiValueProps } from 'react-select';
import type { Tag } from '../types';
import {TagBadge} from './Tag' 

interface Props {
  tags: Tag[];
  allTags: Tag[];
//   setTags: (selectedTags: Tag[]) => void;
  setTags: React.Dispatch<React.SetStateAction<Tag[]>>;
}



const CreatableTagSelect =  ({tags, allTags,  setTags}:Props) => {
    const {addDbTag} = useTags();
    
    
    const CustomMultiValue = (props: MultiValueProps<Tag,true>) => {
        return (
            <div className="flex" onClick={props.removeProps.onClick}>
                <TagBadge id='' tag= {props.data} icon = "remove" className = "bg-pink-200 max-w-[350px]"/>
            </div>
        );
    };
    
    
    return(
    <CreatableSelect 
        isMulti 
        // menuIsOpen={true}
        components = {{MultiValue: CustomMultiValue}}
        options={tags}
        // getOptionLabel={(tag) => tag.name}
        // getOptionValue={(tag) => tag.id}
        getOptionLabel={(tag) =>
            (tag as Tag & { label?: string }).name ??
            (tag as Tag & { label?: string }).label ??
            ""
        }
        getOptionValue={(tag) => tag.id ?? ""}
        isValidNewOption={(inputValue, selectValue, selectOptions) => {
            const alreadyExists = allTags.some((tag) =>{
                return tag.name === inputValue.trim()
            })

            return inputValue.trim()!== "" && !alreadyExists;
        }}
        // formatCreateLabel={(inputValue) => {
        //     return "CREATE TAG: " + inputValue;
        // }}
        styles={{
            option: (base, state) => ({
                ...base,
                color: "black",
                backgroundColor: state.isFocused ? "#fce7f3" : "white",
                cursor: "pointer",
                display: "block",
                padding: "10px",
            }),

            menu: (base) => ({
                ...base,
                zIndex: 50,
            }),

            menuList: (base) => ({
                ...base,
                padding: "4px",
            }),
            control: (base) => ({
                ...base,
                width: "100%",
                minWidth: 0,
            }),
            valueContainer: (base) => ({
                ...base,
                minWidth: 0,
                overflow: "hidden",
            }),
            input: (base) => ({
                ...base,
                minWidth: 0,
            }),
            }}
        onChange={(selectedOptions)=>{
            setTags([...selectedOptions]);
        }}
        
        onCreateOption = {async(inputValue) => {
            const newTag = await addDbTag({name : inputValue});
            if(newTag){
                setTags(prev => [...prev, newTag])
            }
        }} 
        className="w-full max-w-full" 

    />
    )
}
export default CreatableTagSelect