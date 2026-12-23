import { Link, useLocation, type LinkProps } from 'react-router'

/** Internal link. Cross-fades between pages, but scrolls smoothly within the same page. */
export function AppLink({ to, ...props }: Omit<LinkProps, 'to'> & { to: string }) {
  const { pathname } = useLocation()
  const target = to.split('#')[0]
  const changesPage = target !== '' && target !== pathname
  return <Link to={to} viewTransition={changesPage} {...props} />
}
