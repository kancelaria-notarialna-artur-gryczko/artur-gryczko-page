/** Marks a fact that still has to be supplied. */
export function Missing({ children = 'do uzupełnienia' }: { children?: string }) {
  return <span className="missing">{children}</span>
}
