import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Badge, Button, Table } from "../../components/ui";
import { ErrorState, Loader, useToast } from "../../components/feedback";
import { api } from "../../api";
import FormModal from "./FormModal";

export default function ProjectView({ projectId, view, search }) {
  const { toast } = useToast();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(false);

  const load = useCallback(
    () =>
      Promise.all([api.users(projectId), api.roles(projectId)])
        .then(([u, r]) => {
          setData({ users: u.data, roles: r.data });
          setError("");
        })
        .catch((e) => setError(e.message)),
    [projectId],
  );
  useEffect(() => { load(); }, [load]);

  if (error) return <ErrorState title="Could not load project" description={error} onRetry={load} />;
  if (!data) return <Loader />;

  const isUsers = view === "users";
  const roleName = Object.fromEntries(data.roles.map((r) => [r.id, r.name]));
  const query = search.trim().toLowerCase();
  const rows = isUsers
    ? data.users.filter((u) => `${u.username} ${u.email}`.toLowerCase().includes(query))
    : data.roles;
  const columns = isUsers
    ? [
        { key: "username", header: "Username" },
        { key: "email", header: "Email" },
        { key: "role", header: "Role", render: (u) => roleName[u.roleId] },
        { key: "status", header: "Status", render: (u) => <Badge variant={u.isActive ? "success" : "danger"}>{u.isActive ? "Active" : "Inactive"}</Badge> },
      ]
    : [
        { key: "name", header: "Role" },
        { key: "description", header: "Description" },
        { key: "isDefault", header: "Default", render: (r) => (r.isDefault ? "Yes" : "No") },
      ];
  const fields = isUsers
    ? [
        { name: "username", label: "Username", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "phone", label: "Phone", type: "tel" },
        { name: "password", label: "Password", type: "password", required: true, minLength: 8, maxLength: 72, autoComplete: "new-password" },
        { name: "roleId", label: "Role", type: "select", required: true, placeholder: "Select a role", options: data.roles.map((r) => ({ value: r.id, label: r.name })) },
      ]
    : [
        { name: "name", label: "Name", required: true },
        { name: "description", label: "Description", type: "textarea" },
        { name: "isDefault", label: "Default role", type: "checkbox" },
      ];
  const noun = isUsers ? "user" : "role";

  return (
    <>
      <div className="app-actions">
        <Button icon={Plus} disabled={isUsers && !data.roles.length} onClick={() => setModal(true)}>Add {noun}</Button>
      </div>
      <Table columns={columns} rows={rows} empty={isUsers && !data.roles.length ? "Create a role before adding users." : `No ${noun}s found.`} />
      {modal && (
        <FormModal
          title={`Add ${noun}`}
          submitLabel={`Add ${noun}`}
          fields={fields}
          initial={isUsers ? {} : { isDefault: false }}
          onClose={() => setModal(false)}
          onSubmit={async (values) => {
            await (isUsers ? api.createUser : api.createRole)(projectId, values);
            toast({ title: `${isUsers ? "User" : "Role"} added` });
            load();
          }}
        />
      )}
    </>
  );
}
