import Sidebar, { SidebarItem } from './layouts/components/Sidebar'
import HomePage from './pages/HomePage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import UpgratePage from './pages/UpgratePage.jsx';
import {
  LifeBuoy,
  Settings,
  Home,
  Map,
  Users,
  HeartPlus,
  MessageCircle,
  User as UserIcon,
  CrownIcon
} from 'lucide-react'
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from './store/useAuthStore.js';
import { useEffect } from 'react';
import { Loader } from 'lucide-react'; 
import { Toaster } from 'react-hot-toast';

export default function App() {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();
  const location = useLocation(); // Para detectar la ruta actual

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  console.log("Auth User:", authUser);
  
  if (isCheckingAuth) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Loader className="size-10 animate-spin"/>
      </div>
    );
  }

  // Determinar qué item está activo basado en la ruta actual
  const currentPath = location.pathname;

  return (
    <div className="flex h-screen">
      {/* Sidebar solo visible para usuarios autenticados */}
      {authUser && (
        <Sidebar>
          <SidebarItem 
            icon={<Home size={20}/>} 
            text="Home" 
            active={currentPath === "/"} 
            link="/"
          />
          <SidebarItem 
            icon={<Map size={20}/>} 
            text="Heat Map" 
            alert 
            active={currentPath === "/heatmap"} 
            link="/heatmap"
          />
          <SidebarItem 
            icon={<HeartPlus size={20}/>} 
            text="Matches" 
            active={currentPath === "/matches"} 
            link="/matches"
          />
          <SidebarItem 
            icon={<Users size={20}/>} 
            text="Groups" 
            active={currentPath === "/groups"} 
            link="/groups"
          />
          <SidebarItem 
            icon={<MessageCircle size={20}/>} 
            text="Chats" 
            active={currentPath === "/chats"} 
            link="/chats"
          />
          <hr className="my-3"/>
          <SidebarItem 
            icon={<Settings size={20}/>} 
            text="Settings" 
            active={currentPath === "/settings"} 
            link="/settings"
          />
          <SidebarItem 
            icon={<UserIcon size={20}/>} 
            text="Profile" 
            active={currentPath === "/profile"} 
            link="/profile"
          />
          <SidebarItem 
            icon={<LifeBuoy size={20}/>} 
            text="Help" 
            active={currentPath === "/help"} 
            link="/help"
          />
          <SidebarItem 
            icon={<CrownIcon size={20}/>} 
            text="Upgrate plan!" 
            active={currentPath === "/upgrate"} 
            link="/upgrate"
          />
        </Sidebar>
      )}
      
      {/* Contenido principal */}
      <div className="flex-1 overflow-auto">
        <Routes>
          {/* Rutas públicas */}
          <Route path="/signup" element={!authUser ? <SignupPage/> : <Navigate to="/" />} />
          <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
          
          {/* Rutas protegidas - solo para usuarios autenticados */}
          <Route path="/" element={authUser ? <HomePage/> : <Navigate to="/login" />} />
          <Route path="/profile" element={authUser ? <ProfilePage /> : <Navigate to="/login" />} />
          <Route path="/heatmap" element={authUser ? <div>Heat Map Page</div> : <Navigate to="/login" />} />
          <Route path="/matches" element={authUser ? <div>Matches Page</div> : <Navigate to="/login" />} />
          <Route path="/groups" element={authUser ? <div>Groups Page</div> : <Navigate to="/login" />} />
          <Route path="/chats" element={authUser ? <ChatPage/> : <Navigate to="/login" />} />
          <Route path="/settings" element={authUser ? <div>Settings Page</div> : <Navigate to="/login" />} />
          <Route path="/help" element={authUser ? <div>Help Page</div> : <Navigate to="/login" />} />
          <Route path="/upgrate" element={authUser ? <UpgratePage/> : <Navigate to="/login" />} />
          
          {/* Ruta por defecto */}
          <Route path="*" element={<Navigate to={authUser ? "/" : "/login"} />} />
        </Routes>
      </div>
      
      <Toaster/>
    </div>
  );
}