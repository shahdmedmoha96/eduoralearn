import { Link } from 'react-router-dom';

import { Seo } from '../../components/seo/index.js';
import { Button, Icon } from '../../components/ui/index.js';
import { useAuth } from '../../context/useAuth.js';
import { useLang } from '../../i18n/useLang.js';
import { ROUTES } from '../../utils/constants.js';

export default function BecomeInstructorPage() {
  const { isAuthenticated, isInstructor } = useAuth();
  const { L } = useLang();

  const VALUE_PROPS = [
    { icon: 'CircleDollarSign', title: L('Keep most of what you earn', 'احتفظ بمعظم أرباحك'), body: L('Instructors take home up to 85% of net revenue from their courses.', 'يحصل المدرسون على ما يصل إلى 85% من صافي أرباح كورساتهم.') },
    { icon: 'Users', title: L('Reach motivated learners', 'اوصل لمتعلمين مهتمين'), body: L('A curated catalog helps learners discover your course.', 'كتالوج منسق يساعد الطلاب على العثور على كورسك بسهولة.') },
    { icon: 'Sparkles', title: L('Build once, teach forever', 'ابنِ مرة ودرّس دائمًا'), body: L('Publish a course, then update it anytime as your material evolves.', 'انشر كورسك مرة واحدة وحدثه في أي وقت.') },
    { icon: 'HandHeart', title: L('Support that actually helps', 'دعم حقيقي يساعدك'), body: L('From curriculum reviews to launch guidance, our team is with you.', 'من مراجعة المنهج إلى نصائح الإطلاق، فريقنا معك.') },
  ];

  const STEPS = [
    { number: '01', title: L('Apply in minutes', 'قدّم طلبك في دقائق'), body: L('Tell us what you want to teach and share your background.', 'أخبرنا ماذا تريد أن تدرّس وشاركنا خبرتك.') },
    { number: '02', title: L('Build your first course', 'ابنِ كورسك الأول'), body: L('Use the curriculum builder to create sections, lessons, and quizzes.', 'استخدم أداة بناء المنهج لإنشاء الأقسام والدروس والاختبارات.') },
    { number: '03', title: L('Publish & earn', 'انشر وابدأ الربح'), body: L('Publish your course and earn when learners enroll.', 'انشر كورسك وابدأ الربح مع كل اشتراك.') },
  ];

  const FAQ = [
    { q: L('Do I need teaching experience?', 'هل أحتاج خبرة تدريس؟'), a: L('No. If you know a topic deeply and can explain it clearly, you are qualified.', 'لا. إذا كنت تفهم الموضوع بعمق وتستطيع شرحه بوضوح فأنت مؤهل.') },
    { q: L('How much does it cost to publish?', 'كم تكلفة النشر؟'), a: L('Nothing. Publishing is free.', 'النشر مجاني.') },
    { q: L('Can I teach in my own language?', 'هل يمكنني التدريس بلغتي؟'), a: L('Yes. Courses can be published in Arabic or English.', 'نعم. يمكنك نشر الكورسات بالعربية أو الإنجليزية.') },
    { q: L('What equipment do I need?', 'ما المعدات التي أحتاجها؟'), a: L('A decent microphone and a quiet room are enough to start.', 'ميكروفون جيد ومكان هادئ يكفيان للبداية.') },
  ];

  const primaryCta = (() => {
    if (isInstructor) return { to: ROUTES.instructor, label: L('Go to instructor dashboard', 'اذهب إلى لوحة المدرس'), icon: 'LayoutDashboard' };
    if (isAuthenticated) return { to: ROUTES.register, label: L("Start teaching — it's free", 'ابدأ التدريس — مجانًا'), icon: 'ArrowRight' };
    return { to: ROUTES.register, label: L('Create your instructor account', 'أنشئ حساب مدرس'), icon: 'ArrowRight' };
  })();

  return (
    <div className="bg-bg text-text">
      <Seo title={L('Teach on EduoraLearn', 'درّس على EduoraLearn')} description={L('Turn your expertise into courses learners actually finish.', 'حوّل خبرتك إلى كورسات يصل إليها المتعلمون.')} url="/teach" />

      <section className="relative overflow-hidden border-b border-border bg-bg-subtle">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 right-[-10%] h-[26rem] w-[26rem] rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-[-8rem] left-[-6%] h-[22rem] w-[22rem] rounded-full bg-accent/15 blur-3xl" />
        </div>
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{L('Teach on EduoraLearn', 'درّس على EduoraLearn')}</p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-text sm:text-5xl lg:text-6xl">
              {L('Share what you know.', 'شارك ما تعرفه.')}
              <span className="block text-primary">{L('Reach the people who need it.', 'واوصل لمن يحتاجه.')}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted">
              {L('EduoraLearn gives instructors the tools, the audience, and the support to turn their expertise into courses learners actually finish.', 'EduoraLearn يمنح المدرسين الأدوات والجمهور والدعم لتحويل خبرتهم إلى كورسات يُكملها الطلاب فعلًا.')}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to={primaryCta.to}>
                <Button size="lg" rightIcon={<Icon name={primaryCta.icon} size={18} className="rtl:-scale-x-100" />}>{primaryCta.label}</Button>
              </Link>
              <a href="#how-it-works" className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-text-muted underline-offset-4 hover:text-text hover:underline">
                {L('See how it works', 'شاهد كيف يعمل')}
                <Icon name="ChevronDown" size={16} />
              </a>
            </div>
            <p className="mt-4 text-xs text-text-subtle">{L('No upfront costs. You keep control of your content.', 'بدون تكاليف مسبقة. وتبقى مسيطرًا على محتواك.')}</p>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border bg-bg shadow-lg">
              <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80" alt={L('Instructor teaching a small group of learners', 'مدرس يشرح لمجموعة من الطلاب')} className="h-full w-full object-cover aspect-[4/3]" loading="lazy" />
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-border bg-bg px-5 py-4 shadow-md sm:block">
              <p className="text-2xl font-semibold text-text">85%</p>
              <p className="mt-1 text-xs text-text-muted">{L('revenue share for instructors', 'نسبة أرباح للمدرسين')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{L('Why teach with us', 'لماذا تدرّس معنا')}</p>
          <h2 className="mt-4 font-serif text-3xl tracking-tight text-text sm:text-4xl">{L('Everything you need to teach well', 'كل ما تحتاجه للتدريس باحتراف')}</h2>
          <p className="mt-4 text-base leading-relaxed text-text-muted">{L('We handle the platform details so you can focus on the lessons and the students.', 'نحن نهتم بتفاصيل المنصة لتتفرغ أنت للمحتوى والطلاب.')}</p>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((prop) => (
            <li key={prop.title} className="rounded-2xl border border-border bg-bg p-6 transition-shadow hover:shadow-sm">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon name={prop.icon} size={22} /></span>
              <h3 className="mt-4 text-base font-semibold text-text">{prop.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{prop.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="how-it-works" className="border-y border-border bg-bg-muted/40">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{L('How it works', 'كيف يعمل الأمر')}</p>
            <h2 className="mt-4 font-serif text-3xl tracking-tight text-text sm:text-4xl">{L('From idea to published course in three steps', 'من الفكرة إلى كورس منشور في 3 خطوات')}</h2>
          </div>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <li key={step.number} className="relative">
                <span className="font-serif text-5xl font-semibold text-primary/20">{step.number}</span>
                <h3 className="mt-3 text-lg font-semibold text-text">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{L('Questions & answers', 'أسئلة وأجوبة')}</p>
          <h2 className="mt-4 font-serif text-3xl tracking-tight text-text sm:text-4xl">{L('What instructors ask us', 'أسئلة شائعة من المدرسين')}</h2>
          <dl className="mt-10 divide-y divide-border border-y border-border">
            {FAQ.map((item) => (
              <div key={item.q} className="py-6">
                <dt className="text-base font-medium text-text">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-text-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-border bg-bg-subtle">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center sm:py-20">
          <h2 className="font-serif text-3xl tracking-tight text-text sm:text-4xl">{L('Ready to teach your first course?', 'جاهز لتدرّس أول كورس لك؟')}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-text-muted">{L('Join a growing community of instructors and share your expertise with learners.', 'انضم إلى مجتمع متنامٍ من المدرسين وشارك خبرتك مع المتعلمين.')}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to={primaryCta.to}>
              <Button size="lg" rightIcon={<Icon name={primaryCta.icon} size={18} className="rtl:-scale-x-100" />}>{primaryCta.label}</Button>
            </Link>
            {!isAuthenticated && (
              <Link to={ROUTES.login} className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-text-muted underline-offset-4 hover:text-text hover:underline">
                {L('I already have an account', 'لدي حساب بالفعل')}
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
