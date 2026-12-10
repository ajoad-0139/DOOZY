'use client'

import LoginForm from '@/components/auth/login_form'
import { useLoginMutation } from '@/redux/features/api/auth_api'
import { setUser } from '@/redux/features/auth'
import { getErrorMessage, useAppDispatch } from '@/redux/lib/hooks'
import type { LoginValues } from '@/types/auth'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

const LoginPage = () => {
    const router = useRouter()
    const [login, { isLoading }] = useLoginMutation()
    const dispatch = useAppDispatch()

    const handleLogin = async (values: LoginValues) => {
        try {
            const user = await login(values).unwrap()
            dispatch(setUser(user))
            toast.success("login successful")
            router.push("/dashboard")
        } catch (err: any) {
            // toast.error(getErrorMessage(err));
        }
        
    }
  return (
    <div className='w-full h-full flex flex-col'>
        <LoginForm onSubmit={handleLogin} loading={isLoading}/>
        <div className="w-full flex justify-start items-center gap-2 px-6 my-4">
            <p className='text-xs text-gray-600'>Create a new account!</p>
            <Link href='/auth/register' className='cursor-pointer text-blue-700 text-sm'>Sigup</Link>
        </div>
    </div>
  )
}

export default LoginPage