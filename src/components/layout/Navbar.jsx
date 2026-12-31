/**
 * Top-level Navbar — sticky, frosted-glass header used by `MainLayout`.
 */

import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '../../context/useAuth.js';
import { usePreferences } from '../../context/usePreferences.js';
import {
  Avatar,
  Drawer,
  Dropdown,
  Icon,
  IconButton,
  Input,
  KBD,
  RoleBadge,
} from '../ui/index.js';
import { useLang } from '../../i18n/useLang.js';
import { Logo, LogoMark } from '../brand/index.js';
import { ROUTES } from '../../utils/constants.js';
import { cn } from '../../utils/cn.js';

const PUBLIC_LINKS = [
  { to: ROUTES.catalog, label: 'Courses', ar: 'الكورسات' },
  { to: '/#subjects', label: 'Subjects', ar: 'المواد', anchor: true },
  { to: '/instructors', label: 'Teachers', ar: 'المدرسون' },
  { to: ROUTES.about, label: 'About us', ar: 'من نحن' },
  { to: '/contact', label: 'Contact', ar: 'تواصل معنا' },
];

const linkClass = 'nav-link inline-flex items-center whitespace-nowrap px-3 py-2 rounded-lg text-sm font-medium transition-colors text-text-muted hover:text-text hover:bg-bg-muted';

const NavItem = ({ to, label, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      cn(
        'nav-link inline-flex items-center whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-medium transition-colors',
        isActive
          ? 'is-active text-text bg-bg-muted'
          : 'text-text-muted hover:text-text hover:bg-bg-muted/60',
      )
    }
  >
    {label}
  </NavLink>
);

const ThemeToggle = () => {
  const { preferences, updatePreference } = usePreferences();
  const theme = preferences.theme ?? 'system';
  const isDark =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <IconButton
      aria-label={label}
      title={label}
      onClick={() => updatePreference('theme', isDark ? 'light' : 'dark')}
    >
      <Icon name={isDark ? 'Sun' : 'Moon'} size={18} />
    </IconButton>
  );
};

const SearchBox = ({ onSubmit, autoFocus = false }) => {
  const { L } = useLang();
  const inputRef = useRef(null);
  const [value, setValue] = useState('');

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    const handler = (event) => {
      if (event.key !== '/') return;
      const target = event.target;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (isEditable) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const submit = (event) => {
    event?.preventDefault?.();
    const raw = inputRef.current?.value ?? value;
    onSubmit(raw.trim());
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') submit(event);
  };

  return (
    <form role="search" onSubmit={submit} className="w-full max-w-md">
      <label htmlFor="navbar-search" className="sr-only">
        {L('Search courses', 'ابحث عن كورس')}
      </label>
      <Input
        id="navbar-search"
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={L('Search courses...', 'ابحث عن كورس...')}
        leadingIcon={<Icon name="Search" size={16} />}
        trailingIcon={<KBD className="hidden md:inline-flex">/</KBD>}
      />
      <button type="submit" className="sr-only" aria-hidden="true" tabIndex={-1}>
        {L('Search', 'بحث')}
      </button>
    </form>
  );
};

const UserMenu = ({ user, isAdmin, onLogout, onNavigate, L }) => {
  const items = [
    {
      id: 'header',
      label: (
        <span className="flex flex-col">
          <span className="text-sm font-medium text-text">{user.name}</span>
          <span className="text-xs text-text-subtle">{user.email}</span>
        </span>
      ),
      disabled: true,
    },
    { id: 'sep-1', separator: true },
    {
      id: 'profile',
      label: L('My profile', 'ملفي الشخصي'),
      icon: 'User',
      onSelect: () => onNavigate(ROUTES.profile(user._id ?? user.id)),
    },
    {
      id: 'dashboard',
      label: L('Dashboard', 'لوحة التحكم'),
      icon: 'LayoutDashboard',
      onSelect: () => onNavigate(ROUTES.dashboard),
    },
    {
      id: 'settings',
      label: L('Settings', 'الإعدادات'),
      icon: 'Settings',
      shortcut: '?,',
      onSelect: () => onNavigate(ROUTES.settings),
    },
  ];

  if (isAdmin) {
    items.push({
      id: 'admin',
      label: L('Admin Console', 'لوحة الإدارة'),
      icon: 'ShieldCheck',
      onSelect: () => onNavigate(ROUTES.admin),
    });
  }

  items.push(
    { id: 'sep-2', separator: true },
    {
      id: 'logout',
      label: L('Log out', 'تسجيل الخروج'),
      icon: 'LogOut',
      danger: true,
      onSelect: onLogout,
    },
  );

  return (
    <Dropdown
      align="end"
      trigger={
        <button
          type="button"
          className="flex items-center gap-2 rounded-full p-0.5 hover:bg-bg-muted focus-visible:outline-2 focus-visible:outline-primary"
          aria-label={L('Open user menu', 'فتح قائمة المستخدم')}
        >
          <Avatar src={user.avatarUrl} name={user.name} size="sm" />
        </button>
      }
      items={items}
    />
  );
};

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, isInstructor, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { L, ar, toggle } = useLang();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const goToCatalog = (search) => {
    const target = search
      ? `${ROUTES.catalog}?search=${encodeURIComponent(search)}`
      : ROUTES.catalog;
    navigate(target);
  };

  const renderRoleLinks = (onClick) => (
    <>
      {PUBLIC_LINKS.map((link) => {
        const label = L(link.label, link.ar);
        if (link.native) return <a key={link.to} href={link.to} onClick={onClick} className={linkClass}>{label}</a>;
        if (link.anchor) return <Link key={link.to} to={link.to} onClick={onClick} className={linkClass}>{label}</Link>;
        return <NavItem key={link.to} to={link.to} label={label} onClick={onClick} />;
      })}
      {isAuthenticated && (
        <NavItem to={ROUTES.dashboard} label={L('My Learning', 'تعلمي')} onClick={onClick} />
      )}
      {(isInstructor || isAdmin) && (
        <NavItem to={ROUTES.instructor} label={L('Teach', 'درّس')} onClick={onClick} />
      )}
    </>
  );

  return (
    <header
      role="banner"
      className="sticky top-0 z-40 bg-bg/95 backdrop-blur border-b border-border"
    >
      <div className="mx-auto max-w-7xl h-16 px-4 sm:px-6 flex items-center gap-3">
        <Link
          to={ROUTES.home}
          className="flex items-center gap-2 shrink-0 text-text hover:text-primary transition-colors"
          aria-label="EduoraLearn — home"
        >
          <span className="hidden sm:inline-flex"><Logo decorative /></span>
          <span className="sm:hidden"><LogoMark /></span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {renderRoleLinks()}
        </nav>

        <div className="flex items-center gap-1 ms-auto shrink-0">
          <IconButton aria-label={L('Search courses', 'ابحث عن كورس')} onClick={() => navigate(ROUTES.catalog)} className="hidden sm:inline-flex">
            <Icon name="Search" size={18} />
          </IconButton>
          <button type="button" onClick={toggle} lang={ar ? 'en' : 'ar'} className="h-10 px-2 rounded-lg text-sm font-semibold hover:bg-bg-muted">
            {ar ? 'EN' : 'عربي'}
          </button>
          <ThemeToggle />

          {isAuthenticated && user ? (
            <>
              <span className="hidden 2xl:inline-flex">
                <RoleBadge role={user.role} />
              </span>
              <UserMenu
                user={user}
                isAdmin={isAdmin}
                onLogout={logout}
                onNavigate={navigate}
                L={L}
              />
            </>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <NavLink
                to={ROUTES.login}
                className="text-sm font-medium text-text-muted hover:text-text px-3 py-1.5"
              >{L('Log in', 'دخول')}</NavLink>
              <NavLink
                to={ROUTES.register}
                className="btn btn-primary min-h-10 py-1.5 text-sm"
              >{L('Sign up', 'حساب جديد')}</NavLink>
            </div>
          )}

          <IconButton
            aria-label={L('Open navigation menu', 'فتح القائمة')}
            className="lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Icon name="Menu" size={20} />
          </IconButton>
        </div>
      </div>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        side={ar ? 'left' : 'right'}
        title={L('Menu', 'القائمة')}
      >
        <div className="space-y-6">
          {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
          <SearchBox onSubmit={goToCatalog} autoFocus />

          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {renderRoleLinks(() => setMobileOpen(false))}
          </nav>

          {!isAuthenticated && (
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Link
                to={ROUTES.login}
                onClick={() => setMobileOpen(false)}
                className="w-full text-center px-4 py-2 rounded-md border border-border text-sm font-medium hover:bg-bg-muted"
              >{L('Log in', 'دخول')}</Link>
              <Link
                to={ROUTES.register}
                onClick={() => setMobileOpen(false)}
                className="w-full text-center px-4 py-2 rounded-md bg-primary text-primary-fg text-sm font-medium hover:bg-primary-hover"
              >
                {L('Create account', 'إنشاء حساب')}
              </Link>
            </div>
          )}
        </div>
      </Drawer>
    </header>
  );
}

export default Navbar;
