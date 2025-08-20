import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div className=' text-white'
    style={{background:"#11001F"}}>
        <div className='text-center'>
            {/* <Image src={assets.logo} alt='' className='w-36 mx-auto mb-2'/> */}
            <div  className='w-max flex items-center gap-2 mx-auto'>
                 <Image src={assets.mail_icon} alt='' className='w-6'/>
                 achalparab1902@gmail.com
            </div>
        </div>
      <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6'>
        <p>© 2025 Achal Parab. All rights reserved. </p>
        <ul className='flex items-center gap-10 justify-center mt-4 sm:mt-0'>
            <li><a href="https://github.com/AchalParab1902">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/achal-parab-154922237">Linkdin</a></li>
            
        </ul>
      </div>
    </div>
  )
}

export default Footer
