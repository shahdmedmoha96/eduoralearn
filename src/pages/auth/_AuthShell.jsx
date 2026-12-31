/** `AuthShell` — form column plus a photo panel, shared by the auth pages. */

import { Link } from 'react-router-dom';

import { Logo } from '../../components/brand/index.js';
import { Seo } from '../../components/seo/index.js';
import { useLang } from '../../i18n/useLang.js';
import { ROUTES } from '../../utils/constants.js';

export function AuthShell({
  title,
  subtitle,
  footerLink,
  children,
}) {
  return (
    <div className="min-h-[calc(100vh-64px)] grid lg:grid-cols-[1fr_1fr]">
      {/* Auth forms must never appear in search results — the per-page
          Seo (login/register/forgot) only sets the title; this shell-
          level Seo owns the noindex policy. */}
      <Seo noIndex />

      {/* Form column.
          NOTE — we intentionally render this as a plain <section> (no
          motion entrance animation). When AuthShell is reused across
          /login → /register via SPA navigation, framer-motion can leave
          the element stuck at `opacity: 0` if the variant transition is
          interrupted by the lazy chunk swap. The brand panel keeps its
          gentle scale-in because it's a sibling that always remounts as
          a single block, but the form needs to be guaranteed visible
          the moment React commits — there is no acceptable failure
          mode where the user can't see the form they came here to fill
          in. */}
      <section
        className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-16"
        aria-labelledby="auth-title"
      >
        <div className="mx-auto w-full max-w-md">
          {/* Inline brand strip — visible on mobile, hidden on lg where the
              brand column already shows the wordmark. */}
          <Link
            to={ROUTES.home}
            className="inline-flex items-center gap-2 lg:hidden mb-6 text-text"
            aria-label="EduoraLearn — home"
          >
            <Logo variant="wordmark" size={28} color="var(--color-primary)" />
          </Link>

          <h1
            id="auth-title"
            className="text-3xl font-semibold tracking-tight text-text"
          >
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-sm text-text-muted">{subtitle}</p>
          )}

          <div className="mt-8">{children}</div>

          {footerLink && (
            <p className="mt-8 text-sm text-text-muted text-center">
              {footerLink}
            </p>
          )}
        </div>
      </section>

      {/* Photo column, desktop only. */}
      <BrandPanel />
    </div>
  );
}

const BrandPanel = () => {
  const { L } = useLang();
  return (
    <aside aria-hidden="true" className="on-forest hidden flex-col items-center justify-center gap-8 p-12 lg:flex">
      <div className="photo arch aspect-4/5 w-full max-w-xs">
        <img src="/images/banners/auth-study.webp" alt="" width="800" height="1000" />
      </div>
      <p className="max-w-sm text-center text-2xl font-bold">{L('Your future starts with one step.', 'مستقبلك يبدأ بخطوة.')}</p>
    </aside>
  );
};

export default AuthShell;
