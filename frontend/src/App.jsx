import { useCallback, useEffect, useState } from "react";
import { FolderKanban, LogOut, Shield, Trash2, Users } from "lucide-react";
import { Button } from "./components/ui";
import { PageHeader, ProjectSwitcher } from "./components/common";
import { EmptyState, ErrorState, Loader, useToast } from "./components/feedback";
import DashboardLayout from "./layouts/DashboardLayout";
import AuthPage from "./features/app/AuthPage";
import FormModal from "./features/app/FormModal";
import ThemeToggle from "./features/app/ThemeToggle";
import ProjectView from "./features/app/ProjectView";
import { api } from "./api";

const groups = [
  {
    label: "Project",
    items: [
      { id: "users", label: "Users", icon: Users },
      { id: "roles", label: "Roles", icon: Shield },
    ],
  },
];
const projectFields = [
  { name: "name", label: "Name", required: true },
  { name: "description", label: "Description", type: "textarea" },
];

export default function App() {
  const { toast } = useToast();
  const [session, setSession] = useState({ status: "loading" });
  const [projects, setProjects] = useState([]);
  const [projectId, setProjectId] = useState(null);
  const [view, setView] = useState("users");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);

  const signOut = useCallback(() => {
    setSession({ status: "guest" });
    setProjects([]);
    setProjectId(null);
    setModal(null);
    setSearch("");
  }, []);

  const load = useCallback(async () => {
    try {
      const me = await api.me();
      const list = await api.projects();
      setProjects(list.data);
      setProjectId(list.data[0]?.id ?? null);
      setSession({ status: "ready", user: me.data });
    } catch (e) {
      if (e.status === 401 || e.status === 403) signOut();
      else setSession({ status: "error", message: e.message });
    }
  }, [signOut]);

  useEffect(() => {
    window.addEventListener("auth:expired", signOut);
    Promise.resolve().then(load);
    return () => window.removeEventListener("auth:expired", signOut);
  }, [load, signOut]);

  if (session.status === "loading") return <Loader />;
  if (session.status === "error")
    return <ErrorState title="Cannot connect" description={session.message} onRetry={load} />;
  if (session.status === "guest") return <AuthPage onLogin={load} />;

  const project = projects.find((p) => p.id === projectId);
  const logout = () => api.logout().then(signOut).catch((e) => toast({ title: e.message, variant: "danger" }));

  const dialogs = {
    create: {
      title: "Create project",
      submitLabel: "Create project",
      fields: projectFields,
      onSubmit: async (v) => {
        const { data } = await api.createProject(v);
        setProjects((all) => [data, ...all]);
        setProjectId(data.id);
      },
    },
    edit: {
      title: "Edit project",
      submitLabel: "Save changes",
      fields: projectFields,
      initial: { name: project?.name, description: project?.description || "" },
      onSubmit: async (v) => {
        const { data } = await api.updateProject(projectId, v);
        setProjects((all) => all.map((p) => (p.id === data.id ? data : p)));
      },
    },
    remove: {
      title: "Delete project?",
      description: `"${project?.name}" will be permanently deleted.`,
      submitLabel: "Delete project",
      danger: true,
      onSubmit: async () => {
        await api.deleteProject(projectId);
        const rest = projects.filter((p) => p.id !== projectId);
        setProjects(rest);
        setProjectId(rest[0]?.id ?? null);
      },
    },
    account: {
      title: "Delete account?",
      description: "Your account and projects will be permanently deleted.",
      submitLabel: "Delete account",
      danger: true,
      onSubmit: async () => {
        await api.deleteAccount();
        await api.logout().catch(() => {});
        signOut();
      },
    },
  };

  return (
    <DashboardLayout
      sidebarProps={{
        groups,
        active: view,
        onNavigate: (v) => { setView(v); setSearch(""); },
        projectSwitcher: (
          <ProjectSwitcher
            projects={projects}
            value={projectId}
            onChange={(id) => { setProjectId(id); setSearch(""); }}
            onCreate={() => setModal("create")}
          />
        ),
      }}
      navbarProps={{
        user: { name: session.user.username, email: session.user.gmail },
        actions: <ThemeToggle />,
        search,
        onSearch: view === "users" ? setSearch : undefined,
        profileItems: [
          { id: "logout", label: "Sign out", icon: LogOut, onClick: logout },
          { id: "account", label: "Delete account", icon: Trash2, onClick: () => setModal("account") },
        ],
      }}
      footerProps={{ year: new Date().getFullYear(), links: [] }}
    >
      {project ? (
        <>
          <PageHeader
            title={view === "users" ? "Users" : "Roles"}
            description={project.description || project.name}
            actions={
              <>
                <Button variant="secondary" onClick={() => setModal("edit")}>Edit project</Button>
                <Button variant="danger" onClick={() => setModal("remove")}>Delete</Button>
              </>
            }
          />
          <ProjectView key={`${projectId}-${view}`} projectId={projectId} view={view} search={search} />
        </>
      ) : (
        <EmptyState
          icon={FolderKanban}
          title="No projects yet"
          description="Create a project to manage its users and roles."
          action={<Button onClick={() => setModal("create")}>Create project</Button>}
        />
      )}
      {modal && <FormModal key={modal} {...dialogs[modal]} onClose={() => setModal(null)} />}
    </DashboardLayout>
  );
}
