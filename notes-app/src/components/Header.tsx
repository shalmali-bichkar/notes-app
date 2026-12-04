
import  icon from '../assets/icon.png'
import type { AppDispatch } from '../app/store';
import {Link, NavLink, useLocation} from 'react-router-dom'

import {useDispatch} from 'react-redux'
import {useNavigate} from 'react-router-dom'
function Header(){
    const dispatch = useDispatch<AppDispatch>()
    
    return(
        
        <>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin = "anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap" rel="stylesheet"/>

        <div className='flex items-center w-full h-[50px] border-gray-500 border-b-2 shadow-lg cursor-pointer'>
            <nav >
            <Link to = "/">
                <div className = 'flex w-fit'>
                    <img className="rounded-full ml-3 mr-[6px] [filter:invert(54%)_sepia(58%)_saturate(2187%)_hue-rotate(305deg)_brightness(89%)_contrast(90%)]" src={icon} alt="product_image1" height={24} width={34}/>
        
                    <div style = {{fontFamily: '"Patrick Hand", cursive', fontWeight: 500, fontStyle: 'normal',}} className = "relative inline red text-black text-[24px]">Notesy</div>
                </div>
            </Link>
        </nav>
        </div>
        
          
        
        </>
    )
}
export default Header;