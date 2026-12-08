'use client'

import { ChangeEvent, FormEvent, useState } from "react"

type RegisterValues = { name: string; email: string; password: string; confirmPassword: string }

const inputClass = "w-full bg-[#f5f0e2] text-xs text-gray-700 px-3 py-2 rounded-md border border-gray-300 outline-none focus:border-green-700"

const RegisterForm = ({ onSubmit, loading = false }: { onSubmit: (values: Omit<RegisterValues, "confirmPassword">) => void; loading?: boolean }) => {
    const [values, setValues] = useState<RegisterValues>({ name: "", email: "", password: "", confirmPassword: "" })
    const [error, setError] = useState("")

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setValues({ ...values, [e.target.name]: e.target.value })
        setError("")
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        const { name, email, password, confirmPassword } = values
        if (!name.trim() || !email.trim() || !password) return setError("All fields are required.")
        if (password.length < 8) return setError("Password must be at least 8 characters.")
        if (password !== confirmPassword) return setError("Passwords do not match.")
        onSubmit({ name: name.trim(), email: email.trim(), password })
    }

    return (
        <form onSubmit={handleSubmit} className="w-full  flex flex-col gap-3 p-6 ">
            <h1 className="text-sm font-semibold text-gray-700">Create account</h1>

            <input name="name" placeholder="Name" autoComplete="name" value={values.name} onChange={handleChange} className={inputClass} />
            <input name="email" type="email" placeholder="Email" autoComplete="email" value={values.email} onChange={handleChange} className={inputClass} />
            <input name="password" type="password" placeholder="Password" autoComplete="new-password" value={values.password} onChange={handleChange} className={inputClass} />
            <input name="confirmPassword" type="password" placeholder="Confirm password" autoComplete="new-password" value={values.confirmPassword} onChange={handleChange} className={inputClass} />

            {error && <p className="text-xs text-red-500">{error}</p>}

            <button type="submit" disabled={loading}
                className="bg-green-100 hover:bg-green-200 text-gray-700 text-[10px] font-semibold px-3 py-2 rounded-full cursor-pointer transition-colors disabled:opacity-50">
                {loading ? "Creating account..." : "Create account"}
            </button>
        </form>
    )
}

export default RegisterForm