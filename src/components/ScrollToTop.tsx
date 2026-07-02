import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Resets scroll position to the top on every route change. Without this,
// React Router keeps the previous page's scroll offset, so navigating to
// a course/project details page from partway down a grid opens the new
// page already scrolled down instead of at the top.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
