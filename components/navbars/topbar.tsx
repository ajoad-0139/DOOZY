'use client'
import { Suspense } from 'react'
import Breadcrumb from '../ui/breadcrumb'
import { useAppDispatch } from '@/redux/lib/hooks'
import { Menu } from 'lucide-react'
import { toggleSidebar } from '@/redux/features/utils'

const Topbar = () => {
  const dispatch = useAppDispatch()
  return (
    <div className='relative w-full h-full flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.06)]'>
      <button
        onClick={() => dispatch(toggleSidebar())}
        aria-label="Open menu"
        className="md:hidden absolute left-2 top-1/2 -translate-y-1/2 p-2 cursor-pointer"
      >
        <Menu className="size-6 text-gray-700" />
      </button>
      <div className="min-w-0 max-w-full px-12 md:px-4">
        <Suspense fallback={<div className="w-full h-5" />}>
          <Breadcrumb />
        </Suspense>
      </div>
    </div>
  )
}

export default Topbar