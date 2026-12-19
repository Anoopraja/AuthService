import { useEffect, useRef, useState } from "react";
import { Navbar, Sidebar, Footer } from "../components/common";
export default function DashboardLayout({
  sidebarProps,
  navbarProps,
  footerProps,
  children,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (mobile && !dialog.open) dialog.showModal();
    else if (!mobile && dialog.open) dialog.close();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [mobile]);
  return (
    <div className="au-app">
      <a className="au-skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="au-desktop-sidebar">
        <Sidebar
          {...sidebarProps}
          collapsed={collapsed}
          onToggle={() => setCollapsed((old) => !old)}
        />
      </div>
      <dialog
        className="au-mobile-dialog"
        ref={dialogRef}
        aria-label="Navigation"
        onCancel={(e) => {
          e.preventDefault();
          setMobile(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) setMobile(false);
        }}
      >
        <Sidebar {...sidebarProps} mobile onClose={() => setMobile(false)} />
      </dialog>
      <div className="au-main-frame">
        <Navbar {...navbarProps} onMenu={() => setMobile(true)} />
        <main id="main-content" className="au-main" tabIndex={-1}>
          {children}
        </main>
        <Footer {...footerProps} />
      </div>
    </div>
  );
}
