import { Check, Layers3, Plus } from "lucide-react";
import { Dropdown } from "../ui";
export default function ProjectSwitcher({
  projects = [],
  value,
  onChange,
  onCreate,
}) {
  const project = projects.find((item) => item.id === value);
  return (
    <Dropdown
      align="start"
      className="au-project-switcher"
      label="Switch project"
      trigger={
        <>
          <span className="au-project-icon">
            <Layers3 size={18} aria-hidden="true" />
          </span>
          <span className="au-project-name">
            <strong>{project?.name || "Select project"}</strong>
            <small>{project?.environment || "Workspace"}</small>
          </span>
          <span className="au-project-chevron" aria-hidden="true">
            ⌄
          </span>
        </>
      }
      items={[
        ...projects.map((p) => ({
          id: p.id,
          label: p.name,
          icon: Layers3,
          trailing: p.id === value && <Check size={15} aria-hidden="true" />,
          onClick: () => onChange?.(p.id),
        })),
        ...(onCreate
          ? [
              { separator: true, id: "separator" },
              {
                id: "create",
                label: "Create project",
                icon: Plus,
                onClick: onCreate,
              },
            ]
          : []),
      ]}
    />
  );
}
