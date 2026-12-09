'use client'

import RegisterForm from '@/components/auth/register_form'
import { useRegisterMutation } from '@/redux/features/api/auth_api'
import { getErrorMessage } from '@/redux/lib/hooks'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

const RegisterPage = () => {
    const router = useRouter()
    const [register, { isLoading }] = useRegisterMutation()

    const handleRegister = async (values: { username: string; email: string; password: string }) => {
        try {
            const res = await register(values).unwrap()
            toast.success("registration successful")
        } catch (err: any) {
            console.log("register error:", err.status, JSON.stringify(err.data, null, 2))
            throw new Error(getErrorMessage(err) ?? "Registration failed.")
        }
        router.push("/dashboard")
    }

  return (
    <div className='w-full h-full flex flex-col'>
        <RegisterForm onSubmit={handleRegister} loading={isLoading}/>
        <div className="w-full flex justify-start items-center gap-2 px-6 my-4">
            <p className='text-xs text-gray-600'>Already have an account?</p>
            <Link href='/auth/login' className='cursor-pointer text-blue-700 text-sm'>Login</Link>
        </div>
    </div>
  )
}

export default RegisterPage