'use client'

import RegisterForm from '@/components/auth/register_form'
import Link from 'next/link'

const RegisterPage = () => {
    const onSubmit = ()=>{

    }
  return (
    <div className='w-full h-full flex flex-col'>
        <RegisterForm onSubmit={onSubmit}/>
        <div className="w-full flex justify-start items-center gap-2 px-6 my-4">
            <p className='text-xs text-gray-600'>Already have an account?</p>
            <Link href='/auth/login' className='cursor-pointer text-blue-700 text-sm'>Login</Link>
        </div>
    </div>
  )
}

export default RegisterPage