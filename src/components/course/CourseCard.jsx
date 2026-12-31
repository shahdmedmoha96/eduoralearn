/** Canonical course card, shared by the homepage, catalog and profile pages. */
import { memo } from 'react';
import { Link } from 'react-router-dom';

import { Avatar, Icon } from '../ui/index.js';
import { useLang } from '../../i18n/useLang.js';
import { SUBJECTS } from '../../config/subjects.js';
import { ROUTES } from '../../utils/constants.js';
import { plural } from '../../utils/plural.js';
import { cn } from '../../utils/cn.js';
import { cloudinaryPresets, cloudinarySrcSet } from '../../utils/cloudinaryUrl.js';

const LEVELS = { beginner: ['Beginner', 'مبتدئ'], intermediate: ['Intermediate', 'متوسط'], advanced: ['Advanced', 'متقدم'] };
const WIDTHS = [320, 480, 640, 960];

function CourseCardComponent({ course, className }) {
  const { L, ar } = useLang();
  if (!course) return null;

  const title = (ar && course.titleAr) || course.title;
  const teacher = course.instructor?.name ?? L('EduoraLearn instructor', 'مدرس إديورا');
  const subject = SUBJECTS.find((s) => s.id === course.category);
  const level = LEVELS[course.level];
  const thumb = course.thumbnail?.url ?? course.thumbnail;
  const hours = course.totalDuration ? Math.round((course.totalDuration / 3600) * 10) / 10 : 0;
  const rating = Number(course.averageRating ?? course.rating) || 0;
  const price = Number(course.price) || 0;

  return (
    <Link
      to={ROUTES.courseDetail(course.slug)}
      aria-label={`${title} – ${teacher}`}
      className={cn('lift surface group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-lg', className)}
    >
      <div className="photo relative aspect-video">
        <img
          src={thumb ? cloudinaryPresets.cardThumb(thumb) : '/images/placeholder.svg'}
          srcSet={(thumb && cloudinarySrcSet(thumb, WIDTHS)) || undefined}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          alt="" loading="lazy" decoding="async" width="640" height="360"
        />
        {subject && (
          <span className="absolute start-3 top-3 rounded-full bg-lime px-3 py-0.5 text-xs font-semibold text-[#10291f]">{L(subject.en, subject.ar)}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-bold leading-relaxed text-text line-clamp-2">{title}</h3>
        <div className="flex items-center gap-2 text-sm text-text-muted">
          <Avatar size="sm" src={course.instructor?.avatar} name={teacher} />
          <span className="truncate">{teacher}</span>
        </div>
        <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-muted">
          <li className="inline-flex items-center gap-1.5"><Icon name="PlayCircle" size={15} />{course.totalLessons ?? 0} {L('lessons', plural(course.totalLessons ?? 0, 'درس', 'دروس'))}</li>
          {hours > 0 && <li className="inline-flex items-center gap-1.5"><Icon name="Clock" size={15} />{hours} {L('hours', plural(hours, 'ساعة', 'ساعات'))}</li>}
          {level && <li>{L(...level)}</li>}
          {rating > 0 && <li className="inline-flex items-center gap-1.5"><Icon name="Star" size={15} />{rating.toFixed(1)}</li>}
        </ul>
        <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="text-xl font-bold text-primary">{price ? `${price} ${L('EGP', 'ج.م')}` : L('Free', 'مجاني')}</span>
          <span className="rounded-lg border border-primary px-4 py-2 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-fg">
            {L('View course', 'تفاصيل الكورس')}
          </span>
        </div>
      </div>
    </Link>
  );
}

export const CourseCard = memo(CourseCardComponent);
export default CourseCard;
