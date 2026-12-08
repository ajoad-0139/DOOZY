'use client'

import LoginForm from '@/components/auth/login_form'
import Link from 'next/link'

const LoginPage = () => {
    const onSubmit = ()=>{

    }
  return (
    <div className='w-full h-full flex flex-col'>
        <LoginForm onSubmit={onSubmit}/>
        <div className="w-full flex justify-start items-center gap-2 px-6 my-4">
            <p className='text-xs text-gray-600'>Create a new account!</p>
            <Link href='/auth/register' className='cursor-pointer text-blue-700 text-sm'>Sigup</Link>
        </div>
    </div>
  )
}

export default LoginPage