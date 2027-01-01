// Simulated REST API. Remove the import in main.jsx to use the real Laravel API.
import api from './axios.js';
import { courses, instructors } from '../data/catalog.js';
import content from '../data/lessonContent.json';

const KEY_USER = 'svx-demo-user';
const KEY_ENROLLMENTS = 'svx-demo-enrollments';

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode / disabled storage — degrade to in-memory for this session.
  }
};

const userFor = (email = 'student@demo.test') => {
  const role = ['admin', 'instructor'].find((r) => email.startsWith(r)) ?? 'student';
  return {
    _id: role,
    id: role,
    name: `Demo ${role}`,
    email,
    role,
    headline: '',
    bio: '',
    avatar: '',
    avatarUrl: '',
    isEmailVerified: true,
    preferences: {},
  };
};

const getDemoUser = () => {
  const email = localStorage.getItem('svx-email') ?? 'student@demo.test';
  const stored = readJSON(KEY_USER, null);
  if (stored && stored.email === email) return stored;
  const user = userFor(email);
  writeJSON(KEY_USER, user);
  return user;
};

const saveDemoUser = (user) => {
  writeJSON(KEY_USER, user);
  return user;
};

const courseById = (id) =>
  courses.find((c) => String(c._id) === String(id) || String(c.slug) === String(id));

const allLessons = courses.flatMap((c) =>
  c.sections.flatMap((s) => s.lessons.map((l) => ({ ...l, courseId: c._id }))),
);

const findLesson = (lessonId) =>
  allLessons.find((l) => String(l._id) === String(lessonId));

const defaultEnrollments = () => {
  const out = {};
  [1, 0, 2].forEach((i, n) => {
    const course = courses[i];
    const lessonIds = course.sections[0].lessons.map((l) => l._id);
    const completed = lessonIds.slice(0, [2, 1, 3][n]);
    out[course._id] = {
      _id: `e${n}`,
      courseId: course._id,
      progressPercent: Math.round((completed.length / lessonIds.length) * 100),
      completedLessons: completed,
      lastAccessedLesson: lessonIds[Math.min(completed.length, lessonIds.length - 1)],
      enrolledAt: '2026-11-01',
      completedAt: n === 2 ? '2026-12-10' : null,
    };
  });
  return out;
};

const getEnrollments = () => {
  const stored = readJSON(KEY_ENROLLMENTS, null);
  if (stored && typeof stored === 'object') return stored;
  const fresh = defaultEnrollments();
  writeJSON(KEY_ENROLLMENTS, fresh);
  return fresh;
};

const saveEnrollments = (map) => {
  writeJSON(KEY_ENROLLMENTS, map);
  return map;
};

const progressOf = (entry, course) => {
  const total = course ? course.totalLessons : (entry?.completedLessons?.length ?? 0);
  const completed = entry?.completedLessons ?? [];
  return {
    progressPercent: total ? Math.round((completed.length / total) * 100) : 0,
    completedLessons: completed,
    lastAccessedLesson: entry?.lastAccessedLesson ?? null,
  };
};

const pack = (items) => ({ items, total: items.length, totalPages: 1, data: { items, total: items.length, totalPages: 1 } });

const KEY_ATTEMPTS = 'svx-demo-attempts';

function quizRoute(path, body) {
  const match = path.match(/^\/quizzes\/q(\d+)-(\d+)(\/submit|\/best\/mine)?$/);
  if (!match) return null;
  const [, c, n, sub] = match;
  const questions = content[c]?.quizzes[n];
  if (!questions) return null;
  const id = `q${c}-${n}`;
  const attempts = readJSON(KEY_ATTEMPTS, {});

  if (sub === '/best/mine') return { data: attempts[id] ?? null };

  if (sub === '/submit') {
    const perQuestion = questions.map((q, i) => ({
      correct: body.answers?.[i] === q.correctIndex,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    }));
    const correctCount = perQuestion.filter((p) => p.correct).length;
    const score = Math.round((correctCount / questions.length) * 100);
    const previous = attempts[id] ?? { best: 0, attempts: 0 };
    attempts[id] = { best: Math.max(previous.best, score), attempts: previous.attempts + 1 };
    writeJSON(KEY_ATTEMPTS, attempts);
    return { success: true, score, correctCount, totalQuestions: questions.length, passed: score >= 50, perQuestion };
  }

  return {
    quiz: {
      _id: id,
      lessonId: `l${c}-${n}`,
      title: `اختبار: ${courses[c].lessonsAr[n]}`,
      passingScore: 50,
      timeLimitSeconds: 0,
      questions: questions.map(({ question, options }, i) => ({ _id: `${id}-${i}`, question, options })),
    },
  };
}

function route(method, path, params, body) {
  if (path.startsWith('/quizzes/')) return quizRoute(path, body);
  if (method === 'get' && path === `/users/${getDemoUser()._id}`) return { user: getDemoUser() };

  // Instructor view of a demo quiz (read-only: edits are not saved without a server).
  const builder = path.match(/^\/lessons\/l(\d+)-(\d+)\/quiz$/);
  if (builder && method === 'get') {
    const [, c, n] = builder;
    const questions = content[c]?.quizzes[n];
    const lesson = findLesson(`l${c}-${n}`);
    if (questions && lesson) {
      return {
        lesson,
        quiz: {
          _id: `q${c}-${n}`,
          title: `اختبار: ${courses[c].lessonsAr[n]}`,
          passingScore: 50,
          timeLimitSeconds: 0,
          questions,
        },
      };
    }
  }

  // --- Auth / profile ---------------------------------------------------
  if (path === '/auth/login' || path === '/auth/register') {
    const email = body.email ?? 'student@demo.test';
    localStorage.setItem('svx-email', email);
    return { success: true, token: 'demo', user: saveDemoUser(userFor(email)) };
  }
  if (path.startsWith('/auth/refresh')) {
    return { success: true, token: 'demo', user: getDemoUser() };
  }
  if (path === '/auth/me') {
    if (method === 'get') return { success: true, user: getDemoUser() };
    if (method === 'patch') {
      const user = saveDemoUser({ ...getDemoUser(), ...body });
      return { success: true, user };
    }
    if (method === 'delete') return { success: true, message: 'Account deleted.' };
  }
  if (path === '/auth/me/password' && method === 'patch') {
    return { success: true, message: 'Password updated.', token: 'demo' };
  }
  if (path === '/auth/logout' || path === '/auth/logout-all') {
    return { success: true, message: 'Logged out.' };
  }
  if (path === '/auth/resend-verification' || path.startsWith('/auth/verify-email') ||
      path === '/auth/forgot-password' || path.startsWith('/auth/reset-password')) {
    return { success: true, message: 'Done.' };
  }
  if (path === '/users/me') return { user: getDemoUser() };
  if (path === '/users/me/preferences' && method === 'patch') {
    const user = saveDemoUser({
      ...getDemoUser(),
      preferences: { ...(getDemoUser().preferences ?? {}), ...body },
    });
    return { success: true, user, data: user };
  }

  // --- Catalog ----------------------------------------------------------
  if (path === '/courses/mine') return pack(courses.slice(0, 3));
  if (path.startsWith('/admin/courses')) return pack(path.endsWith('/pending') ? courses.slice(3, 5) : courses);
  if (path === '/admin/users') return pack(['student', 'instructor', 'admin'].map((r) => userFor(`${r}@demo.test`)));
  if (path === '/admin/stats') return {
    data: {
      users: { total: 1284, activeToday: 96 },
      courses: { total: 6, published: 6, pending: 0, draft: 0, rejected: 0, archived: 0 },
      enrollments: { total: 5120, last7Days: 214 },
      quizAttempts: { total: 1890, passRate: 82 },
    },
  };
  if (path === '/courses') {
    const q = (params.search ?? params.q ?? '').toLowerCase();
    let list = courses.filter((c) =>
      `${c.title} ${c.titleAr ?? ''} ${c.description ?? ''} ${c.descriptionAr ?? ''}`.toLowerCase().includes(q) &&
      (!params.category || String(params.category).includes(c.category)) &&
      (!params.level || String(params.level).includes(c.level)));
    if (/price/.test(params.sort ?? '')) {
      list = [...list].sort((a, b) => (/desc|^-/.test(params.sort) ? b.price - a.price : a.price - b.price));
    }
    const limit = Number(params.limit ?? 12), page = Number(params.page ?? 1);
    const out = { items: list.slice((page - 1) * limit, page * limit), total: list.length, totalPages: Math.ceil(list.length / limit) || 1 };
    return { ...out, data: out };
  }
  if (path === '/courses/categories') return { data: { items: courses.map((c) => ({ category: c.category, count: 1 })) } };

  // --- Enrollments & progress -------------------------------------------
  if (path === '/enrollments/mine') {
    const map = getEnrollments();
    const items = Object.values(map).map((e) => ({
      ...e,
      course: courseById(e.courseId),
      courseId: courseById(e.courseId) ?? e.courseId,
    })).filter((e) => e.course);
    return pack(items);
  }
  const enrollmentMatch = path.match(/^\/courses\/([^/]+)\/enrollment$/);
  if (enrollmentMatch && method === 'get') {
    const course = courseById(enrollmentMatch[1]);
    const entry = course ? getEnrollments()[course._id] : null;
    if (!entry) return null; // adapter turns this into 404 → "not enrolled"
    return { enrollment: entry, data: { enrollment: entry } };
  }
  const enrollMatch = path.match(/^\/courses\/([^/]+)\/enroll$/);
  if (enrollMatch) {
    const course = courseById(enrollMatch[1]);
    if (!course) return null;
    const map = getEnrollments();
    if (method === 'delete') {
      delete map[course._id];
      saveEnrollments(map);
      return { success: true };
    }
    if (method === 'post') {
      if (!map[course._id]) {
        map[course._id] = {
          _id: `e-${Date.now()}`,
          courseId: course._id,
          completedLessons: [],
          lastAccessedLesson: course.sections[0].lessons[0]?._id ?? null,
          enrolledAt: new Date().toISOString().slice(0, 10),
          completedAt: null,
        };
        saveEnrollments(map);
      }
      const entry = map[course._id];
      return { enrollment: entry, data: { enrollment: entry }, success: true };
    }
  }
  const progressMatch = path.match(/^\/courses\/([^/]+)\/progress$/);
  if (progressMatch && method === 'get') {
    const course = courseById(progressMatch[1]);
    const entry = course ? getEnrollments()[course._id] : null;
    const progress = progressOf(entry, course);
    return { ...progress, data: progress };
  }
  const certificateMatch = path.match(/^\/courses\/([^/]+)\/certificate$/);
  if (certificateMatch && method === 'post') {
    return { success: true, certificate: { issuedAt: new Date().toISOString() } };
  }

  // --- Lesson completion / last accessed --------------------------------
  const lessonAction = path.match(/^\/lessons\/([^/]+)\/(complete|access)$/);
  if (lessonAction) {
    const lesson = findLesson(lessonAction[1]);
    if (!lesson) return null;
    const map = getEnrollments();
    const entry = map[lesson.courseId] ?? {
      _id: `e-${Date.now()}`,
      courseId: lesson.courseId,
      completedLessons: [],
      lastAccessedLesson: null,
      enrolledAt: new Date().toISOString().slice(0, 10),
      completedAt: null,
    };
    const completed = new Set((entry.completedLessons ?? []).map(String));
    if (lessonAction[2] === 'complete') {
      if (method === 'post') completed.add(String(lesson._id));
      else completed.delete(String(lesson._id));
      entry.completedLessons = [...completed];
    } else if (method === 'post' && lessonAction[2] === 'access') {
      entry.lastAccessedLesson = lesson._id;
    }
    map[lesson.courseId] = entry;
    saveEnrollments(map);
    const course = courseById(lesson.courseId);
    return { success: true, progress: progressOf(entry, course), ...progressOf(entry, course) };
  }

  // --- Users / instructors ----------------------------------------------
  const teacher = instructors.find((p) => path === `/users/${p._id}`);
  if (teacher) return { user: { ...teacher, nameAr: teacher.nameAr, role: 'instructor', headline: teacher.role, headlineAr: teacher.roleAr } };
  const by = instructors.find((p) => path === `/instructors/${p._id}/courses`);
  if (by) return { data: courses.filter((c) => c.instructor._id === by._id), items: courses.filter((c) => c.instructor._id === by._id) };

  // --- Course detail & curriculum ---------------------------------------
  const [, slug, sub] = path.match(/^\/courses\/([^/]+)(\/curriculum)?$/) ?? [];
  const course = courses.find((c) => c.slug === slug);
  if (course) {
    if (sub) return { sections: course.sections, data: { sections: course.sections } };
    // Include both `course` and `data` aliases so every caller's shape works.
    return { ...course, course, data: course };
  }

  if (method !== 'get') return null;
  return null;
}

const makeError = (status, message, config) => {
  const error = new Error(message);
  error.config = config;
  error.response = { status, data: { message }, headers: {}, config };
  return error;
};

api.defaults.adapter = async (config) => {
  const body = typeof config.data === 'string'
    ? (config.data ? JSON.parse(config.data) : {})
    : (config.data ?? {});
  const data = route(config.method?.toLowerCase(), config.url, config.params ?? {}, body);
  if (data) return { data, status: 200, statusText: 'OK', headers: {}, config };
  throw makeError(404, 'Not found in the demo.', config);
};
