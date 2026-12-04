import { Link, Outlet, ScrollRestoration } from 'react-router'
import { AppShell, Text, TextLink } from '../../design-system'
import ThemeToggle from './ThemeToggle'
import { HOME_PATH } from '../../routes/paths'
import { useDocumentTheme } from '../../hooks/useDocumentTheme'

function AppLayout() {
  useDocumentTheme()

  return (
    <>
      <AppShell
        brand={
          <TextLink as={Link} to={HOME_PATH} underline="none">
            <Text as="span" size="2xl" weight="bold" tone="inherit">
              Pokemon Dashboard
            </Text>
          </TextLink>
        }
        actions={<ThemeToggle />}
      >
        <Outlet />
      </AppShell>
      <ScrollRestoration />
    </>
  )
}

export default AppLayout
