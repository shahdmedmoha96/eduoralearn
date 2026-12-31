import { Link } from 'react-router-dom';

import { Logo } from '../brand/index.js';
import { Icon } from '../ui/index.js';
import { useLang } from '../../i18n/useLang.js';
import { SITE } from '../../config/site.js';
import { SUBJECTS } from '../../config/subjects.js';
import { ROUTES } from '../../utils/constants.js';

const link = 'text-white/80 hover:text-lime transition-colors';

const Column = ({ title, items }) => (
  <nav aria-label={title}>
    <h2 className="mb-4 text-base font-bold text-white">{title}</h2>
    <ul className="space-y-2 text-sm">
      {items.map(([to, label]) => <li key={label}><Link to={to} className={link}>{label}</Link></li>)}
    </ul>
  </nav>
);

export function Footer() {
  const { L } = useLang();

  return (
    <footer id="contact" role="contentinfo" className="on-forest mt-20">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo variant="wordmark" color="#ffffff" accent="#c5f36a" />
          <p className="max-w-xs text-sm text-white/80">{L('School subjects explained lesson by lesson, with quizzes and progress tracking.', 'مواد دراسية مشروحة درسًا بدرس، مع اختبارات ومتابعة للتقدم.')}</p>
        </div>
        <Column title={L('Quick links', 'روابط سريعة')} items={[
          [ROUTES.catalog, L('Courses', 'الكورسات')], ['/instructors', L('Teachers', 'المدرسون')],
          [ROUTES.about, L('About us', 'من نحن')], ['/contact', L('Contact', 'تواصل معنا')], [ROUTES.dashboard, L('My learning', 'تعلمي')], [ROUTES.teach, L('Teach with us', 'درّس معنا')],
        ]} />
        <Column title={L('Subjects', 'المواد')} items={SUBJECTS.map((s) => [`${ROUTES.catalog}?category=${s.id}`, L(s.en, s.ar)])} />
        <div>
          <h2 className="mb-4 text-base font-bold text-white">{L('Contact', 'تواصل معنا')}</h2>
          <ul className="space-y-2 text-sm">
            {SITE.email && <li><a className={link} href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
            {SITE.phone && <li><a className={link} href={`tel:${SITE.phone}`} dir="ltr">{SITE.phone}</a></li>}
            {!SITE.email && !SITE.phone && <li className="text-white/70">{L('Contact details coming soon.', 'بيانات التواصل قريبًا.')}</li>}
            <li><Link className={link} to="/contact">{L('Send us a message', 'أرسل لنا رسالة')}</Link></li>
          </ul>
          {SITE.socials.length > 0 && (
            <ul className="mt-4 flex gap-3">
              {SITE.socials.map((s) => <li key={s.href}><a className={link} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}><Icon name={s.icon} size={20} /></a></li>)}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-white/70">
          <p>© {new Date().getFullYear()} EduoraLearn. {L('All rights reserved.', 'جميع الحقوق محفوظة.')}</p>
          <p className="flex gap-4">
            <Link className={link} to={ROUTES.privacy}>{L('Privacy policy', 'سياسة الخصوصية')}</Link>
            <Link className={link} to={ROUTES.terms}>{L('Terms and conditions', 'الشروط والأحكام')}</Link>
          </p>
          <p>Created by <a className={link} href="https://serkanbayraktar.com/" target="_blank" rel="noopener noreferrer">Serkanby</a></p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
