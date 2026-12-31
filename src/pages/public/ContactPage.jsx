/**
 * Contact page - /contact
 * Simple bilingual contact form + contact info.
 */
import { useState } from 'react';
import { Seo } from '../../components/seo/index.js';
import { Alert, Button, FormField, Icon, Input, Textarea, toast } from '../../components/ui/index.js';
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js';
import { useLang } from '../../i18n/useLang.js';
import { SITE } from '../../config/site.js';

const initial = { name: '', email: '', subject: '', message: '' };

export default function ContactPage() {
  useDocumentTitle('Contact us');
  const { L } = useLang();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => {
    setForm((p) => ({ ...p, [key]: e.target.value }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = L('Name is required.', 'الاسم مطلوب.');
    if (!form.email.trim()) next.email = L('Email is required.', 'البريد الإلكتروني مطلوب.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = L('Enter a valid email address.', 'أدخل بريدًا إلكترونيًا صحيحًا.');
    if (!form.subject.trim()) next.subject = L('Subject is required.', 'الموضوع مطلوب.');
    if (!form.message.trim()) next.message = L('Message is required.', 'الرسالة مطلوبة.');
    else if (form.message.trim().length < 10) next.message = L('Message should be at least 10 characters.', 'الرسالة يجب أن تكون 10 أحرف على الأقل.');
    return next;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length) { setErrors(next); return; }
    setSending(true);
    try {
      // No backend contact endpoint in this project; open mail client as a reliable fallback.
      const mail = SITE.email || 'support@eduoralearn.com';
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      const subject = encodeURIComponent(form.subject);
      window.location.href = `mailto:${mail}?subject=${subject}&body=${body}`;
      setSent(true);
      setForm(initial);
      toast.success(L('Your message is ready to send.', 'رسالتك جاهزة للإرسال.'));
    } finally {
      setSending(false);
    }
  };

  const info = [
    { icon: 'Mail', label: L('Email', 'البريد الإلكتروني'), value: SITE.email || 'support@eduoralearn.com', href: `mailto:${SITE.email || 'support@eduoralearn.com'}` },
    { icon: 'Phone', label: L('Phone', 'الهاتف'), value: SITE.phone || null, href: SITE.phone ? `tel:${SITE.phone}` : null },
    { icon: 'Clock', label: L('Response time', 'وقت الرد'), value: L('Within 1-2 business days', 'خلال 1-2 يوم عمل'), href: null },
  ].filter((i) => i.value);

  return (
    <div className="bg-bg">
      <Seo title={L('Contact us', 'تواصل معنا')} description={L('Get in touch with the EduoraLearn team.', 'تواصل مع فريق EduoraLearn.')} url="/contact" />

      <section className="border-b border-border bg-bg-muted/40">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{L('Contact', 'تواصل معنا')}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-text sm:text-5xl">{L('We\'re here to help', 'نحن هنا لمساعدتك')}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
            {L('Have a question about a course, your account, or teaching on EduoraLearn? Send us a message and we\'ll get back to you.', 'لديك سؤال عن دورة أو حسابك أو التدريس على EduoraLearn؟ أرسل لنا رسالة وسنرد عليك.')}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-6 py-14 lg:grid-cols-[1fr_320px]">
        <div>
          {sent && (
            <Alert variant="success" title={L('Message prepared', 'تم تجهيز الرسالة')} className="mb-6">
              {L('Your email app should open with the message. If it didn\'t, you can email us directly.', 'يفترض أن يفتح تطبيق البريد بالرسالة. إذا لم يحدث ذلك، يمكنك مراسلتنا مباشرة.')}
            </Alert>
          )}
          <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border border-border bg-bg p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label={L('Full name', 'الاسم الكامل')} required error={errors.name}>
                {(props) => <Input {...props} value={form.name} onChange={set('name')} autoComplete="name" placeholder={L('Your name', 'اسمك')} />}
              </FormField>
              <FormField label={L('Email', 'البريد الإلكتروني')} required error={errors.email}>
                {(props) => <Input {...props} type="email" value={form.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" />}
              </FormField>
            </div>
            <FormField label={L('Subject', 'الموضوع')} required error={errors.subject}>
              {(props) => <Input {...props} value={form.subject} onChange={set('subject')} placeholder={L('How can we help?', 'كيف نساعدك؟')} />}
            </FormField>
            <FormField label={L('Message', 'الرسالة')} required error={errors.message}>
              {(props) => <Textarea {...props} value={form.message} onChange={set('message')} rows={6} placeholder={L('Tell us a bit more...', 'اكتب تفاصيل رسالتك...')} />}
            </FormField>
            <div className="flex justify-end">
              <Button type="submit" loading={sending} leftIcon={<Icon name="Send" size={16} />}>
                {L('Send message', 'إرسال الرسالة')}
              </Button>
            </div>
          </form>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-bg-subtle p-6">
            <h2 className="text-base font-semibold text-text">{L('Contact information', 'معلومات التواصل')}</h2>
            <ul className="mt-4 space-y-4">
              {info.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-text-subtle">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-text hover:text-primary underline-offset-4 hover:underline break-words">{item.value}</a>
                    ) : (
                      <p className="text-sm text-text">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-bg-subtle p-6">
            <h3 className="text-sm font-semibold text-text">{L('Common topics', 'مواضيع شائعة')}</h3>
            <ul className="mt-3 space-y-2 text-sm text-text-muted">
              <li className="flex gap-2"><Icon name="CircleHelp" size={16} className="mt-0.5 shrink-0 text-primary" /><span>{L('Course access & enrollment', 'الوصول للكورسات والاشتراك')}</span></li>
              <li className="flex gap-2"><Icon name="CircleHelp" size={16} className="mt-0.5 shrink-0 text-primary" /><span>{L('Account & password issues', 'مشاكل الحساب وكلمة المرور')}</span></li>
              <li className="flex gap-2"><Icon name="CircleHelp" size={16} className="mt-0.5 shrink-0 text-primary" /><span>{L('Teaching on EduoraLearn', 'التدريس على EduoraLearn')}</span></li>
            </ul>
          </div>
        </aside>
      </section>
    </div>
  );
}
