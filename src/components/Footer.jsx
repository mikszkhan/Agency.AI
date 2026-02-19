import React from 'react'
import { assets } from '../assets/assets'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'

export const Footer = ({theme}) => {

    const onSubmit = async(event) =>{
     event.preventDefault();
  
    const formData = new FormData(event.target);

    formData.append("access_key", "d06e2c50-dcae-4d95-bff7-561529772e63");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      toast.success("Thank you for your submission!")
      event.target.reset();
    }    
    else {
    toast.error(data.message);
    }
      
    } catch (error) {
       toast.error(error.message);
      
    }
  
  }
  return (
    <motion.div 
    initial={{opacity:0 , y: 50}}
           whileInView={{opacity:1 , y: 0}}
           transition={{duration:0.8 }}
           viewport={{once:true}}
    className='bg-slate-50 dark:bg-gray-900  pt-10 sm:pt-10
    mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40'>
        {/* footer top */}
        <motion.div
        initial={{opacity:0 , x: -30}}
           whileInView={{opacity:1 , x: 0}}
           transition={{duration:0.6 , delay:  0.2 }}
           viewport={{once:true}}
        className='flex  justify-between lg:items-center max-lg:flex-col gap-10'>
            <div className='space-y-5 text-sm text-gray-700 dark:text-gray-400'>
                <img src={theme === "dark" ? assets.logo_dark : assets.logo} className='w-32 sm:w-44' alt='' />
                <p className='max-w-md'>From strategy to execution, we craft digital solutions
                that move your business forward.</p>
                <ul className='flex gap-8'>
                    <li><a className='hover:text-primary' href='#hero'></a>Home</li>
                    <li><a className='hover:text-primary' href='#services'></a>Services</li>
                    <li><a className='hover:text-primary' href='#our-work'></a>Our Work</li>
                    <li><a className='hover:text-primary' href='#contact-us'></a>Contact Us</li>
                </ul>

            </div>
            <motion.div
        initial={{opacity:0 , x: 30}}
           whileInView={{opacity:1 , x: 0}}
           transition={{duration:0.6 , delay:  0.3 }}
           viewport={{once:true}}
            className='text-gray-700 dark:text-gray-400'>
                <h3 className='font-semibold'>Subscribe to our newsletter</h3>
                 <p className='tex-sm mt-2 mb-6'>The latest news, articles, and resources, sent to your inbox weekly.</p>
               <div className='flex gap-2 text-sm'>
                <form onSubmit={onSubmit} className='flex gap-2 text-sm'>
                 <input type='email' name='email' placeholder='Enter your email'
                  className='w-full p-3 text-sm outline-none rounded dark:text-gray-200 bg-transparent border border-gray-300
                  dark:border-gray-500 ' required />
                <button type='submit' className='bg-primary  text-white rounded px-6' >Subscribe</button>
                </form>
            </div>
            </motion.div>
        </motion.div>
        <hr className='border-gray-300 dark:border-gray-600 my-6' />
         {/* footer bottom */}

         <motion.div
        initial={{opacity:0 }}
           whileInView={{opacity:1}}
           transition={{duration:0.5 , delay:  0.4 }}
           viewport={{once:true}}
         className='pb-6 text-sm text-gray-500 flex justify-center
         sm:justify-between gap-4 flex-wrap'>
            <p>Copyright 2025 © Miksz Khan - All Right Reserved.</p>
            <div className='flex items-center justify-between gap-4'>
                <img  src={assets.facebook_icon}/>
                <img  src={assets.twitter_icon}/>
                <img  src={assets.instagram_icon}/>
                <img  src={assets.linkedin_icon }/>
                
                
            </div>
         </motion.div>

    </motion.div>
  )
}
