import React, { useRef, useState } from 'react'
import { assets } from '../assets/assets'
import { motion } from 'motion/react'

export const ServiceCard = ({service , index}) => {
    const [postition , setPosition] = useState({x: 0 , y:0})
    const[visible , setVisible] = useState(false);

    const divRef = useRef(null)
    const handleMouseMove = (e) => {
        const bounds = divRef.current.getBoundingClientRect();
        setPosition ({x: e.clientX - bounds.left, y: e.clientY - bounds.top})
    }
  return (
    <motion.div
           initial={{opacity:0 , y: 30}}
           whileInView={{opacity:1 , y: 0}}
           transition={{duration:0.5 , delay: index * 0.2 }}
           viewport={{once:true}}
     className='relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl
    border border-gray-200 dark:border-gray-700 shadow-2xl
    shadow-gray-200 dark:shadow-none' onMouseEnter={()=> setVisible(true)} onMouseLeave={()=>setVisible(false)} 
    ref={divRef} onMouseMove={handleMouseMove}> {/* Changed border and shadow */}
    
    {/* The Glow Effect */}
    <div className={`pointer-events-none blur-3xl rounded-full bg-gradient-to-r from-blue-500 
        via-indigo-500 to-purple-500 
        w-[300px] h-[300px] absolute z-0 transition-opacity duration-500 mix-blend-soft-light ${visible ? 'opacity-50'
            :'opacity-0'}`} 
        style={{top: postition.y - 150, left: postition.x - 150}} />
    
    {/* The Content Card */}
    <div className='flex items-center gap-10 p-8 hover:p-7.5 transition-all 
        rounded-xl bg-white dark:bg-gray-900/90 backdrop-blur-sm z-10 relative'>
        
        <div className='bg-blue-50 dark:bg-blue-900/20 p-4 rounded-full shrink-0'> 
    {/* Removed bg-white/dark:bg-gray-900 from the img tag */}
    <img src={service.icon} alt="" className='w-12 h-12 object-contain' />
</div>
        
        <div className='flex-1'>
            <h3 className='font-bold text-gray-900 dark:text-white'>{service.title}</h3>
            <p className='text-sm mt-2 text-gray-600 dark:text-gray-400'>{service.description}</p>
        </div>
    </div>
</motion.div>  )
}
