import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { CourseCard } from '../course/CourseCard.jsx';
import { CourseCardSkeleton } from '../course/CourseCardSkeleton.jsx';
import TeacherCard from './TeacherCard.jsx';
import Testimonials from './Testimonials.jsx';
import { Avatar, Button, EmptyState, Icon } from '../ui/index.js';
import { useAuth } from '../../context/useAuth.js';
import { useCatalog } from '../../hooks/useCatalog.js';
import { useLang } from '../../i18n/useLang.js';
import { SUBJECTS } from '../../config/subjects.js';
import { ROUTES } from '../../utils/constants.js';
import { plural } from '../../utils/plural.js';

const Heading = ({ title, text, children }) => (
  <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h2 className="h-section">{title}</h2>
      {text && <p className="lede mt-2">{text}</p>}
    </div>
    {children}
  </div>
);

export default function HomeShowcase() {
  const { L, ar } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const { status, courses, teachers, total, complete, retry } = useCatalog();
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState('');

  // Supports /#subjects from other pages.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [location.key, location.hash]);

  const name = (c) => (ar && c.titleAr) || c.title;
  const featured = courses[active] ?? courses[0];
  const lessons = featured
    ? (ar && featured.lessonsAr) || featured.sections?.flatMap((s) => s.lessons).map((l) => l.title) || []
    : [];
  const thumb = featured?.thumbnail?.url ?? featured?.thumbnail;
  // Demo photo slots get a separate banner image so the card photo is not repeated.
  const featuredSrc = thumb?.startsWith('/images/courses/') ? `/images/banners/featured-${featured.slug}.webp` : thumb;

  const countFor = (id) => courses.filter((c) => c.category === id).length;
  const stats = complete && courses.length ? [
    [total, L('courses', plural(total, 'كورس', 'كورسات'))],
    [teachers.length, L('teachers', plural(teachers.length, 'مدرس', 'مدرسين'))],
    [new Set(courses.map((c) => c.category)).size, L('subjects', 'مواد')],
  ] : [];

  const start = isAuthenticated ? ROUTES.dashboard : ROUTES.register;
  const search = (e) => {
    e.preventDefault();
    navigate(`/courses?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      <section className="shell grid grid-cols-1 items-center gap-12 py-10 lg:grid-cols-[1.15fr_1fr] lg:py-16">
        <div>
          <h1 className="h-display">{L('Learn smart, and build your future with confidence.', 'اتعلم بذكاء، واصنع مستقبلك بثقة.')}</h1>
          <p className="lede mt-5">{L('Your learning journey starts here. Discover courses, study with specialist teachers and reach your goals step by step.', 'رحلتك التعليمية تبدأ من هنا. اكتشف كورسات مميزة، وتعلم مع مدرسين متخصصين، وحقق أهدافك خطوة بخطوة.')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={start} className="btn btn-primary">{L('Start learning now', 'ابدأ التعلم الآن')}</Link>
            <Link to={ROUTES.catalog} className="btn btn-ghost">{L('Explore courses', 'استكشف الكورسات')}</Link>
          </div>
          <form onSubmit={search} role="search" className="surface mt-8 flex max-w-lg items-center gap-2 p-2">
            <span className="ps-2 text-text-muted"><Icon name="Search" size={18} /></span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label={L('Search courses', 'ابحث عن كورس')} placeholder={L('Which subject are you looking for?', 'بتدور على مادة إيه؟')} className="min-w-0 flex-1 bg-transparent px-1" />
            <button className="btn btn-ghost min-h-11">{L('Search', 'ابحث')}</button>
          </form>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div aria-hidden="true" className="arch on-forest absolute -top-4 bottom-4 -start-4 end-4 -z-10" />
          <div className="photo arch aspect-4/5 shadow-lg">
            <img src="/images/hero/students-studying.webp" alt={L('Egyptian students studying together', 'طلاب مصريين بيذاكروا مع بعض')} width="1200" height="1500" fetchPriority="high" />
          </div>
        </div>
      </section>

      {stats.length > 0 && (
        <section aria-label={L('Platform in numbers', 'المنصة بالأرقام')} className="on-forest">
          <dl className="shell grid grid-cols-3 py-8 text-center">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-white/80">{label}</dt>
                <dd className="text-4xl font-bold text-lime">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section id="subjects" className="shell section">
        <Heading title={L('Pick your subject', 'اختار مادتك')} />
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {SUBJECTS.map((s) => (
            <li key={s.id}>
              <Link to={`${ROUTES.catalog}?category=${s.id}`} className="lift relative block overflow-hidden rounded-2xl">
                <div className="photo aspect-4/5 sm:aspect-4/3"><img src={`/images/subjects/${s.id}.webp`} alt="" loading="lazy" width="1200" height="900" /></div>
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#04271d] via-[#04271dcc] to-transparent p-4 pt-12 text-white sm:p-5">
                  <h3 className="text-lg font-bold sm:text-2xl">{L(s.en, s.ar)}</h3>
                  {complete && status === 'ready' && <p className="text-sm text-lime">{countFor(s.id)} {L('courses', plural(countFor(s.id), 'كورس', 'كورسات'))}</p>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-bg-muted">
        <div className="shell section grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="h-section">{L('Why Eduora Learn?', 'ليه Eduora Learn؟')}</h2>
            <p className="lede mt-3">{L('Everything you need to study one subject properly, in one place.', 'كل اللي محتاجه عشان تذاكر المادة صح، في مكان واحد.')}</p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {[
              ['GraduationCap', L('Subject specialists', 'متخصصون في التعليم'), L('Each course is taught by a teacher of that subject.', 'كل كورس بيشرحه مدرس متخصص في مادته.')],
              ['ListChecks', L('Organised content', 'محتوى تعليمي منظم'), L('Lessons in a clear order, so you know what comes next.', 'دروس مترتبة، فتعرف دايمًا الخطوة الجاية.')],
              ['CheckCircle2', L('Quizzes and feedback', 'اختبارات وتقييم مستمر'), L('Check your understanding as you go.', 'اتأكد من فهمك أول بأول.')],
              ['LineChart', L('Progress tracking', 'متابعة التقدم الدراسي'), L('See where you stopped and get a certificate when you finish.', 'اعرف وقفت فين، واستلم شهادتك لما تخلص.')],
            ].map(([icon, title, text]) => (
              <li key={icon} className="border-t border-border-strong py-6">
                <span className="text-primary"><Icon name={icon} size={30} /></span>
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="text-text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {featured && (
        <section className="shell section">
          <Heading title={L('Featured course', 'كورس مميز')} text={L('Choose a course to see what you will study.', 'اختار كورس وشوف هتذاكر فيه إيه.')} />
          <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1" role="group" aria-label={L('Preview a course', 'معاينة كورس')}>
            {courses.slice(0, 6).map((c, i) => (
              <button key={c.slug} type="button" aria-pressed={c === featured} onClick={() => setActive(i)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium ${c === featured ? 'border-transparent bg-primary text-primary-fg' : 'border-border-strong hover:bg-bg-muted'}`}>
                {name(c)}
              </button>
            ))}
          </div>
          <div className="on-forest grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-[1.1fr_1fr]">
            <div className="photo min-h-64"><img key={featuredSrc} src={featuredSrc || '/images/placeholder.svg'} alt="" loading="lazy" width="1400" height="1050" /></div>
            <div className="p-6 sm:p-10">
              <h3 className="text-2xl font-bold">{name(featured)}</h3>
              {featured.instructor && (
                <p className="mt-3 flex items-center gap-3"><Avatar size="md" src={featured.instructor.avatar} name={featured.instructor.name} />{featured.instructor.name}</p>
              )}
              <p className="mt-4 text-white/80">{ar ? (featured.descriptionAr ?? featured.description) : featured.description}</p>
              {lessons.length > 0 && (
                <ol key={`${featured.slug}-${ar}`} className="relative mt-6 space-y-3">
                  <span aria-hidden="true" className="route-line absolute bottom-3 start-[13px] top-3 w-0.5 bg-lime/60" />
                  {lessons.slice(0, 4).map((lesson, i) => (
                    <li key={lesson} className="route-stop relative flex items-center gap-3" style={{ animationDelay: `${i * 0.1}s` }}>
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime text-sm font-bold text-[#10291f]">{i + 1}</span>{lesson}
                    </li>
                  ))}
                </ol>
              )}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6">
                <p><span className="text-3xl font-bold text-lime">{featured.price ? `${featured.price} ${L('EGP', 'ج.م')}` : L('Free', 'مجاني')}</span>
                  <span className="ms-3 text-white/80">{featured.totalLessons ?? 0} {L('lessons', 'دروس')}</span></p>
                <Link to={ROUTES.courseDetail(featured.slug)} className="btn btn-lime">{L('View this course', 'شاهد الكورس')}</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="shell section pt-0">
        <Heading title={L('Popular courses', 'الكورسات الأكثر طلبًا')}>
          <Link to={ROUTES.catalog} className="btn btn-ghost">{L('View all courses', 'عرض جميع الكورسات')}</Link>
        </Heading>
        {status === 'error' ? (
          <EmptyState title={L("Couldn't load courses", 'تعذّر تحميل الكورسات')} action={<Button onClick={retry}>{L('Try again', 'حاول تاني')}</Button>} />
        ) : status === 'ready' && !courses.length ? (
          <EmptyState title={L('New courses are on the way', 'كورسات جديدة في الطريق')} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {status === 'loading' ? [0, 1, 2].map((i) => <CourseCardSkeleton key={i} />) : courses.slice(0, 6).map((c) => <CourseCard key={c.slug} course={c} />)}
          </div>
        )}
      </section>

      {teachers.length > 0 && (
        <section className="bg-bg-muted">
          <div className="shell section">
            <Heading title={L('Meet your teachers', 'اتعرف على مدرسينك')} text={L('Swipe to see them all.', 'اسحب عشان تشوفهم كلهم.')}>
              <Link to="/instructors" className="btn btn-ghost">{L('All teachers', 'كل المدرسين')}</Link>
            </Heading>
            {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboard users need to scroll this row */}
            <ul className="snap-row" tabIndex={0} aria-label={L('Teachers', 'المدرسين')}>
              {teachers.map(({ teacher, courses: own }) => (
                <li key={teacher._id ?? teacher.id}><TeacherCard teacher={teacher} courses={own} showCount={complete} /></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="shell section">
        <Heading title={L('How it works', 'إزاي هتتعلم')} />
        <ol className="relative grid gap-8 md:grid-cols-3">
          <span aria-hidden="true" className="absolute inset-y-6 start-6 w-px bg-border-strong md:inset-x-6 md:inset-y-auto md:top-6 md:h-px md:w-auto" />
          {[
            [L('Choose the right course', 'اختار الكورس المناسب ليك'), L('Read the lessons and price before you decide.', 'اطّلع على الدروس والسعر قبل ما تقرر.')],
            [L('Learn with specialist teachers', 'اتعلم مع مدرسين متخصصين'), L('Watch the lessons and repeat them at your pace.', 'اتفرج على الدروس وعيدها على راحتك.')],
            [L('Test yourself and reach your goal', 'اختبر مستواك وحقق هدفك'), L('Take the quizzes, then download your certificate.', 'حل الاختبارات، وبعدها حمّل شهادتك.')],
          ].map(([title, text], i) => (
            <li key={title} className="relative flex gap-4 md:block">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-lg font-bold text-primary-fg ring-8 ring-bg">{i + 1}</span>
              <div>
                <h3 className="text-xl font-bold md:mt-5">{title}</h3>
                <p className="mt-1 text-text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="pricing" className="shell section pt-0">
        <Heading title={L('Packages', 'الباقات')} text={L('Package subscriptions are coming soon.', 'الاشتراك بالباقات قريبًا.')} />
        <ul className="grid gap-5 md:grid-cols-3">
          {[
            [L('One subject', 'مادة واحدة'), 200, L('Starting price for one course', 'سعر البداية لكورس واحد')],
            [L('Three subjects', '3 مواد'), 650, L('Pick any three courses', 'اختار أي 3 كورسات')],
            [L('All subjects', 'كل المواد'), 1200, L('All six courses', 'الـ6 كورسات كلهم')],
          ].map(([plan, price, text]) => (
            <li key={price} className="surface flex flex-col p-7">
              <h3 className="text-xl font-bold">{plan}</h3>
              <p className="mt-4 text-5xl font-bold text-primary">{price} <span className="text-base">{L('EGP', 'ج.م')}</span></p>
              <p className="mt-3 text-text-muted">{text}</p>
              <ul className="my-6 flex-1 space-y-2 border-t border-border pt-5">
                {[L('Video lessons', 'شرح بالفيديو'), L('Quizzes', 'اختبارات'), L('Progress tracking', 'متابعة التقدم'), L('Completion certificate', 'شهادة إتمام')].map((item) => (
                  <li key={item} className="flex items-center gap-2"><span className="text-primary"><Icon name="Check" size={16} /></span>{item}</li>
                ))}
              </ul>
              <Link to={ROUTES.register} className="btn btn-primary">{L('Create an account', 'اعمل حساب')}</Link>
            </li>
          ))}
        </ul>
      </section>

      <Testimonials />

      <section className="shell section grid grid-cols-1 gap-10 pt-0 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="h-section">{L('Common questions', 'أسئلة متكررة')}</h2>
        <div>
          {[
            [L('Can I watch a lesson before paying?', 'أقدر أشوف درس قبل ما أدفع؟'), L('Yes, the first lesson of each course is a free preview.', 'أيوه، أول درس في كل كورس معاينة مجانية.')],
            [L('Can I study on my phone?', 'ينفع أذاكر من الموبايل؟'), L('Yes, the pages fit phone screens.', 'أيوه، الصفحات مظبوطة على شاشة الموبايل.')],
            [L('Do I get a certificate?', 'في شهادة؟'), L('Yes, when you finish a course.', 'أيوه، لما تخلص الكورس.')],
          ].map(([question, answer]) => (
            <details key={question} className="faq" name="home-faq">
              <summary>{question}</summary>
              <p className="pb-5 text-text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="shell">
        <div className="on-forest rounded-3xl px-6 py-14 text-center sm:py-20">
          <h2 className="h-display text-lime">{L('Your future starts with one step.', 'مستقبلك يبدأ بخطوة.')}</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-white/85">{L('Start learning today and discover a different way to study.', 'ابدأ رحلتك التعليمية اليوم واكتشف تجربة تعلم مختلفة.')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to={start} className="btn btn-lime">{isAuthenticated ? L('Continue learning', 'كمّل تعلّمك') : L('Register now', 'سجّل دلوقتي')}</Link>
            <Link to={ROUTES.catalog} className="btn border border-white/40 hover:bg-white/10">{L('Explore courses', 'استكشف الكورسات')}</Link>
          </div>
          <p className="mt-8 text-white/80">{L('Do you teach?', 'بتدرّس؟')} <Link to={ROUTES.teach} className="font-semibold text-white underline underline-offset-4">{L('Publish your course with us', 'انشر الكورس بتاعك معانا')}</Link></p>
        </div>
      </section>
    </>
  );
}
