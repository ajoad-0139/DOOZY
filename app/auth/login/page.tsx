'use client'

import LoginForm from '@/components/auth/login_form'
import { useLoginMutation } from '@/redux/features/api/auth_api'
import { getErrorMessage } from '@/redux/lib/hooks'
import type { LoginValues } from '@/types/auth'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

const LoginPage = () => {
    const router = useRouter()
    const [login, { isLoading }] = useLoginMutation()

    const handleLogin = async (values: LoginValues) => {
        try {
            await login(values).unwrap()
            toast.success("login successful")
        } catch (err: any) {
            console.log("register error:", err.status, JSON.stringify(err.data, null, 2))
            throw new Error(getErrorMessage(err) ?? "Login failed.")
        }
        router.push("/dashboard")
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