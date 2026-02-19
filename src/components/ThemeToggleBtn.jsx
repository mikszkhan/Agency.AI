import React from 'react'
import { assets } from '../assets/assets'

const ThemeToggleBtn = ({theme , setTheme}) => {
  return (
    <>
    <button>
        {theme === "dark" ? (<img onClick={()=> setTheme("light")} src={assets.sun_icon} 
        className='size-8.5 p-1.5 border broder-gray rounded-full' alt='' />)
         : (<img onClick={()=> setTheme("dark")} src={assets.moon_icon}  className='size-8.5 p-1.5 border broder-gray rounded-full' alt='' />)}
    </button>
       </>
  )
}

export default ThemeToggleBtn