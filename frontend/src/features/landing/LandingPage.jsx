import { Link } from 'react-router-dom';
const features = [['Projects', 'Keep users, roles and keys separate for each app.'], ['User management', 'Search, ban and assign roles.'], ['Custom roles', 'Define your own permissions in a matrix.'], ['API keys', 'Create, rotate and revoke keys.'], ['Sessions', 'See devices and revoke access.'], ['Secure by design', 'Built for HTTP-only cookie sessions from your backend.']];
const plans = [['Free', '$0'], ['Pro', '$25'], ['Business', '$99']];
const faq = [['Is this connected to a real backend?', 'Not until you set VITE_API_MODE=live and provide the endpoints.'], ['Are the prices real?', 'No, they are illustrative.']];
const cta = 'rounded-md bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-500';
export default function LandingPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-20 px-5 pb-10">
      <header className="flex items-center justify-between py-4"><b>Authservice</b><nav className="flex items-center gap-5 text-sm"><a href="#features">Features</a><a href="#pricing">Pricing</a><Link to="/login">Sign in</Link></nav></header>
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-5"><h1 className="!text-4xl">Sign-in, users and permissions for your app</h1><p className="opacity-70">Manage every project’s authentication from one dashboard.</p><Link to="/register" className={`inline-block ${cta}`}>Create account</Link></div>
        <div><p className="mb-2 text-sm opacity-70">Proposed SDK, not yet published</p><pre className="card overflow-x-auto text-sm text-blue-500">{`import { AuthProvider } from '@authservice/react';

<AuthProvider publishableKey="pk_example">
  <App />
</AuthProvider>`}</pre></div>
      </section>
      <section id="features" className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">{features.map(([t, d]) => <article key={t} className="card"><h2 className="font-semibold">{t}</h2><p className="mt-1 text-sm opacity-70">{d}</p></article>)}</section>
      <section id="pricing" className="space-y-4"><h2 className="text-2xl font-semibold">Illustrative pricing</h2><div className="grid gap-4 md:grid-cols-3">{plans.map(([n, p]) => <div key={n} className="card space-y-3"><h3>{n}</h3><p className="text-3xl font-semibold">{p}<span className="text-sm opacity-70"> per month</span></p><Link to="/register" className={`block text-center ${cta}`}>Choose {n}</Link></div>)}</div></section>
      <section className="space-y-3">{faq.map(([q, a]) => <details key={q} className="card"><summary>{q}</summary><p className="mt-2 opacity-70">{a}</p></details>)}</section>
      <footer className="border-t border-blue-500/25 pt-5 text-sm opacity-70">Authservice</footer>
    </div>
  );
}
