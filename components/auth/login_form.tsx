'use client'

import { ChangeEvent, FormEvent, useState } from "react"
import type { LoginValues } from "@/types/auth";


const LoginForm = ({ onSubmit, loading = false }: { onSubmit: (values: LoginValues) => void; loading?: boolean }) => {
    const [values, setValues] = useState<LoginValues>({ username: "", password: "" })
    const [error, setError] = useState("")

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setValues({ ...values, [e.target.name]: e.target.value })
        setError("")
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        if (!values.username.trim() || !values.password) return setError("Email and password are required.")
        onSubmit({ ...values, username: values.username.trim() })
    }

    return (
        <form onSubmit={handleSubmit} className="w-full  flex flex-col gap-3 p-6 rounded-md ">
            <h1 className="text-sm font-semibold text-gray-700">Log in</h1>

            <input name="username" type="username" placeholder="username" autoComplete="username"
                value={values.username} onChange={handleChange}
                className="w-full bg-[#f5f0e2] text-xs text-gray-700 px-3 py-2 rounded-md border border-gray-300 outline-none focus:border-green-700" />

            <input name="password" type="password" placeholder="Password" autoComplete="current-password"
                value={values.password} onChange={handleChange}
                className="w-full bg-[#f5f0e2] text-xs text-gray-700 px-3 py-2 rounded-md border border-gray-300 outline-none focus:border-green-700" />

            {error && <p className="text-xs text-red-500">{error}</p>}

            <button type="submit" disabled={loading}
                className="bg-green-100 hover:bg-green-200 text-gray-700 text-[10px] font-semibold px-3 py-2 rounded-full cursor-pointer transition-colors disabled:opacity-50">
                {loading ? "Logging in..." : "Log in"}
            </button>
        </form>
    )
}

export default LoginForm