import './AppShell.css'

function AppShell({ brand, actions, children }) {
  return (
    <div className="ds-app-shell">
      <header className="ds-app-shell__header">
        {brand}
        {actions}
      </header>
      <main>{children}</main>
    </div>
  )
}

export default AppShell
