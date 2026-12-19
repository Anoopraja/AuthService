import { useState } from "react";
import {
  ArrowUpRight,
  Bell,
  Code2,
  Layers3,
  Plus,
  UserRound,
  UserRoundPlus,
} from "lucide-react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Input,
  Modal,
  Select,
  Textarea,
} from "./components/ui";
import { Breadcrumb, PageHeader, ProjectSwitcher } from "./components/common";
import { EmptyState, useToast } from "./components/feedback";
import DashboardLayout from "./layouts/DashboardLayout";
import {
  AuthSettings,
  ComponentLibrary,
  initialProjects,
  initialUsers,
  navigationGroups,
  Overview,
  Sessions,
  statusVariant,
  UserList,
} from "./features/preview";
import { UserIdentity } from "./features/preview/components/UserIdentity";

const pageDetails = {
  overview: ["Overview", "Monitor authentication activity and account health."],
  users: ["Users", "Manage registered users and their roles."],
  sessions: ["Sessions", "View and manage active device sessions."],
  settings: ["Authentication", "Configure how users sign in to your project."],
  library: [
    "Component library",
    "Explore the reusable controls and feedback states.",
  ],
};

const emptyForm = { name: "", email: "", role: "User", description: "" };

export default function App() {
  const { toast } = useToast();
  const [view, setView] = useState("overview");
  const [projects, setProjects] = useState(initialProjects);
  const [projectId, setProjectId] = useState("docmed");
  const [usersByProject, setUsersByProject] = useState({
    docmed: initialUsers,
    college: initialUsers
      .slice(0, 3)
      .map((user) => ({ ...user, role: "User" })),
  });
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const project = projects.find((item) => item.id === projectId);
  const users = usersByProject[projectId] || [];
  const [title, description] = pageDetails[view];

  function navigate(nextView) {
    setView(nextView);
    setSearch("");
  }

  function openModal(kind, user) {
    setModal({ kind, user });
    setForm(emptyForm);
  }

  function updateUsers(update) {
    setUsersByProject((current) => ({
      ...current,
      [projectId]: update(current[projectId] || []),
    }));
  }

  function setUserStatus(id, status) {
    updateUsers((current) =>
      current.map((user) => (user.id === id ? { ...user, status } : user)),
    );
    toast({ title: "Demo user updated" });
  }

  function saveUser(event) {
    event.preventDefault();
    const email = form.email.trim();
    const name = form.name.trim();

    if (
      users.some((user) => user.email.toLowerCase() === email.toLowerCase())
    ) {
      toast({ title: "Email already exists", variant: "danger" });
      return;
    }
    if (!name || !email) return;

    updateUsers((current) => [
      {
        id: crypto.randomUUID(),
        name,
        email,
        role: form.role,
        status: "Pending",
        created: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      },
      ...current,
    ]);
    setModal(null);
    setView("users");
    setSearch("");
    toast({ title: "Demo user created" });
  }

  function saveProject(event) {
    event.preventDefault();
    const name = form.name.trim();
    if (!name) return;

    const id = crypto.randomUUID();
    setProjects((current) => [
      ...current,
      { id, name, environment: "Development" },
    ]);
    setProjectId(id);
    setView("overview");
    setSearch("");
    setModal(null);
    toast({ title: "Demo project created" });
  }

  return (
    <DashboardLayout
      sidebarProps={{
        groups: navigationGroups,
        active: view,
        onNavigate: navigate,
        projectSwitcher: (
          <ProjectSwitcher
            projects={projects}
            value={projectId}
            onChange={(id) => {
              setProjectId(id);
              setSearch("");
              setView("overview");
            }}
            onCreate={() => openModal("project")}
          />
        ),
        footer: (
          <div className="preview-sidebar-note">
            <span className="preview-sidebar-note-icon">
              <Layers3 size={18} />
            </span>
            <strong>UI starter kit</strong>
            <p>Local demonstration · no live API</p>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => navigate("library")}
            >
              Explore components <ArrowUpRight size={13} />
            </Button>
          </div>
        ),
      }}
      navbarProps={{
        user: { name: "Anoop Rajapati", email: "developer@example.com" },
        search,
        onSearch: (value) => {
          setSearch(value);
          setView("users");
        },
        onNotifications: () => openModal("notifications"),
        profileItems: [
          {
            label: "Account preview",
            icon: UserRound,
            onClick: () => openModal("profile"),
          },
          {
            label: "Component library",
            icon: Code2,
            onClick: () => navigate("library"),
          },
        ],
        actions: (
          <Badge variant="success" dot>
            Demo
          </Badge>
        ),
      }}
      footerProps={{
        links: [{ label: "Components", onClick: () => navigate("library") }],
        year: 2026,
      }}
    >
      <PageHeader
        title={title}
        description={description}
        breadcrumb={
          <Breadcrumb
            items={[
              {
                label: project?.name || "Project",
                onClick: () => navigate("overview"),
              },
              { label: title },
            ]}
          />
        }
        actions={
          view === "overview" || view === "users" ? (
            <>
              <Button
                variant="secondary"
                icon={Plus}
                onClick={() => openModal("project")}
              >
                New project
              </Button>
              <Button icon={UserRoundPlus} onClick={() => openModal("user")}>
                Add user
              </Button>
            </>
          ) : null
        }
      />

      {view === "overview" && (
        <Overview
          users={users}
          projectName={project?.name}
          onUsers={() => navigate("users")}
          onSettings={() => navigate("settings")}
          onUser={(user) => openModal("detail", user)}
          onAdd={() => openModal("user")}
        />
      )}
      {view === "users" && (
        <UserList
          key={projectId}
          users={users}
          search={search}
          onSearch={setSearch}
          onUser={(user) => openModal("detail", user)}
          onRemove={(user) => openModal("delete", user)}
          onStatus={setUserStatus}
        />
      )}
      {view === "sessions" && <Sessions key={projectId} />}
      {view === "settings" && <AuthSettings key={projectId} />}
      {view === "library" && <ComponentLibrary />}

      <Modal
        open={modal?.kind === "user"}
        onClose={() => setModal(null)}
        title="Add user"
        description="Create an account in the local preview."
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>
              Cancel
            </Button>
            <Button type="submit" form="add-user">
              Create user
            </Button>
          </>
        }
      >
        <form id="add-user" onSubmit={saveUser} className="preview-form">
          <Input
            label="Full name"
            required
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
          />
          <Input
            label="Email"
            required
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((current) => ({ ...current, email: event.target.value }))
            }
          />
          <Select
            label="Role"
            options={["User", "Admin", "Shop owner"]}
            value={form.role}
            onChange={(event) =>
              setForm((current) => ({ ...current, role: event.target.value }))
            }
          />
        </form>
      </Modal>

      <Modal
        open={modal?.kind === "project"}
        onClose={() => setModal(null)}
        title="Create project"
        description="Add a new workspace to the preview."
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>
              Cancel
            </Button>
            <Button type="submit" form="add-project">
              Create project
            </Button>
          </>
        }
      >
        <form id="add-project" onSubmit={saveProject} className="preview-form">
          <Input
            label="Project name"
            required
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
          />
          <Textarea
            label="Description"
            placeholder="Optional"
            value={form.description}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                description: event.target.value,
              }))
            }
          />
        </form>
      </Modal>

      <Modal
        open={modal?.kind === "detail"}
        onClose={() => setModal(null)}
        title="User details"
        footer={<Button onClick={() => setModal(null)}>Done</Button>}
      >
        {modal?.user && (
          <>
            <UserIdentity user={modal.user} />
            <div>
              Role: <strong>{modal.user.role}</strong>
            </div>
            <div>
              Status:{" "}
              <Badge variant={statusVariant(modal.user.status)}>
                {modal.user.status}
              </Badge>
            </div>
            <div>Registered: {modal.user.created}</div>
          </>
        )}
      </Modal>

      <Modal
        open={modal?.kind === "delete"}
        onClose={() => setModal(null)}
        title="Delete user?"
        description={`Remove ${modal?.user?.email || "this user"} from local demo data.`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                updateUsers((current) =>
                  current.filter((user) => user.id !== modal.user.id),
                );
                setModal(null);
                toast({ title: "Demo user deleted" });
              }}
            >
              Delete user
            </Button>
          </>
        }
      />

      <Modal
        open={modal?.kind === "notifications"}
        onClose={() => setModal(null)}
        title="Notifications"
      >
        <EmptyState
          icon={Bell}
          title="You're all caught up"
          description="No unread demo notifications."
        />
      </Modal>
      <Modal
        open={modal?.kind === "profile"}
        onClose={() => setModal(null)}
        title="Developer account"
      >
        <div className="preview-identity">
          <Avatar size="lg" name="Anoop Rajapati" />
          <div>
            <strong>Anoop Rajapati</strong>
            <small>developer@example.com</small>
          </div>
        </div>
        <Alert variant="info">
          Account preview only. Connect your authentication API to manage real
          accounts.
        </Alert>
      </Modal>
    </DashboardLayout>
  );
}
