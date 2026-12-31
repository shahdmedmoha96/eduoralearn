import TeacherCard from '../../components/landing/TeacherCard.jsx';
import { Seo } from '../../components/seo/index.js';
import { Button, EmptyState, Skeleton } from '../../components/ui/index.js';
import { useCatalog } from '../../hooks/useCatalog.js';
import { useLang } from '../../i18n/useLang.js';

export default function InstructorsPage() {
  const { L } = useLang();
  const { status, teachers, complete, retry } = useCatalog();

  return (
    <div className="shell py-10">
      <Seo title={L('Teachers', 'المدرسين')} url="/instructors" />
      <header className="page-band">
        <h1 className="h-section">{L('Meet our teachers', 'تعرّف على مدرسينا')}</h1>
        <p className="mt-2">{L('Choose a teacher and see what they teach.', 'اختار المدرس وشوف الكورسات اللي بيشرحها.')}</p>
      </header>

      {status === 'error' && <EmptyState title={L("Couldn't load teachers", 'تعذّر تحميل المدرسين')} action={<Button onClick={retry}>{L('Try again', 'حاول تاني')}</Button>} className="mt-10" />}
      {status === 'ready' && !teachers.length && <EmptyState title={L('No teachers yet', 'لا يوجد مدرسين حتى الآن')} className="mt-10" />}

      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3">
        {status === 'loading'
          ? [0, 1, 2].map((i) => <Skeleton key={i} className="arch aspect-4/5 w-full" />)
          : teachers.map(({ teacher, courses }) => <TeacherCard key={teacher._id ?? teacher.id} teacher={teacher} courses={courses} showCount={complete} as="h2" />)}
      </div>
    </div>
  );
}
