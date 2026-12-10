'use client'
import { useEffect } from "react"
import { useGetMeQuery } from "@/redux/features/api/auth_api"
import { useAppDispatch } from "@/redux/lib/hooks"
import { setUser } from "@/redux/features/auth"

export default function Bootstrap() {
  const dispatch = useAppDispatch()
  const { data } = useGetMeQuery()

  useEffect(() => {
    if (data) dispatch(setUser(data))
  }, [data, dispatch])

  return null
}