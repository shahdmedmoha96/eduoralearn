import { Link } from 'react-router-dom';
import { useLang } from '../../i18n/useLang.js';
import { SUBJECTS } from '../../config/subjects.js';
import { ROUTES } from '../../utils/constants.js';
import { plural } from '../../utils/plural.js';

export default function TeacherCard({ teacher, courses, showCount = true, as: Heading = 'h3' }) {
  const { L, ar } = useLang();
  const subjects = SUBJECTS.filter((s) => courses.some((c) => c.category === s.id));
  const names = subjects.map((s) => L(s.en, s.ar)).join(L(', ', '، '));
  const about = teacher.headline && !ar ? teacher.headline : courses[0] && ((ar && courses[0].titleAr) || courses[0].title);
  const id = teacher._id ?? teacher.id;

  return (
    <article className="lift h-full">
      <Link to={ROUTES.profile(id)} className="flex h-full flex-col">
        <div className="photo arch aspect-4/5">
          <img src={teacher.avatar || '/images/placeholder.svg'} alt={teacher.name} loading="lazy" width="500" height="625" />
        </div>
        <Heading className="mt-4 text-lg font-bold">{teacher.name}</Heading>
        {names && <p className="font-semibold text-primary">{names}</p>}
        {about && <p className="mt-1 text-sm text-text-muted">{about}</p>}
        <p className="mt-2 text-sm underline underline-offset-4">
          {L('View profile', 'الملف الشخصي')}
          {showCount && ` (${courses.length} ${L('courses', plural(courses.length, 'كورس', 'كورسات'))})`}
        </p>
      </Link>
    </article>
  );
}
