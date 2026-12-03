import { Suspense } from 'react'
import Breadcrumb from './ui/breadcrumb'

const Topbar = () => {
  return (
    <div className='w-full h-full flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.06)]'>
        <Suspense fallback={<div className="w-full h-5" />}>
            <Breadcrumb />
        </Suspense>
    </div>
  )
}

export default Topbar