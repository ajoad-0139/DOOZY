'use client'

import { currentIsExpandDashboardSidebar } from '@/redux/features/utils'
import { useAppSelector } from '@/redux/lib/hooks'
import { PanelLeft } from 'lucide-react'

const PanelLeftButton = () => {
    const isExpandDashboardSidebar = useAppSelector(currentIsExpandDashboardSidebar)
  return (
    <button className="cursor-pointer" >
        <PanelLeft className="size-5 text-gray-800"/>
    </button>
  )
}

export default PanelLeftButton