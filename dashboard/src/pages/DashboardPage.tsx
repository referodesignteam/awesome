import { useMemo, useState } from 'react'
import { MenuIcon, ChartIcon, UsersIcon, FileIcon } from '../components/Icons'
import { Sidebar, type SidebarItemId } from '../components/Sidebar'
import { StatCard } from '../components/StatCard'

function titleFor(section: SidebarItemId) {
  switch (section) {
    case 'overview':
      return 'Dashboard'
    case 'analytics':
      return 'Analytics'
    case 'reports':
      return 'Reports'
    case 'users':
      return 'Users'
    case 'settings':
      return 'Settings'
    default:
      return 'Dashboard'
  }
}

export function DashboardPage() {
  const [active, setActive] = useState<SidebarItemId>('overview')
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)

  const title = useMemo(() => titleFor(active), [active])

  return (
    <div className="appShell">
      <Sidebar
        active={active}
        onSelect={setActive}
        isMobileOpen={isMobileNavOpen}
        onMobileClose={() => setIsMobileNavOpen(false)}
      />

      <main className="main" aria-label="Main content">
        <header className="topbar">
          <div className="topbarLeft">
            <button
              type="button"
              className="iconButton iconButtonMobileOnly"
              onClick={() => setIsMobileNavOpen(true)}
              aria-label="Open navigation"
            >
              <MenuIcon />
            </button>
            <div>
              <h1 className="pageTitle">{title}</h1>
              <p className="pageSubtitle">Today’s snapshot of key metrics and trends.</p>
            </div>
          </div>

          <div className="topbarRight">
            <button type="button" className="ghostButton">
              Last 30 days
            </button>
            <button type="button" className="primaryButton">
              Export
            </button>
          </div>
        </header>

        <section className="content">
          <div className="statsGrid" aria-label="Key statistics">
            <StatCard
              label="Revenue"
              value="$128,430"
              delta={{ value: '12.4%', direction: 'up', label: 'vs last 30 days' }}
              icon={<ChartIcon />}
            />
            <StatCard
              label="Active users"
              value="24,981"
              delta={{ value: '3.1%', direction: 'up', label: 'vs last 30 days' }}
              icon={<UsersIcon />}
            />
            <StatCard
              label="Open tickets"
              value="312"
              delta={{ value: '5.6%', direction: 'down', label: 'vs last 7 days' }}
              icon={<FileIcon />}
            />
          </div>

          <div className="panelGrid">
            <section className="panel" aria-label="Recent activity">
              <div className="panelHeader">
                <h2 className="panelTitle">Recent activity</h2>
                <span className="pill">Live</span>
              </div>
              <ul className="activityList">
                <li className="activityItem">
                  <span className="activityDot activityDotGreen" aria-hidden="true" />
                  <div className="activityText">
                    <div className="activityMain">Payments pipeline healthy</div>
                    <div className="activitySub">Latency p95: 182ms</div>
                  </div>
                  <div className="activityTime">2m</div>
                </li>
                <li className="activityItem">
                  <span className="activityDot activityDotAmber" aria-hidden="true" />
                  <div className="activityText">
                    <div className="activityMain">Signup conversion dipped</div>
                    <div className="activitySub">Mobile funnel step 2</div>
                  </div>
                  <div className="activityTime">21m</div>
                </li>
                <li className="activityItem">
                  <span className="activityDot activityDotBlue" aria-hidden="true" />
                  <div className="activityText">
                    <div className="activityMain">New report generated</div>
                    <div className="activitySub">Weekly cohort retention</div>
                  </div>
                  <div className="activityTime">1h</div>
                </li>
              </ul>
            </section>

            <section className="panel" aria-label="Quick notes">
              <div className="panelHeader">
                <h2 className="panelTitle">Quick notes</h2>
                <span className="pill pillMuted">Team</span>
              </div>
              <div className="note">
                <p className="noteText">
                  Focus for this week: reduce ticket backlog and improve onboarding completion on mobile.
                </p>
                <div className="noteMeta">Updated 3 hours ago</div>
              </div>
              <div className="noteDivider" />
              <div className="note">
                <p className="noteText">
                  Next deploy window: Wed 10:00–12:00. Prioritize analytics dashboard fixes.
                </p>
                <div className="noteMeta">Updated yesterday</div>
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  )
}

