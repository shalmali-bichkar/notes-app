import NoteCardList from './NoteCardList'
import NoteCard from './NoteCard'
import DialogDemo from './Dialog'

export default function Body(){
    return(
        <div className = "flex w-full h-screen pt-4">
            <div className = "flex w-[50px] h-full shadow-2xl mr-4"></div>
            {/* <NoteCard
                    id = "1"
                    title = "1"
                    description = "1"
                    content = "1"
                    tags = {["hsvsd","lsdkjn"]}
            ></NoteCard> */}
            <NoteCardList/>
            <div><DialogDemo></DialogDemo></div>
            
        {   /* <div><Editor></Editor></div> */}
        </div>
    )
}       