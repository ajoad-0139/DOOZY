import { LayoutList } from 'lucide-react'
import React from 'react'

const AuthLayout = ({children}: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className='w-screen h-screen flex justify-center items-center'>
        <div className="w-100  bg-[#f1e8cc] flex flex-col py-4 rounded-md shadow-md">
            <div className="w-full flex items-center gap-1 justify-start px-6">
                <LayoutList className='size-5 text-gray-700'/>
                <h1 className='text-xl font-bold text-gray-700'>DOOZY</h1>
            </div>
            {children}
        </div>
    </div>
  )
}

export default AuthLayout