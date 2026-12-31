import { useLang } from '../../i18n/useLang.js';

/**
 * Real student feedback only. Add entries as
 * { name, grade, quote, photo? } with the student's permission.
 * The section stays hidden while the list is empty.
 */
const TESTIMONIALS = [];

export default function Testimonials() {
  const { L } = useLang();
  if (!TESTIMONIALS.length) return null;
  return (
    <section className="shell section pt-0">
      <h2 className="h-section mb-10">{L('What students say', 'رأي الطلاب')}</h2>
      <ul className="grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <li key={t.name} className="surface p-6">
            <blockquote>{t.quote}</blockquote>
            <p className="mt-4 flex items-center gap-3 font-semibold">
              {t.photo && <img src={t.photo} alt="" loading="lazy" className="h-11 w-11 rounded-full object-cover" />}
              <span>{t.name}<span className="block text-sm font-normal text-text-muted">{t.grade}</span></span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
