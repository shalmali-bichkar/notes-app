import {Plus, Minus, BadgeCheck, BookmarkIcon } from "lucide-react"
import type {Tag} from '../types'

import { Badge } from "@/components/ui/badge"
import {cn} from '@/lib/utils'
type TagProps = {
    id:string;
    tag: Tag;
    icon: string|null;
    className: string|null;
    onClick?: () => void;

};


export function TagBadge({id, tag, icon, className,onClick}: TagProps) {
 
  return (
    <div className="flex flex-wrap gap-2  ">
      <Badge variant="secondary" onClick ={onClick} className = {cn("flex  text-[13px]   min-w-[70px] mx-[3px] h-[26px] px-2 max-w-[132px] cursor-pointer bg-pink-300",className) }>
        <span className="min-w-0 truncate">
        
        
          {tag.name}
        </span>
        {icon === "add" &&(
          <Plus strokeWidth={3} className = "size-3 ml-1 shrink-0 text-gray-600 shrink-0" />
        )}
        {icon === "remove" &&(
          <Minus strokeWidth={3} className = "ml-1 text-pink-700 size-3 inline-block shrink-0"/>
        )}
        
        
      </Badge>
      
    </div>
  )
}
