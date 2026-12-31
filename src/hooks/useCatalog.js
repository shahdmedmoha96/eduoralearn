import { useCallback, useEffect, useState } from 'react';
import { listCourses } from '../services/course.service.js';

const LIMIT = 48;

/** Published courses plus the instructors who teach them, straight from the API. */
export function useCatalog() {
  const [state, setState] = useState({ status: 'loading', courses: [], total: 0 });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    listCourses({ sort: 'popular', limit: LIMIT })
      .then((res) => {
        const courses = res?.items ?? res?.data?.items ?? [];
        if (alive) setState({ status: 'ready', courses, total: res?.total ?? res?.data?.total ?? courses.length });
      })
      .catch(() => alive && setState({ status: 'error', courses: [], total: 0 }));
    return () => { alive = false; };
  }, [attempt]);

  const retry = useCallback(() => { setState((s) => ({ ...s, status: 'loading' })); setAttempt((n) => n + 1); }, []);

  const byId = new Map();
  state.courses.forEach((c) => {
    const id = c.instructor?._id ?? c.instructor?.id;
    if (!id) return;
    if (!byId.has(id)) byId.set(id, { teacher: c.instructor, courses: [] });
    byId.get(id).courses.push(c);
  });

  return { ...state, retry, teachers: [...byId.values()], complete: state.total <= state.courses.length };
}
