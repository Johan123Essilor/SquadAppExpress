import Sidebar, { SidebarItem } from './layouts/components/Sidebar'
import {
  LifeBuoy,

  Settings,
  Home,
  Map,
  Users,
  HeartPlus,
  MessageCircle
} from 'lucide-react'
import { Routes, Route, Navigate } from "react-router-dom";


export default function App() {
  return (
    <div className="flex h-screen">
      <Sidebar>
        <SidebarItem icon={<Home size={20}/>} text="Home" active/>
        <SidebarItem icon={<Map size={20}/>} text="Heat Map" alert/>
        <SidebarItem icon={<HeartPlus size={20}/>} text="Matches"/>
        <SidebarItem icon={<Users size={20}/>} text="Groups"/>
        <SidebarItem icon={<MessageCircle size={20}/>} text="Chats"/>
        <hr className="my-3"/>
        <SidebarItem icon={<Settings size={20}/>} text="Settings"/>
        <SidebarItem icon={<LifeBuoy size={20}/>} text="Help"/>
      </Sidebar>
      <main className="flex-1 bg-gray-100 p-6">
        
      </main>
    </div>
  )
}
