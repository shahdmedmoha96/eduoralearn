/**
 * Public course detail page — `/courses/:slug`.
 */

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import {
  CourseDetailSkeleton,
  CourseHero,
  CurriculumOutline,
  EnrollmentCard,
} from '../../components/course/index.js';
import { JsonLd, Seo } from '../../components/seo/index.js';
import {
  Alert,
  Avatar,
  Button,
  EmptyState,
  Icon,
  Modal,
  Spinner,
  Tabs,
  toast,
} from '../../components/ui/index.js';
import { useAuth } from '../../context/useAuth.js';
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js';
import { useLang } from '../../i18n/useLang.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import * as courseService from '../../services/course.service.js';
import * as enrollmentService from '../../services/enrollment.service.js';
import * as progressService from '../../services/progress.service.js';
import { ROLES, ROUTES } from '../../utils/constants.js';
import { formatSeconds } from '../../utils/formatDuration.js';
import { lazyWithReload } from '../../utils/lazyWithReload.js';

const ReactPlayer = lazyWithReload(() => import('react-player'));

const TAB_ITEMS = [
  { id: 'overview', label: 'Overview', ar: 'نظرة عامة' },
  { id: 'curriculum', label: 'Curriculum', ar: 'المنهج' },
  { id: 'instructor', label: 'Instructor', ar: 'المدرس' },
  { id: 'reviews', label: 'Reviews', ar: 'التقييمات' },
];

const formatPrice = (price) => {
  const numeric = Number(price);
  if (!Number.isFinite(numeric) || numeric <= 0) return null;
  return new Intl.NumberFormat('ar-EG-u-nu-latn', {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 0,
  }).format(numeric);
};

const findFirstPreviewLesson = (sections) => {
  for (const section of sections ?? []) {
    for (const lesson of section.lessons ?? []) {
      if (lesson.isFreePreview && lesson.type === 'video' && lesson.videoUrl) {
        return lesson;
      }
    }
  }
  return null;
};

export default function CourseDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin } = useAuth();
  const { L, ar } = useLang();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const [state, setState] = useState({
    status: 'loading',
    course: null,
    sections: [],
    enrollment: null,
    progress: null,
    error: null,
    notFound: false,
  });
  const [activeTab, setActiveTab] = useState('overview');
  const [enrolling, setEnrolling] = useState(false);
  const [previewLesson, setPreviewLesson] = useState(null);

  const requestId = useRef(0);

  const course = state.course;
  const title = (ar && course?.titleAr) || course?.title || L('Course', 'كورس');
  useDocumentTitle(title);

  const loadCourse = useCallback(async () => {
    if (!slug) return;
    requestId.current += 1;
    const myId = requestId.current;
    setState((prev) => ({ ...prev, status: 'loading', error: null, notFound: false }));

    try {
      const [courseResp, curriculumResp] = await Promise.all([
        courseService.getCourseBySlug(slug),
        courseService.getCurriculum(slug),
      ]);

      if (myId !== requestId.current) return;

      const course = courseResp?.course ?? courseResp?.data ?? courseResp;
      const sections =
        curriculumResp?.data?.sections ??
        curriculumResp?.sections ??
        [];

      let enrollment = null;
      let progress = null;
      if (isAuthenticated && course?._id) {
        try {
          const enrollmentResp = await enrollmentService.getEnrollmentForCourse(
            course._id,
          );
          enrollment =
            enrollmentResp?.enrollment ??
            enrollmentResp?.data ??
            enrollmentResp ??
            null;
        } catch {
          enrollment = null;
        }

        if (enrollment) {
          try {
            const progressResp = await progressService.getCourseProgress(
              course._id,
            );
            progress = progressResp?.data ?? progressResp ?? null;
          } catch {
            progress = null;
          }
        }
      }

      if (myId !== requestId.current) return;
      setState({
        status: 'ready',
        course,
        sections,
        enrollment,
        progress,
        error: null,
        notFound: false,
      });
    } catch (error) {
      if (myId !== requestId.current) return;
      const status = error?.response?.status;
      setState({
        status: 'error',
        course: null,
        sections: [],
        enrollment: null,
        progress: null,
        error: error?.message ?? L('Could not load this course.', 'تعذر تحميل الكورس.'),
        notFound: status === 404,
      });
    }
  }, [slug, isAuthenticated, L]);

  useEffect(() => {
    loadCourse();
  }, [loadCourse]);

  useEffect(() => {
    setActiveTab('overview');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  const sections = state.sections;

  const isOwner = useMemo(() => {
    if (!user || !course) return false;
    const ownerId =
      typeof course.instructor === 'string'
        ? course.instructor
        : course.instructor?._id ?? course.instructor?.id;
    return (
      ownerId &&
      String(ownerId) === String(user._id ?? user.id) &&
      (user.role === ROLES.instructor || user.role === ROLES.admin)
    );
  }, [course, user]);

  const previewCandidate = useMemo(
    () => findFirstPreviewLesson(sections),
    [sections],
  );

  const courseJsonLd = useMemo(() => {
    if (!course) return null;
    const instructorName =
      typeof course.instructor === 'object' ? course.instructor?.name : null;
    return {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: course.title,
      description: course.shortDescription || course.description,
      provider: {
        '@type': 'Organization',
        name: import.meta.env.VITE_APP_NAME || 'EduoraLearn',
        sameAs:
          typeof window !== 'undefined' ? window.location.origin : undefined,
      },
      ...(instructorName && {
        instructor: { '@type': 'Person', name: instructorName },
      }),
      ...(course.thumbnail?.url && { image: course.thumbnail.url }),
      ...(course.language && { inLanguage: course.language }),
    };
  }, [course]);

  const handleEnroll = useCallback(async () => {
    if (!course?._id) return;
    setEnrolling(true);
    try {
      const resp = await enrollmentService.enroll(course._id);
      const enrollment =
        resp?.enrollment ?? resp?.data ?? resp ?? { courseId: course._id };
      toast.success(
        L("You're enrolled — happy learning!", 'تم اشتراكك — نتمنى لك تعلمًا ممتعًا!'),
      );
      setState((prev) => ({ ...prev, enrollment }));
      navigate(ROUTES.courseLearn(course.slug));
    } catch (error) {
      toast.error(
        error?.response?.data?.message ??
          L('Could not enroll. Please try again.', 'تعذر إكمال الاشتراك. حاول مرة أخرى.'),
      );
    } finally {
      setEnrolling(false);
    }
  }, [course, navigate, L]);

  if (state.status === 'loading') {
    return <CourseDetailSkeleton />;
  }

  if (state.notFound || (state.status === 'error' && !course)) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20">
        <EmptyState
          icon="Compass"
          title={L('Course not found', 'الكورس غير موجود')}
          description={L(
            'This course may have been unpublished or the link is broken. Try browsing the catalog instead.',
            'قد يكون هذا الكورس غير منشور أو أن الرابط غير صحيح. جرّب تصفح الكورسات بدلًا من ذلك.',
          )}
          action={
            <Link to={ROUTES.catalog}>
              <Button>{L('Browse courses', 'تصفح الكورسات')}</Button>
            </Link>
          }
        />
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20">
        <Alert variant="danger" title={L("We couldn't load this course", 'تعذر تحميل هذا الكورس')}>
          {state.error}
        </Alert>
        <div className="mt-6 flex justify-center">
          <Button onClick={loadCourse} leftIcon={<Icon name="RefreshCw" size={16} />}>
            {L('Try again', 'حاول مرة أخرى')}
          </Button>
        </div>
      </div>
    );
  }

  const enrollmentCardProps = {
    course,
    enrollment: state.enrollment,
    progress: state.progress,
    isAuthenticated,
    isOwner,
    enrolling,
    onEnroll: handleEnroll,
    previewLesson: previewCandidate,
    onPreview: setPreviewLesson,
  };

  const priceLabel = formatPrice(course.price);
  const isFree = priceLabel === null;
  const localizedTabs = TAB_ITEMS.map((tab) => ({ ...tab, label: L(tab.label, tab.ar) }));

  return (
    <div className="pb-24 lg:pb-12">
      <Seo
        title={title}
        description={
          (ar && (course.shortDescriptionAr || course.descriptionAr)) ||
          course.shortDescription ||
          course.description?.slice(0, 200)
        }
        image={course.thumbnail?.url}
        url={`/courses/${course.slug}`}
        type="article"
      />
      <JsonLd data={courseJsonLd} />

      <CourseHero course={course} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
          <main className="min-w-0 pt-8">
            {!isDesktop && (
              <div className="mb-8">
                <EnrollmentCard {...enrollmentCardProps} />
              </div>
            )}

            <Tabs value={activeTab} onChange={setActiveTab} items={localizedTabs}>
              {activeTab === 'overview' && <OverviewTab course={course} />}
              {activeTab === 'curriculum' && (
                <CurriculumOutline
                  sections={sections}
                  isEnrolled={Boolean(state.enrollment)}
                  isOwner={isOwner}
                  isAdmin={isAdmin}
                  onPreview={setPreviewLesson}
                />
              )}
              {activeTab === 'instructor' && (
                <InstructorTab instructor={course.instructor} />
              )}
              {activeTab === 'reviews' && <ReviewsTab />}
            </Tabs>
          </main>

          {isDesktop && (
            <aside className="relative">
              <div className="sticky top-20 -mt-32">
                <EnrollmentCard {...enrollmentCardProps} />
              </div>
            </aside>
          )}
        </div>
      </div>

      {!isDesktop && (
        <MobileEnrollmentBar
          course={course}
          enrollment={state.enrollment}
          isAuthenticated={isAuthenticated}
          isOwner={isOwner}
          enrolling={enrolling}
          onEnroll={handleEnroll}
          isFree={isFree}
          priceLabel={priceLabel}
        />
      )}

      <PreviewModal
        lesson={previewLesson}
        onClose={() => setPreviewLesson(null)}
      />
    </div>
  );
}

function OverviewTab({ course }) {
  const { L, ar } = useLang();
  const outcomes = (ar && course.lessonsAr?.length ? course.lessonsAr : null) ||
    (ar && course.learningOutcomesAr?.length ? course.learningOutcomesAr : null) ||
    course.learningOutcomes ||
    (ar ? course.lessonsAr : null) ||
    [];
  const showOutcomes = ar
    ? (course.lessonsAr?.length > 0 || course.learningOutcomesAr?.length > 0)
    : course.learningOutcomes?.length > 0;
  const requirements = (ar && course.requirementsAr?.length)
    ? course.requirementsAr
    : course.requirements || [];
  const description = (ar && (course.longDescriptionAr || course.descriptionAr)) ||
    course.longDescription || course.description;
  const tags = (ar && course.tagsAr?.length) ? course.tagsAr : course.tags || [];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0">
        {showOutcomes && (
          <section
            aria-labelledby="learn-heading"
            className="rounded-2xl border border-border bg-bg-subtle p-6 mb-8"
          >
            <h2
              id="learn-heading"
              className="text-lg font-semibold text-text mb-4"
            >
              {L("What you'll learn", 'ماذا ستتعلم')}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {outcomes.map((outcome, index) => (
                <li
                  key={`${outcome}-${index}`}
                  className="flex items-start gap-2 text-sm text-text"
                >
                  <Icon
                    name="Check"
                    size={16}
                    className="mt-0.5 shrink-0 text-success"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="description-heading" className="mb-8">
          <h2
            id="description-heading"
            className="text-lg font-semibold text-text mb-3"
          >
            {L('About this course', 'عن هذا الكورس')}
          </h2>
          <div className="prose prose-sm max-w-none whitespace-pre-line text-text-muted leading-relaxed">
            {description || L(
              "The instructor hasn't added a description yet. Check the curriculum below for a sense of what's covered.",
              'لم يضف المدرس وصفًا بعد. اطلع على المنهج بالأسفل لمعرفة ما سيتم تغطيته.',
            )}
          </div>
        </section>

        {requirements.length > 0 && (
          <section aria-labelledby="requirements-heading" className="mb-8">
            <h2
              id="requirements-heading"
              className="text-lg font-semibold text-text mb-3"
            >
              {L('Requirements', 'المتطلبات')}
            </h2>
            <ul className="space-y-2 text-sm text-text-muted">
              {requirements.map((requirement, index) => (
                <li
                  key={`${requirement}-${index}`}
                  className="flex items-start gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-text-subtle"
                  />
                  <span>{requirement}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {tags.length > 0 && (
          <section aria-labelledby="tags-heading">
            <h2
              id="tags-heading"
              className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3"
            >
              {L('Topics', 'المواضيع')}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border bg-bg-subtle px-3 py-1 text-xs text-text-muted"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <aside className="space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          {L('At a glance', 'لمحة سريعة')}
        </h3>
        <dl className="rounded-xl border border-border bg-bg-subtle divide-y divide-border text-sm">
          <FactRow icon="PlayCircle" label={L('Lessons', 'الدروس')} value={course.totalLessons ?? 0} />
          <FactRow
            icon="Clock"
            label={L('Duration', 'المدة')}
            value={formatSeconds(course.totalDuration)}
          />
          <FactRow
            icon="Users"
            label={L('Students', 'الطلاب')}
            value={(course.enrollmentCount ?? 0).toLocaleString()}
          />
          {course.language && (
            <FactRow
              icon="Languages"
              label={L('Language', 'اللغة')}
              value={ar ? (course.language.toUpperCase() === 'AR' ? 'العربية' : 'الإنجليزية') : course.language.toUpperCase()}
            />
          )}
        </dl>
      </aside>
    </div>
  );
}

function FactRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <Icon name={icon} size={16} className="text-text-muted" />
      <dt className="flex-1 text-text-muted">{label}</dt>
      <dd className="font-medium text-text">{value}</dd>
    </div>
  );
}

function InstructorTab({ instructor }) {
  const { L, ar } = useLang();
  if (!instructor) {
    return (
      <p className="text-sm text-text-muted">
        {L('Instructor profile is not available.', 'ملف المدرس غير متاح حاليًا.')}
      </p>
    );
  }

  const instructorId = instructor._id ?? instructor.id;
  const instructorName = (ar && instructor.nameAr) || instructor.name;
  const instructorHeadline = (ar && instructor.headlineAr) || instructor.headline;

  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
      <Avatar size="xl" src={instructor.avatar} name={instructorName} />
      <div className="flex-1 min-w-0">
        <h2 className="text-xl font-semibold text-text">{instructorName}</h2>
        {instructorHeadline && (
          <p className="mt-1 text-sm text-text-muted">{instructorHeadline}</p>
        )}
        {instructor.bio && (
          <p className="mt-4 text-sm text-text-muted leading-relaxed whitespace-pre-line">
            {instructor.bio}
          </p>
        )}
        {instructorId && (
          <div className="mt-5">
            <Link to={ROUTES.profile(instructorId)}>
              <Button
                variant="outline"
                size="sm"
                rightIcon={<Icon name="ArrowRight" size={14} />}
              >
                {L('View public profile', 'عرض الملف العام')}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function ReviewsTab() {
  const { L } = useLang();
  return (
    <EmptyState
      icon="Star"
      title={L('Reviews are coming soon', 'التقييمات قريبًا')}
      description={L(
        "Once learners start finishing this course you'll see their feedback here.",
        'بمجرد أن ينهي الطلاب هذا الكورس ستظهر آراؤهم هنا.',
      )}
      size="sm"
    />
  );
}

function MobileEnrollmentBar({
  course,
  enrollment,
  isAuthenticated,
  isOwner,
  enrolling,
  onEnroll,
  isFree,
  priceLabel,
}) {
  const { L } = useLang();
  const isEnrolled = Boolean(enrollment);

  let cta;
  if (isOwner) {
    cta = (
      <Link to={ROUTES.instructorCourseEdit(course._id ?? course.id)} className="block">
        <Button variant="outline" className="w-full">
          {L('Edit course', 'تعديل الكورس')}
        </Button>
      </Link>
    );
  } else if (isEnrolled) {
    cta = (
      <Link to={ROUTES.courseLearn(course.slug)} className="block">
        <Button className="w-full" rightIcon={<Icon name="ArrowRight" size={16} />}>
          {L('Continue', 'تابع')}
        </Button>
      </Link>
    );
  } else if (!isAuthenticated) {
    const nextHref = `${ROUTES.register}?next=${encodeURIComponent(
      ROUTES.courseDetail(course.slug),
    )}`;
    return (
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 backdrop-blur-md p-3 lg:hidden">
        <Link to={nextHref} className="block">
          <Button className="w-full">{L('Sign up to enroll', 'سجّل للاشتراك')}</Button>
        </Link>
      </div>
    );
  } else {
    cta = (
      <Button className="w-full" loading={enrolling} onClick={onEnroll}>
        {isFree
          ? L('Enroll for free', 'اشترك مجانًا')
          : L(`Enroll · ${priceLabel}`, `اشترك · ${priceLabel}`)}
      </Button>
    );
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 backdrop-blur-md p-3 lg:hidden">
      <div className="flex items-center gap-3">
        {!isEnrolled && !isOwner && (
          <span className={['shrink-0 text-lg font-semibold tracking-tight', isFree ? 'text-success' : 'text-text'].join(' ')}>
            {isFree ? L('Free', 'مجاني') : priceLabel}
          </span>
        )}
        <div className="flex-1">{cta}</div>
      </div>
    </div>
  );
}

function PreviewModal({ lesson, onClose }) {
  const { L, ar } = useLang();
  return (
    <Modal
      open={Boolean(lesson)}
      onClose={onClose}
      title={(ar && lesson?.titleAr) || lesson?.title || L('Preview lesson', 'درس معاينة')}
      size="xl"
    >
      {lesson?.videoUrl ? (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
          <Suspense
            fallback={
              <div className="absolute inset-0 flex items-center justify-center text-white">
                <Spinner label={L('Loading player…', 'جارٍ تحميل المشغّل...')} />
              </div>
            }
          >
            <ReactPlayer
              src={lesson.videoUrl}
              controls
              playing
              width="100%"
              height="100%"
              style={{ position: 'absolute', inset: 0 }}
            />
          </Suspense>
        </div>
      ) : (
        <p className="text-sm text-text-muted">
          {L('No preview is available for this lesson.', 'لا تتوفر معاينة لهذا الدرس.')}
        </p>
      )}
    </Modal>
  );
}
