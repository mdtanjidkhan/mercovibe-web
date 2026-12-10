export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="w-full max-w-md rounded-xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-semibold text-navy">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-ink/70">{subtitle}</p>}
      <div className="mt-6">{children}</div>
      {footer && <div className="mt-6 text-center text-sm text-ink/70">{footer}</div>}
    </div>
  );
}