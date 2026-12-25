import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, Check, ChevronDown, Code2, Copy, Diamond,
  FolderKanban, LayoutGrid, Menu, Moon, Plus, RefreshCw, Settings,
  ShieldCheck, Sun, Users, X,
} from "lucide-react";

// Requires React, Tailwind CSS v3.4+ (or v4), and lucide-react.
// Keep Symbol.jpg inside your application's public/ directory.

const themeClasses = {
  dark: "[--ac-bg:#0b0d14] [--ac-text:#ecedf3] [--ac-muted:#9da2b6] [--ac-border:#262938] [--ac-accent:#8964ec] [--ac-heading:#ae92ff] [--ac-surface:#11131d] [--ac-panel:#171923] [--ac-soft:#1a152a] [--ac-purple-border:#49396b] [--ac-purple-text:#bfa9ff] [--ac-subtle:#878ca2]",
  light: "[--ac-bg:#f5f7fb] [--ac-text:#202535] [--ac-muted:#596579] [--ac-border:#dfe4ed] [--ac-accent:#6745c7] [--ac-heading:#6745c7] [--ac-surface:#ffffff] [--ac-panel:#ffffff] [--ac-soft:#eee9fb] [--ac-purple-border:#d9cff4] [--ac-purple-text:#5138a2] [--ac-subtle:#657187]",
};

const UI = {
  surface: "border border-[var(--ac-border)] bg-[var(--ac-surface)] rounded-xl",
  purple: "border border-[var(--ac-purple-border)] bg-[var(--ac-soft)] text-[var(--ac-purple-text)]",
  muted: "text-[var(--ac-muted)]",
  accent: "text-[var(--ac-heading)]",
  h1: "my-[22px] text-[clamp(48px,5.2vw,83px)] font-bold leading-[1.05] tracking-[-0.065em]",
  h2: "mb-4 text-[clamp(32px,3.8vw,50px)] font-bold leading-[1.15] tracking-[-0.045em]",
  p: "text-[17px] leading-[1.75] text-[var(--ac-muted)]",
  primary: "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[var(--ac-accent)] bg-[var(--ac-accent)] px-[22px] py-[15px] font-semibold text-white shadow-[0_5px_36px_#8964ec2c] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b5a2ff]",
  button: "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[var(--ac-purple-border)] bg-[var(--ac-soft)] px-[19px] py-3 font-semibold text-[var(--ac-purple-text)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b5a2ff]",
  link: "inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--ac-muted)] transition hover:text-[var(--ac-heading)]",
  section: "border-t border-[var(--ac-border)] py-10 min-[761px]:py-[59px]",
  split: "grid items-center gap-7 min-[761px]:grid-cols-2 min-[1051px]:gap-[55px]",
  actions: "mt-8 flex flex-wrap items-center gap-5 max-[570px]:gap-[15px]",
  label: "text-[9px] font-semibold tracking-[1px] text-[var(--ac-subtle)]",
};
const cx = (...classes) => classes.filter(Boolean).join(" ");

const NAVIGATION = [
  ["Home", "#home"], ["Platform", "#platform"], ["Authentication", "#authentication"],
  ["Docs", "#docs"], ["About", "#about"],
];

const FEATURES = [
  { Icon: LayoutGrid, title: "Project management", description: "Create a separate workspace for each application you build." },
  { Icon: Users, title: "Users & roles", description: "Organize application users and assign roles that fit your product." },
  { Icon: ShieldCheck, title: "Authentication", description: "Bring sign-in, access controls and session management into one developer workflow." },
];

const PLATFORM_FEATURES = [
  { Icon: FolderKanban, title: "Projects", description: "Define application boundaries, manage project metadata and control project access." },
  { Icon: Users, title: "Users", description: "Manage user profiles and their account status for each application." },
  { Icon: Diamond, title: "Roles", description: "Create custom role names appropriate for your application instead of relying on one fixed role model." },
  { Icon: RefreshCw, title: "Sessions", description: "Track sign-in sessions, expiration and revocation. Session lifecycle work remains pending." },
  { Icon: Code2, title: "REST APIs", description: "Use a JavaScript-friendly interface for integrating application identity workflows." },
  { Icon: Settings, title: "Developer dashboard", description: "Use one console to inspect and manage identity resources across your projects." },
];

const SECURITY = [
  ["Password storage", "Hash passwords securely; never return password hashes to clients.", "Discussed / implemented in prior code", "known"],
  ["Session verification", "Server-side token verification, secure cookies and logout.", "Needs end-to-end verification", "progress"],
  ["Tenant isolation", "Enforce project ownership on all data access and test cross-project denial.", "Needs verification", "progress"],
  ["Session lifecycle", "Expiration, revocation and recovery behavior.", "Pending", "pending"],
  ["Abuse protection", "Rate limits, input validation, audit events and error handling.", "Pending verification", "pending"],
];

const API_RESOURCES = [
  ["AUTH", "Developers", "Registration, login, current developer"],
  ["RESOURCE", "Projects", "Creation and ownership"],
  ["RESOURCE", "Users", "Project-scoped user management"],
  ["RESOURCE", "Roles", "Project-specific access roles"],
  ["PLANNED", "Sessions", "Lifecycle and revocation"],
];

const API_ERRORS = [
  ["400", "Invalid input", "Check required fields and formats."],
  ["401", "Unauthenticated", "Resolve or renew the session."],
  ["403", "Forbidden", "Check ownership and permission."],
  ["500", "Server error", "Inspect server logs and retry safely."],
];

const FAQS = [
  ["Is authConsole ready for production?", "Not yet. The product is in development; security testing, API verification and documentation must be completed first."],
  ["Does the frontend guard secure my API?", "No. Your backend must independently validate identity, tenant ownership and role permissions."],
  ["Can one developer manage multiple projects?", "Yes, this is a core design goal. The complete tenant isolation implementation still needs verification."],
];

const ROADMAP = [
  ["Prior progress", "known", "Core backend & dashboard", "Developer authentication, project APIs, user and role foundations, React component structure and a successful frontend build."],
  ["Priority", "progress", "End-to-end integration & isolation", "Verify frontend API contracts, project ownership and tenant boundaries; fix backend deployment and database connection issues."],
  ["Pending", "pending", "Security, sessions & testing", "Complete session lifecycle, abuse controls, integration tests and negative authorization tests."],
  ["Pending", "pending", "Developer launch", "Publish verified API documentation, deployment instructions and a clearly scoped developer preview."],
];

const GUARD_CODE = `function RequireAuth({ developer, loading }) {
  if (loading) return <p>Checking session…</p>;

  return developer
    ? <Outlet />
    : <Navigate to="/login" replace />;
}`;

const THEME_KEY = "auth-console.theme";
const DEMO_KEY = "authConsole.demoSession";

function readStorage(type, key) {
  try {
    return typeof window === "undefined" ? null : window[type].getItem(key);
  } catch {
    return null;
  }
}

function getInitialTheme() {
  const saved = readStorage("localStorage", THEME_KEY);
  return ["light", "dark", "system"].includes(saved) ? saved : "dark";
}

function useLandingTheme() {
  const [preference, setPreference] = useState(getInitialTheme);
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = (event) => setSystemDark(event.matches);
    if (media.addEventListener) media.addEventListener("change", update);
    else media.addListener(update);
    return () => {
      if (media.removeEventListener) media.removeEventListener("change", update);
      else media.removeListener(update);
    };
  }, []);

  const theme = preference === "system" ? (systemDark ? "dark" : "light") : preference;

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setPreference(next);
    try { window.localStorage.setItem(THEME_KEY, next); } catch { /* theme still works */ }
  }

  return { theme, toggleTheme };
}

function Brand({ showDev = false, logoSrc, footer = false }) {
  return (
    <a href="#home" aria-label="authConsole home" className={cx(
      "inline-flex shrink-0 items-center whitespace-nowrap font-extrabold tracking-[-1.1px]",
      footer ? "text-[19px]" : "text-[23px] max-[570px]:text-xl max-[380px]:text-[17px]"
    )}>
      <img src={logoSrc} alt="" className={cx("mr-2.5 rounded-lg bg-white object-cover", footer ? "size-[27px]" : "size-9 max-[380px]:mr-1 max-[380px]:size-[23px]")} />
      Auth<span className={UI.accent}>Console</span>
      {showDev && <sup className={cx(UI.purple, "ml-2 pt-1.5 h-4 rounded px-[5px] py-0.5 text-[10px] font-medium tracking-normal max-[570px]:hidden")}>dev</sup>}
    </a>
  );
}

function Eyebrow({ children, active = false }) {
  return <div className={cx(UI.purple, "inline-flex items-center gap-[9px] rounded-full px-3 py-[7px] text-[13px]")}>
    {active && <span className="size-[7px] rounded-full bg-[#a78bf9] shadow-[0_0_12px_#a78bf9]" />}
    {children}
  </div>;
}

function Heading({ children, description }) {
  return <div className="mb-9 max-w-[760px]"><h2 className={UI.h2}>{children}</h2>{description && <p className={UI.p}>{description}</p>}</div>;
}

function Intro({ label, first, accent, children, actions }) {
  return <section className="max-w-[930px] py-8 min-[761px]:pb-[35px] min-[761px]:pt-[55px]">
    <Eyebrow>{label}</Eyebrow>
    <h1 className={cx(UI.h1, "!text-[clamp(39px,5.1vw,64px)]")}>{first}<br /><em className={cx(UI.accent, "not-italic")}>{accent}</em></h1>
    <p className={cx(UI.p, "max-w-[760px] min-[761px]:text-[19px]")}>{children}</p>
    {actions && <div className={UI.actions}>{actions}</div>}
  </section>;
}

function FeatureGrid({ features }) {
  return <div className="grid gap-4 min-[571px]:grid-cols-3 max-[900px]:gap-3">
    {features.map(({ Icon, title, description }) => (
      <article key={title} className={cx(UI.surface, "p-[26px] max-[900px]:p-[19px]")}>
        <div className={cx(UI.purple, "grid size-11 place-items-center rounded-[9px]")}><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></div>
        <h3 className="mb-2.5 mt-5 text-[21px] font-semibold tracking-[-0.5px]">{title}</h3>
        <p className={cx(UI.p, "!text-base")}>{description}</p>
      </article>
    ))}
  </div>;
}

function Status({ tone, children }) {
  return <span className={cx("inline-flex w-fit items-center rounded-[5px] px-[9px] py-1.5 text-xs font-semibold leading-[1.4]", {
    known: "bg-[#1d3a32] text-[#a1e1c6]",
    progress: "bg-[#3e321c] text-[#e3cc9c]",
    pending: "bg-[#292637] text-[#c2bacf]",
  }[tone])}>{children}</span>;
}

function CheckList({ items }) {
  return <ul className={cx(UI.muted, "mt-[23px] grid gap-3 text-base leading-relaxed")}>
    {items.map((item) => <li key={item} className="flex items-start gap-2.5"><Check size={18} className="mt-1 shrink-0 text-[var(--ac-heading)]" aria-hidden="true" />{item}</li>)}
  </ul>;
}

function Architecture({ children, annotation }) {
  return <div className={cx(UI.purple, "flex min-w-0 flex-col items-center rounded-[14px] p-[18px] min-[761px]:p-[30px] bg-[radial-gradient(ellipse_at_top,#8964ec22,transparent_70%)]")}>
    {children}<p className="mt-[22px] text-center text-xs leading-relaxed text-[var(--ac-muted)]">{annotation}</p>
  </div>;
}

function Node({ title, subtitle, owner = false, subtle = false }) {
  return <div className={cx("w-full min-w-0 rounded-lg border p-3 text-center min-[761px]:px-3 min-[761px]:py-4", owner ? "max-w-[250px] border-[var(--ac-purple-border)] bg-[var(--ac-accent)] text-white" : subtle ? "border-[var(--ac-border)] bg-[var(--ac-surface)] text-[var(--ac-text)]" : "border-[var(--ac-purple-border)] bg-[var(--ac-panel)] text-[var(--ac-text)]")}>
    <b className="block text-[15px] max-[380px]:text-[13px]">{title}</b><small className={cx("mt-[5px] block text-xs", owner ? "text-white/85" : UI.muted)}>{subtitle}</small>
  </div>;
}

function Connector() {
  return <div className="h-6 w-px bg-[var(--ac-accent)]" aria-hidden="true" />;
}

function Notice({ children }) {
  return <div className={cx(UI.purple, "mt-[22px] rounded-lg p-3.5 text-sm leading-[1.6]")}>{children}</div>;
}

function DashboardIllustration() {
  const sidebar = [[LayoutGrid, "Overview"], [FolderKanban, "Projects"], [Users, "Users"], [Diamond, "Roles"], [Settings, "Settings"]];
  const projects = [
    ["C", "CollegeNest", "Student community", "Project A", "bg-[#3a2d5e] text-[#c2aaff]"],
    ["D", "DOCmed", "Healthcare commerce", "Project B", "bg-[#183935] text-[#7ed8c0]"],
  ];

  return <div role="img" aria-label="Illustration of project and user management" className="relative isolate min-w-0 py-[22px] max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[690px] max-[570px]:pb-[31px]">
    <div className="pointer-events-none absolute -inset-y-20 -inset-x-2.5 -z-10 bg-[radial-gradient(ellipse_at_center,#5839a242_0%,transparent_69%)]" />
    <div className={cx(UI.surface, "!rounded-[13px] !border-[var(--ac-purple-border)] overflow-hidden shadow-[0_20px_80px_#0009] min-[571px]:[transform:perspective(1800px)_rotateY(-4deg)]")}>
      <div className="flex h-[45px] items-center justify-between border-b border-[var(--ac-border)] bg-[var(--ac-panel)] px-3.5 text-[11px] text-[var(--ac-muted)]">
        <div className="flex gap-[5px]" aria-hidden="true"><span className="size-[7px] rounded-full bg-[#9e7fe9]" /><span className="size-[7px] rounded-full bg-[#4d4e62]" /><span className="size-[7px] rounded-full bg-[#4d4e62]" /></div>
        <span>authConsole / workspace</span><span className={cx(UI.purple, "rounded px-1.5 py-[3px]")}>Preview</span>
      </div>
      <div className="grid min-[571px]:min-h-[330px] min-[571px]:grid-cols-[29%_71%]">
        <aside className={cx(UI.muted, "hidden border-r border-[var(--ac-border)] px-2.5 py-[18px] text-[11px] min-[571px]:block")}>
          <div className="flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[var(--ac-text)]"><span className="rounded-[5px] bg-[#8964ec] px-[7px] py-[3px] text-[15px] text-white">a</span>Workspace</div>
          <div className={cx(UI.label, "mb-[9px] mt-5")}>MANAGE</div>
          {sidebar.map(([Icon, label], index) => <div key={label} className={cx("my-[3px] flex items-center gap-[9px] rounded-[5px] px-[9px] py-2", index === 0 && "bg-[var(--ac-soft)] text-[var(--ac-purple-text)]")}><Icon size={14} />{label}</div>)}
        </aside>
        <div className="px-[17px] py-5 max-[570px]:p-[15px]">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div><div className={cx(UI.label, "mb-1")}>YOUR WORKSPACE</div><h3 className="text-2xl font-semibold tracking-[-0.8px]">Projects</h3></div>
            <span className="inline-flex items-center gap-1 rounded-[5px] bg-[#6f51c6] p-2 text-[10px] font-semibold text-[#e4dcff]"><Plus size={12} /> New project</span>
          </div>
          {projects.map(([initial, name, description, tag, color]) => <div key={name} className="mb-[9px] flex items-center gap-2.5 rounded-[7px] border border-[var(--ac-border)] bg-[var(--ac-panel)] px-2.5 py-[11px]">
            <div className={cx("grid size-[31px] shrink-0 place-items-center rounded-[7px] text-sm font-bold", color)}>{initial}</div>
            <div className="min-w-0"><b className="block text-[13px]">{name}</b><small className={cx(UI.muted, "mt-1 block text-[10px]")}>{description}</small></div>
            <span className="ml-auto whitespace-nowrap text-[9px] text-[var(--ac-subtle)]">{tag}</span>
          </div>)}
          <div className="my-[15px] border-t border-[var(--ac-border)]" />
          <div className={cx(UI.label, "mb-[9px] mt-5")}>PROJECT A / IDENTITY</div>
          <div className="grid grid-cols-2 gap-2.5">
            {[["Users", "01", "Example record"], ["Roles", "03", "Example roles"]].map(([label, count, note]) => <div key={label} className="rounded-[7px] border border-[var(--ac-border)] bg-[var(--ac-panel)] p-3">
              <span className={cx(UI.muted, "text-xs")}>{label}</span><strong className="mt-[5px] block text-[25px]">{count}</strong><small className={cx(UI.muted, "mt-1 block text-[10px]")}>{note}</small>
            </div>)}
          </div>
          <div className="mt-[15px] flex items-center gap-1.5 text-[10px] text-[var(--ac-purple-text)]"><ShieldCheck size={13} /> Separate identity boundaries per project</div>
        </div>
      </div>
    </div>
    <div className={cx(UI.purple, "absolute -bottom-1 -right-[19px] flex items-center gap-[11px] rounded-[9px] px-[17px] py-[13px] text-[13px] shadow-[0_8px_30px_#0007] max-[900px]:right-0 max-[570px]:bottom-0 max-[570px]:text-xs")}>
      <span className="grid size-[30px] place-items-center rounded-full bg-[#8964ec25]"><Check size={18} /></span>
      <div><b>Project-scoped identity</b><small className="mt-1 block text-[10px] text-[var(--ac-muted)]">Architecture preview</small></div>
    </div>
  </div>;
}

function Header({ logoSrc, dashboardHref, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const ThemeIcon = theme === "light" ? Moon : Sun;
  return <header className="relative z-10 flex h-[75px] items-center justify-between gap-2 border-b border-[var(--ac-border)] min-[1051px]:h-[90px] min-[1051px]:gap-[25px]">
    <Brand logoSrc={logoSrc} showDev />
    <button type="button" className={cx(UI.button, "ml-auto !p-2 min-[1051px]:hidden")} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="authconsole-nav" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
    <nav id="authconsole-nav" aria-label="Main navigation" className={cx(
      "items-center gap-[clamp(14px,1.7vw,26px)] text-[var(--ac-muted)] min-[1051px]:flex min-[1051px]:text-[13px] min-[1250px]:text-[15px]",
      menuOpen ? "absolute inset-x-0 top-[66px] flex flex-col !items-stretch !gap-0 rounded-lg border border-[var(--ac-border)] bg-[var(--ac-panel)] p-3 shadow-xl min-[1051px]:static min-[1051px]:!flex-row min-[1051px]:!items-center min-[1051px]:!gap-[14px] min-[1051px]:border-0 min-[1051px]:bg-transparent min-[1051px]:p-0 min-[1051px]:shadow-none" : "hidden"
    )}>
      {NAVIGATION.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="whitespace-nowrap transition hover:text-[var(--ac-heading)] max-[1050px]:p-3">{label}</a>)}
      <button type="button" aria-pressed={theme === "light"} aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"} onClick={toggleTheme} className={cx(UI.purple, "inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-[7px] px-3 py-[9px] text-[13px] font-semibold transition hover:brightness-110 max-[1050px]:m-3 min-[1051px]:self-auto")}><ThemeIcon size={15} />{theme === "light" ? "Dark theme" : "Light theme"}</button>
    </nav>
    <a className={cx(UI.button, "max-[1050px]:!p-2.5 max-[1050px]:text-xs max-[380px]:!px-2 max-[380px]:text-[11px]")} href={dashboardHref}>Go to dashboard</a>
  </header>;
}

function Home({ dashboardHref }) {
  return <>
    <section id="home" className="relative grid scroll-mt-6 items-center gap-[35px] py-[62px] min-[901px]:min-h-[590px] min-[901px]:grid-cols-[1fr_1.14fr] min-[901px]:gap-[5%] min-[901px]:pb-[84px] min-[901px]:pt-[76px] max-[570px]:pb-[55px] max-[570px]:pt-[43px]">
      <div className="relative z-[1]">
        <Eyebrow active>Currently in development</Eyebrow>
        <h1 className={UI.h1}>Auth for what<br />you <em className={cx(UI.accent, "not-italic")}>build next.</em></h1>
        <p className={cx(UI.p, "max-w-[470px] !text-lg max-[900px]:max-w-[640px] max-[570px]:!text-base")}>One place to manage authentication, projects, users and roles. Build your application. Let authConsole bring identity together.</p>
        <div className={UI.actions}><a className={UI.primary} href={dashboardHref}>Go to dashboard <ArrowRight size={17} /></a><a className={UI.link} href="#platform">Explore the platform</a></div>
        <div className={cx(UI.muted, "mt-6 flex items-center gap-[9px] text-[13px]")}><Diamond size={18} className={UI.accent} /> Built with developers in mind.</div>
      </div>
      <DashboardIllustration />
    </section>
    <section aria-label="Platform technologies" className={cx(UI.muted, "flex items-center justify-between gap-[25px] border-y border-[var(--ac-border)] py-[31px] text-sm max-[570px]:flex-col max-[570px]:items-start")}>
      <span>Designed for your stack</span><div className="flex flex-wrap gap-x-[clamp(20px,4vw,64px)] gap-y-3.5">{["JavaScript", "React", "Node.js", "REST APIs"].map(stack => <b key={stack} className="text-[17px] tracking-[-0.35px] max-[570px]:text-[15px]">{stack}</b>)}</div>
    </section>
    <section id="features" className="py-[90px] max-[570px]:py-[55px]">
      <Heading description="authConsole is being built to keep application identity organized as your projects grow.">Identity, without the clutter.</Heading>
      <FeatureGrid features={FEATURES} /><div className="mt-[23px]"><a className={UI.link} href="#platform">Explore all platform features <ArrowRight size={16} /></a></div>
    </section>
    <section id="workflow" className={cx(UI.purple, "mb-[76px] grid items-center gap-7 rounded-[15px] p-6 text-[var(--ac-text)] min-[571px]:grid-cols-[1.2fr_1fr] min-[571px]:p-[46px] min-[901px]:gap-[60px] max-[570px]:mb-11 bg-[linear-gradient(120deg,#8964ec12,transparent)]")}>
      <div><h2 className={UI.h2}>From idea to identity.</h2><p className={UI.p}>Start with a developer account, create a project, then connect your application to its own authentication workflow.</p><a className={cx(UI.primary, "mt-[25px]")} href={dashboardHref}>Go to dashboard</a></div>
      <div className="grid gap-2.5">{["Sign in to authConsole", "Create your project", "Manage users and roles"].map((step, index) => <div key={step} className="flex items-center gap-[18px] rounded-lg border border-[var(--ac-purple-border)] bg-[var(--ac-surface)] p-[17px]"><span className={cx(UI.accent, "text-[13px]")}>{String(index + 1).padStart(2, "0")}</span><b>{step}</b></div>)}</div>
    </section>
  </>;
}

function PageSection({ id, children }) {
  return <section id={id} className="scroll-mt-[30px] border-t border-[var(--ac-border)] pt-6">{children}</section>;
}

function Platform({ dashboardHref }) {
  return <PageSection id="platform">
    <Intro label="PLATFORM" first="One workspace." accent="Every application." actions={<><a className={UI.primary} href={dashboardHref}>Go to dashboard</a><a className={UI.link} href="#docs">Developer guide <ArrowRight size={16} /></a></>}>
      authConsole brings your projects, users and access rules into a shared developer workflow while keeping application identities logically separate.
    </Intro>
    <section className={cx(UI.section, UI.split)}>
      <div>
        <h2 className={cx(UI.h2, "max-w-[500px]")}>One developer account, many projects.</h2>
        <p className={UI.p}>Create a project for each application. Define its own roles and users without mixing the identities of unrelated products. The isolation model is a core design target and still requires verification.</p>
        <CheckList items={["Separate project identifiers and ownership", "Project-scoped users and roles", "Central management through your dashboard"]} />
      </div>
      <Architecture annotation="Illustrative architecture, not live tenant data.">
        <Node title="Developer workspace" subtitle="Account owner" owner /><Connector />
        <div className="grid w-full grid-cols-2 gap-2.5 min-[761px]:gap-3.5">
          <div className="flex min-w-0 flex-col items-center"><Node title="CollegeNest" subtitle="Project A" /><Connector /><Node title="Students · Admins" subtitle="Project A users & roles" subtle /></div>
          <div className="flex min-w-0 flex-col items-center"><Node title="DOCmed" subtitle="Project B" /><Connector /><Node title="Buyers · Vendors" subtitle="Project B users & roles" subtle /></div>
        </div>
      </Architecture>
    </section>
    <section className={UI.section}>
      <Heading description="Core product areas currently in development.">Designed around developer workflows.</Heading>
      <FeatureGrid features={PLATFORM_FEATURES} />
    </section>
  </PageSection>;
}

function Authentication() {
  return <PageSection id="authentication">
    <Intro label="AUTHENTICATION" first="Identity with" accent="clear boundaries.">
      Authentication determines who a user is. Authorization determines what they can access. authConsole is being designed to support both without mixing permissions across projects.
    </Intro>
    <section className={cx(UI.section, UI.split)}>
      <div>
        <h2 className={cx(UI.h2, "max-w-[500px]")}>Developer authentication flow</h2>
        <p className={UI.p}>Your developer account is the entry point to the console. A verified server-side session should determine whether protected project routes are available.</p>
        <CheckList items={["Validate credentials on the backend", "Use a server-verified session for protected requests", "Enforce project ownership and permissions independently of the frontend"]} />
      </div>
      <Architecture annotation="Intended flow; real backend integration is not part of this preview.">
        <Node title="Sign in" subtitle="Developer credentials" /><Connector />
        <Node title="Verify session" subtitle="Authentication middleware" owner /><Connector />
        <div className="grid w-full grid-cols-2 gap-2.5 min-[761px]:gap-3.5"><Node title="Valid" subtitle="Dashboard access" /><Node title="Invalid" subtitle="Login required" subtle /></div>
      </Architecture>
    </section>
    <section className={UI.section}>
      <Heading description="These controls are development priorities, not a claim of certification or production readiness.">Security roadmap</Heading>
      <div className={cx(UI.surface, "overflow-hidden")}>
        {SECURITY.map(([title, description, status, tone]) => <div key={title} className="grid items-start gap-2.5 border-b border-[var(--ac-border)] p-4 last:border-0 min-[761px]:grid-cols-[1fr_2fr_1.35fr] min-[761px]:gap-4 min-[761px]:p-[22px]"><b>{title}</b><span className={cx(UI.muted, "leading-[1.55]")}>{description}</span><Status tone={tone}>{status}</Status></div>)}
      </div>
    </section>
  </PageSection>;
}

const docNav = [["Overview", "overview"], ["Quickstart", "quickstart"], ["API overview", "routes"], ["Frontend routing", "frontend"], ["Error handling", "errors"], ["FAQs", "faq"]];

function DocSection({ id, title, children }) {
  return <section id={id} className="mb-[38px] scroll-mt-[25px] border-b border-[var(--ac-border)] pb-[38px] last:mb-0 last:border-0 last:pb-0">
    <h2 className="mb-4 text-[28px] font-bold leading-[1.15] tracking-[-0.045em] min-[761px]:text-[33px]">{title}</h2>
    <div className="text-base leading-[1.75] [&_p]:text-[var(--ac-muted)]">{children}</div>
  </section>;
}

function ApiTable({ rows }) {
  return <div className={cx(UI.surface, "mt-5 overflow-hidden !rounded-[9px]")}>
    {rows.map(([method, name, description]) => <div key={name} className="grid grid-cols-[80px_minmax(0,1fr)] items-start gap-2.5 border-b border-[var(--ac-border)] bg-[var(--ac-panel)] p-[15px] text-sm last:border-0 min-[761px]:grid-cols-[90px_120px_minmax(0,1fr)] min-[761px]:gap-[15px]">
      <span className="w-fit rounded bg-[var(--ac-soft)] px-1.5 py-[5px] text-[10px] font-bold text-[var(--ac-purple-text)]">{method}</span>
      <b>{name}</b><span className="col-start-2 leading-normal text-[var(--ac-muted)] min-[761px]:col-start-auto">{description}</span>
    </div>)}
  </div>;
}

function CodeBlock() {
  const [copyState, setCopyState] = useState("Copy");
  const codeRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  async function copyCode() {
    window.clearTimeout(timeoutRef.current);
    try {
      await navigator.clipboard.writeText(GUARD_CODE);
      setCopyState("Copied");
    } catch {
      try {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(codeRef.current);
        selection.removeAllRanges();
        selection.addRange(range);
      } catch { /* the user can still select the code manually */ }
      setCopyState("Select & copy");
    }
    timeoutRef.current = window.setTimeout(() => setCopyState("Copy"), 1800);
  }

  return <div className="my-[22px] overflow-hidden rounded-[9px] border border-[var(--ac-purple-border)] bg-[var(--ac-surface)]">
    <div className="flex items-center justify-between gap-2.5 border-b border-[var(--ac-border)] bg-[var(--ac-panel)] px-3.5 py-2.5 text-xs text-[var(--ac-muted)]">
      <span>RequireAuth.jsx · illustrative pattern</span><button type="button" onClick={copyCode} className={cx(UI.purple, "inline-flex shrink-0 items-center gap-1.5 rounded px-[9px] py-[5px] text-xs")} aria-live="polite">{copyState === "Copied" ? <Check size={13} /> : <Copy size={13} />}{copyState}</button>
    </div>
    <pre className="overflow-x-auto p-[18px] font-mono text-sm leading-[1.7] text-[var(--ac-purple-text)]"><code ref={codeRef}>{GUARD_CODE}</code></pre>
  </div>;
}

function Documentation() {
  return <PageSection id="docs">
    <Intro label="DEVELOPER DOCUMENTATION" first="Build with" accent="authConsole.">
      A practical integration guide for the current development stage. API paths and response contracts must be confirmed against your deployed backend before external use.
    </Intro>
    <section className="grid grid-cols-1 gap-[25px] border-t border-[var(--ac-border)] pb-[25px] pt-[30px] min-[761px]:grid-cols-[180px_minmax(0,1fr)] min-[761px]:gap-[30px] min-[761px]:pt-[45px] min-[1051px]:grid-cols-[225px_minmax(0,1fr)] min-[1051px]:gap-[55px]">
      <aside aria-label="Documentation navigation" className="grid grid-cols-2 gap-[13px] self-start rounded-[9px] border border-[var(--ac-purple-border)] p-[17px] text-sm min-[761px]:sticky min-[761px]:top-5 min-[761px]:flex min-[761px]:flex-col min-[761px]:gap-3.5 min-[761px]:rounded-none min-[761px]:border-y-0 min-[761px]:border-r-0">
        <b className="col-span-2 text-[var(--ac-purple-text)]">Getting started</b>
        {docNav.map(([label, id]) => <a key={id} href={`#${id}`} className={cx(UI.muted, "hover:text-[var(--ac-heading)]")}>{label}</a>)}
      </aside>
      <article className="min-w-0">
        <DocSection id="overview" title="Overview">
          <p>authConsole separates a developer's console account from the users managed by each project. Start with the developer account and project model; then integrate project-specific user and role operations.</p>
          <Notice>Work in progress: the SDK, final API documentation and complete session lifecycle have not been verified as released.</Notice>
        </DocSection>
        <DocSection id="quickstart" title="Quickstart">
          <ol className="grid list-decimal gap-[18px] pl-[22px]">
            {[
              ["Sign in to the developer console.", "Use your developer account to access the dashboard."],
              ["Create a project.", "Give your application a project name and description."],
              ["Configure application roles.", "Define roles matching your product's access model, then associate users with the correct project and role."],
              ["Integrate the verified APIs.", "Use your actual deployed API base URL and confirmed route paths. Keep secrets on the server."],
            ].map(([title, description]) => <li key={title} className="pl-2"><b>{title}</b><p className="mt-1">{description}</p></li>)}
          </ol>
        </DocSection>
        <DocSection id="routes" title="API resource overview"><p>Resource groups from prior development discussions. Exact paths, HTTP verbs and payloads are intentionally not presented as finalized contracts.</p><ApiTable rows={API_RESOURCES} /></DocSection>
        <DocSection id="frontend" title="Frontend routing"><p>Use your existing React AuthProvider to resolve the authenticated developer before navigating to protected routes.</p><CodeBlock /><p>Client-side routing is only a navigation guard. Your backend must enforce authorization for every protected request.</p></DocSection>
        <DocSection id="errors" title="Error handling"><ApiTable rows={API_ERRORS} /></DocSection>
        <DocSection id="faq" title="Frequently asked questions">
          {FAQS.map(([question, answer]) => <details key={question} className={cx(UI.surface, "group mt-3 !rounded-[7px] px-[17px] py-[15px]")}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">{question}<ChevronDown size={17} className="shrink-0 transition-transform group-open:rotate-180" /></summary><p className="mt-3">{answer}</p>
          </details>)}
        </DocSection>
      </article>
    </section>
  </PageSection>;
}

function About() {
  return <PageSection id="about">
    <Intro label="ABOUT AUTHCONSOLE" first="Built for the" accent="people who build.">
      authConsole is an independent authentication-as-a-service project that aims to simplify identity management for applications with different user types and roles.
    </Intro>
    <section className={cx(UI.section, UI.split)}>
      <div><h2 className={cx(UI.h2, "max-w-[500px]")}>Why authConsole exists.</h2><p className={UI.p}>Every application needs its own identity rules. A student platform may have students and admins, while an ecommerce platform may need buyers, vendors and delivery partners. Building and maintaining that logic separately for every project creates repeated work.</p><p className={cx(UI.p, "mt-[18px]")}>authConsole is being developed to bring those identity workflows together in a reusable developer service.</p></div>
      <div className={cx(UI.purple, "rounded-xl bg-[linear-gradient(140deg,#8964ec1a,transparent)] p-9 text-[var(--ac-text)]")}><span className="text-[13px] font-bold text-[var(--ac-purple-text)]">Our goal</span><h2 className="mb-4 mt-[15px] text-[clamp(28px,3.4vw,45px)] font-bold leading-[1.15] tracking-[-0.045em]">Give developers more time to build their products.</h2><p className={UI.p}>Keep the identity architecture clear, extensible and project-scoped.</p></div>
    </section>
    <section className={cx(UI.section, "pb-[55px]")}>
      <Heading description="Based on the latest available development discussions, not a live repository audit.">Development roadmap</Heading>
      <div className="grid max-w-[900px] gap-3.5">{ROADMAP.map(([status, tone, title, description], index) => <div key={title} className="grid grid-cols-[38px_minmax(0,1fr)] gap-[11px] min-[761px]:grid-cols-[48px_minmax(0,1fr)] min-[761px]:gap-5">
        <span className={cx(UI.purple, "grid h-[38px] place-items-center rounded-lg text-[13px] font-bold min-[761px]:h-[45px]")}>{String(index + 1).padStart(2, "0")}</span><article className={cx(UI.surface, "!rounded-[9px] p-5")}><Status tone={tone}>{status}</Status><h3 className="mb-1.5 mt-3 text-[23px] font-semibold">{title}</h3><p className={UI.p}>{description}</p></article>
      </div>)}</div>
    </section>
  </PageSection>;
}

function DemoView({ signedIn, onStart, onEnd }) {
  return <main className="min-h-[65vh]">
    {signedIn ? <section className="max-w-[930px] py-[55px]">
      <Eyebrow>DEMO SESSION</Eyebrow>
      <h1 className={UI.h1}>Welcome to <em className={cx(UI.accent, "not-italic")}>your dashboard.</em></h1>
      <p className={cx(UI.p, "max-w-[760px]")}>This page demonstrates the authenticated navigation path. It is not connected to a real developer account.</p>
      <div className={UI.actions}><a className={UI.primary} href="#platform">Explore platform features</a><button className={UI.button} type="button" onClick={onEnd}>End demo session</button></div>
    </section> : <section className={cx(UI.split, "min-h-[580px] py-[55px] min-[761px]:grid-cols-[1.15fr_1fr]")}>
      <div>
        <Eyebrow>DEVELOPER CONSOLE</Eyebrow>
        <h1 className={cx(UI.h1, "!text-[clamp(41px,4.8vw,70px)]")}>Build the app.<br /><em className={cx(UI.accent, "not-italic")}>Own the identity.</em></h1>
        <p className={UI.p}>Manage your projects, users and roles from one developer workspace.</p>
        <div className="relative mx-auto mt-[25px] hidden size-40 place-items-center bg-[radial-gradient(ellipse,#55368f44,transparent_65%)] min-[761px]:grid" aria-hidden="true"><div className="absolute size-[118px] rounded-full border border-[var(--ac-purple-border)]" /><div className="absolute size-[155px] rounded-full border border-dashed border-[var(--ac-purple-border)]" /><div className="absolute right-5 top-[26px] size-2.5 rounded-full bg-[#a98cff] shadow-[0_0_15px_#987aff]" /><ShieldCheck size={57} className={UI.accent} /></div>
      </div>
      <div className={cx(UI.surface, "!rounded-[15px] !border-[var(--ac-purple-border)] p-6 min-[761px]:p-[35px]")}>
        <a href="#home" className={cx(UI.link, "mb-[35px]")}><ArrowLeft size={15} /> Back to website</a>
        <h2 className="mb-4 text-[37px] font-bold leading-[1.15] tracking-[-0.045em]">Welcome back.</h2><p className={UI.p}>Sign in to your authConsole developer account.</p>
        <Notice><b>Preview only</b><p className="mt-[7px] text-sm">This website is not connected to the real authentication backend. No passwords or personal details are collected.</p></Notice>
        <button type="button" className={cx(UI.primary, "mb-4 mt-[22px] w-full")} onClick={onStart}>Preview signed-in dashboard</button>
        <a className={cx(UI.link, "flex justify-center")} href="#docs">Read documentation instead</a>
      </div>
    </section>}
    <p className="mb-[25px]"><a href="#home" className={UI.link}><ArrowLeft size={16} />Return to website</a></p>
  </main>;
}

function Footer({ logoSrc, loginHref }) {
  return <footer className="grid grid-cols-2 items-start gap-[25px] border-t border-[var(--ac-border)] py-[38px] text-[13px] text-[var(--ac-muted)] min-[761px]:grid-cols-[2fr_1fr_1fr]">
    <div className="col-span-2 min-[761px]:col-span-1"><Brand logoSrc={logoSrc} footer /><p className="mt-[13px] text-sm leading-normal">Identity infrastructure for developers.<br />Currently in development.</p></div>
    <div className="flex flex-col gap-3"><b className="text-[var(--ac-text)]">Explore</b><a className="hover:text-[var(--ac-heading)]" href="#platform">Platform</a><a className="hover:text-[var(--ac-heading)]" href="#authentication">Authentication</a><a className="hover:text-[var(--ac-heading)]" href="#docs">Documentation</a></div>
    <div className="flex flex-col gap-3"><b className="text-[var(--ac-text)]">authConsole</b><a className="hover:text-[var(--ac-heading)]" href="#about">About & roadmap</a><a className="hover:text-[var(--ac-heading)]" href={loginHref}>Developer sign-in</a><span>© 2026 authConsole</span></div>
  </footer>;
}

/**
 * Production integration:
 *   <AuthConsoleLanding dashboardUrl="/dashboard" loginUrl="/login" />
 *
 * Standalone preview (no real authentication):
 *   <AuthConsoleLanding dashboardUrl={null} />
 *
 * The dashboard's actual route guard must be backed by server authorization.
 */
export default function AuthConsoleLanding({
  dashboardUrl = "/dashboard",
  loginUrl = "/login",
  logoSrc = "/Symbol.jpg",
}) {
  const { theme, toggleTheme } = useLandingTheme();
  const [hash, setHash] = useState(() => typeof window !== "undefined" ? window.location.hash : "");
  const [demoSignedIn, setDemoSignedIn] = useState(() => readStorage("sessionStorage", DEMO_KEY) === "true");
  const isDemoRoute = !dashboardUrl && (hash === "#dashboard" || hash === "#login");
  const dashboardHref = dashboardUrl || "#dashboard";
  const loginHref = dashboardUrl ? (loginUrl || dashboardUrl) : "#login";

  useEffect(() => {
    function syncHash() { setHash(window.location.hash); }
    window.addEventListener("hashchange", syncHash);
    // React Router changes the URL via history.pushState. Popstate covers back/forward.
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, []);

  useEffect(() => {
    if (dashboardUrl && (hash === "#dashboard" || hash === "#login")) {
      window.location.replace(hash === "#login" ? loginHref : dashboardHref);
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      if (isDemoRoute) window.scrollTo({ top: 0 });
      else if (hash) {
        const element = document.getElementById(hash.slice(1));
        element?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash, isDemoRoute, dashboardUrl, dashboardHref, loginHref]);

  function setDemoSession(signedIn) {
    setDemoSignedIn(signedIn);
    try {
      if (signedIn) window.sessionStorage.setItem(DEMO_KEY, "true");
      else window.sessionStorage.removeItem(DEMO_KEY);
    } catch { /* the preview remains usable for the current render */ }
  }

  return (
    <div className={cx(
      themeClasses[theme],
      theme === "light" ? "[color-scheme:light]" : "[color-scheme:dark]",
      "min-h-screen w-full overflow-x-clip bg-[var(--ac-bg)] text-[var(--ac-text)] font-sans antialiased [&_a]:touch-manipulation [&_button]:touch-manipulation [&_button]:cursor-pointer [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#b5a2ff] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-[#b5a2ff]"
    )}>
      <div className="mx-auto max-w-[1440px] px-[6.1%] max-[900px]:px-[5%]">
        <Header logoSrc={logoSrc} dashboardHref={dashboardHref} theme={theme} toggleTheme={toggleTheme} />
        {isDemoRoute ? <DemoView signedIn={demoSignedIn} onStart={() => setDemoSession(true)} onEnd={() => setDemoSession(false)} /> : <main id="website">
          <Home dashboardHref={dashboardHref} />
          <Platform dashboardHref={dashboardHref} />
          <Authentication />
          <Documentation />
          <About />
        </main>}
        <Footer logoSrc={logoSrc} loginHref={loginHref} />
      </div>
    </div>
  );
}
