import { useLocation } from 'react-router-dom';

/* CSS-only enter animation: a new page never waits for the old one to exit. */
export function PageTransition({ children }) {
  const { pathname } = useLocation();
  return <div key={pathname} className="page-enter min-h-full">{children}</div>;
}

export default PageTransition;
