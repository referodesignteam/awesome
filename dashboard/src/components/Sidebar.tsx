import type { ReactNode } from 'react'
import { CloseIcon, CogIcon, FileIcon, HomeIcon, UsersIcon, ChartIcon } from './Icons'

export type SidebarItemId = 'overview' | 'analytics' | 'reports' | 'users' | 'settings'

type SidebarProps = {
  active: SidebarItemId
  onSelect: (id: SidebarItemId) => void
  isMobileOpen: boolean
  onMobileClose: () => void
}

const items: Array<{
  id: SidebarItemId
  label: string
  icon: ReactNode
}> = [
  { id: 'overview', label: 'Overview', icon: <HomeIcon /> },
  { id: 'analytics', label: 'Analytics', icon: <ChartIcon /> },
  { id: 'reports', label: 'Reports', icon: <FileIcon /> },
  { id: 'users', label: 'Users', icon: <UsersIcon /> },
  { id: 'settings', label: 'Settings', icon: <CogIcon /> },
]

export function Sidebar({ active, onSelect, isMobileOpen, onMobileClose }: SidebarProps) {
  return (
    <>
      <aside className="sidebar sidebarDesktop" aria-label="Sidebar navigation">
        <div className="sidebarHeader">
          <div className="brandMark" aria-hidden="true" />
          <div className="brandText">
            <div className="brandName">Pulse</div>
            <div className="brandTagline">Ops dashboard</div>
          </div>
        </div>

        <nav className="sidebarNav" aria-label="Primary">
          {items.map((item) => {
            const isActive = item.id === active
            return (
              <button
                key={item.id}
                type="button"
                className={isActive ? 'navItem navItemActive' : 'navItem'}
                onClick={() => onSelect(item.id)}
              >
                <span className="navIcon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="navLabel">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebarFooter">
          <div className="userChip" aria-label="Signed in user">
            <div className="userAvatar" aria-hidden="true">
              AJ
            </div>
            <div className="userMeta">
              <div className="userName">Alex Jordan</div>
              <div className="userEmail">alex@company.com</div>
            </div>
          </div>
        </div>
      </aside>

      <div
        className={isMobileOpen ? 'sidebarOverlay sidebarOverlayOpen' : 'sidebarOverlay'}
        onClick={onMobileClose}
        aria-hidden={!isMobileOpen}
      />

      <aside
        className={isMobileOpen ? 'sidebar sidebarMobile sidebarMobileOpen' : 'sidebar sidebarMobile'}
        aria-label="Mobile sidebar navigation"
      >
        <div className="sidebarHeader sidebarHeaderMobile">
          <div className="sidebarHeaderLeft">
            <div className="brandMark" aria-hidden="true" />
            <div className="brandText">
              <div className="brandName">Pulse</div>
              <div className="brandTagline">Ops dashboard</div>
            </div>
          </div>
          <button type="button" className="iconButton" onClick={onMobileClose} aria-label="Close navigation">
            <CloseIcon />
          </button>
        </div>

        <nav className="sidebarNav" aria-label="Primary">
          {items.map((item) => {
            const isActive = item.id === active
            return (
              <button
                key={item.id}
                type="button"
                className={isActive ? 'navItem navItemActive' : 'navItem'}
                onClick={() => {
                  onSelect(item.id)
                  onMobileClose()
                }}
              >
                <span className="navIcon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="navLabel">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebarFooter">
          <div className="userChip" aria-label="Signed in user">
            <div className="userAvatar" aria-hidden="true">
              AJ
            </div>
            <div className="userMeta">
              <div className="userName">Alex Jordan</div>
              <div className="userEmail">alex@company.com</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

