import { MoreVertical, ChevronLast, ChevronFirst, LogOut } from "lucide-react"
import { useContext, createContext, useState } from "react"
import { useNavigate } from "react-router-dom" // ← AÑADE ESTO
import logo from "../../assets/logo2.svg"
import avatar from "../../assets/avatar.jpg"
import { useAuthStore } from "../../store/useAuthStore.js"

const SidebarContext = createContext()

export default function Sidebar({ children }) {
  const { logout, authUser } = useAuthStore()
  const [expanded, setExpanded] = useState(true)

  const handleLogout = async () => {
    try {
      await logout()
      window.location.href = '/login'
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  return (
    <aside className="h-screen">
      <nav className="h-full flex flex-col bg-white border-r shadow-sm">
        <div className="p-4 pb-2 flex justify-between items-center">
          <img
            src={logo}
            className={`overflow-hidden transition-all ${
              expanded ? "w-32" : "w-0"
            }`}
            alt="Logo"
          />
          <button
            onClick={() => setExpanded((curr) => !curr)}
            className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100"
          >
            {expanded ? <ChevronFirst /> : <ChevronLast />}
          </button>
        </div>

        <SidebarContext.Provider value={{ expanded }}>
          <ul className="flex-1 px-3">
            {children}
            {/* Botón de Logout */}
            <li
              onClick={handleLogout}
              className={`
                relative flex items-center py-2 px-3 my-1
                font-medium rounded-md cursor-pointer
                transition-colors group
                hover:bg-red-50 text-red-600 hover:text-red-700
                mt-auto
              `}
            >
              <LogOut size={20} />
              <span
                className={`overflow-hidden transition-all ${
                  expanded ? "w-52 ml-3" : "w-0"
                }`}
              >
                Logout
              </span>

              {!expanded && (
                <div
                  className={`
                  absolute left-full rounded-md px-2 py-1 ml-6
                  bg-red-50 text-red-700 text-sm
                  invisible opacity-20 -translate-x-3 transition-all
                  group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
                  shadow-lg
                `}
                >
                  Logout
                </div>
              )}
            </li>
          </ul>
        </SidebarContext.Provider>

        <div className="border-t flex p-3">
          <img
            src={authUser?.profilePic || avatar}
            alt="User"
            className="w-10 h-10 rounded-md"
          />
          <div
            className={`
              flex justify-between items-center
              overflow-hidden transition-all ${expanded ? "w-52 ml-3" : "w-0"}
            `}
          >
            <div className="leading-4">
              <h4 className="font-semibold">{authUser?.fullName || "User"}</h4>
              <span className="text-xs text-gray-600">
                {authUser?.email || "user@example.com"}
              </span>
            </div>
            <MoreVertical size={20} />
          </div>
        </div>
      </nav>
    </aside>
  )
}

// Componente SidebarItem actualizado
export function SidebarItem({ icon, text, active, alert, link }) {
  const { expanded } = useContext(SidebarContext)
  const navigate = useNavigate() // ← HOOK PARA NAVEGACIÓN

  const handleClick = () => {
    if (link) {
      navigate(link) // ← NAVEGA A LA RUTA
    }
  }

  return (
    <li
      onClick={handleClick}
      className={`
        relative flex items-center py-2 px-3 my-1
        font-medium rounded-md cursor-pointer
        transition-colors group
        ${
          active
            ? "bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] text-white shadow-md"
            : "hover:bg-[#F8A177]/20 text-[#9E9FA4]"
        }
      `}
    >
      {icon}
      <span
        className={`overflow-hidden transition-all ${
          expanded ? "w-52 ml-3" : "w-0"
        }`}
      >
        {text}
      </span>

      {alert && (
        <div
          className={`absolute right-2 w-2 h-2 rounded-full bg-[#F5957D] ${
            expanded ? "" : "top-2"
          }`}
        />
      )}

      {!expanded && (
        <div
          className={`
          absolute left-full rounded-md px-2 py-1 ml-6
          bg-[#F8A177]/20 text-[#8A3F2D] text-sm
          invisible opacity-20 -translate-x-3 transition-all
          group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
          shadow-lg
        `}
        >
          {text}
        </div>
      )}
    </li>
  )
}