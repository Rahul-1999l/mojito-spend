import { useState } from "react"

import {
  LayoutDashboard,
  Receipt,
  BarChart3,
  BadgeDollarSign,
  Settings,
  Menu,
  X,
} from "lucide-react"

function Sidebar({ activePage, setActivePage }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    {
      label: "DASHBOARD",
      icon: LayoutDashboard,
    },
    {
      label: "EXPENSES",
      icon: Receipt,
    },
    {
      label: "ANALYTICS",
      icon: BarChart3,
    },
    {
      label: "CURRENCY",
      icon: BadgeDollarSign,
    },
    {
      label: "SETTINGS",
      icon: Settings,
    },
  ]

  const handleNavigate = (page) => {
    setActivePage(page)
    setMobileOpen(false)
  }

  return (
    <>
      {/* MOBILE TOPBAR */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#f4f4f4] border-b border-gray-200 z-50 flex items-center justify-between px-5">
        <div>
          <h1 className="text-[24px] font-black leading-none tracking-tight">
            MOJITO
          </h1>

          <h1 className="text-[24px] font-black leading-none text-[#c2410c] tracking-tight">
            SPEND
          </h1>
        </div>

        <button onClick={() => setMobileOpen(true)}>
          <Menu size={28} strokeWidth={2.2} />
        </button>
      </div>

      {/* MOBILE SIDEBAR */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/40 z-50">
          <div className="w-[290px] h-full bg-[#f7f7f7] p-7 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-14">
                <div>
                  <h1 className="text-[42px] font-black leading-none tracking-tight">
                    MOJITO
                  </h1>

                  <h1 className="text-[42px] font-black leading-none text-[#c2410c] tracking-tight">
                    SPEND
                  </h1>
                </div>

                <button onClick={() => setMobileOpen(false)}>
                  <X size={30} />
                </button>
              </div>

              <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400 font-bold mb-5">
                System Menu
              </p>

              <nav className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon

                  const active = activePage === item.label

                  return (
                    <button
                      key={item.label}
                      onClick={() =>
                        handleNavigate(item.label)
                      }
                      className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${
                        active
                          ? "bg-black text-white"
                          : "text-black hover:bg-white"
                      }`}
                    >
                      <Icon size={20} />

                      <span className="font-bold text-[15px] tracking-tight">
                        {item.label}
                      </span>
                    </button>
                  )
                })}
              </nav>
            </div>

            <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
              <div className="w-11 h-11 bg-[#c2410c] rounded-lg"></div>

              <div>
                <p className="font-bold text-[13px]">
                  SYSTEM ADMIN
                </p>

                <p className="text-[11px] text-gray-400 font-medium">
                  ID: 440-SWS-2024
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex w-[290px] bg-[#f7f7f7] border-r border-gray-200 flex-col justify-between px-7 py-8">
        <div>
          {/* LOGO */}
          <div className="mb-14">
            <h1 className="text-[56px] font-black leading-[0.9] tracking-tight">
              MOJITO
            </h1>

            <h1 className="text-[56px] font-black text-[#c2410c] leading-[0.9] tracking-tight">
              SPEND
            </h1>
          </div>

          {/* LABEL */}
          <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400 font-bold mb-5">
            System Menu
          </p>

          {/* NAV */}
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon

              const active = activePage === item.label

              return (
                <button
                  key={item.label}
                  onClick={() =>
                    setActivePage(item.label)
                  }
                  className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${
                    active
                      ? "bg-black text-white shadow-sm"
                      : "text-black hover:bg-white"
                  }`}
                >
                  <Icon size={20} />

                  <span className="font-bold text-[15px] tracking-tight">
                    {item.label}
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* PROFILE */}
        <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
          <div className="w-11 h-11 bg-[#c2410c] rounded-lg"></div>

          <div>
            <p className="font-bold text-[13px]">
              SYSTEM ADMIN
            </p>

            <p className="text-[11px] text-gray-400 font-medium">
              ID: 440-SWS-2024
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar