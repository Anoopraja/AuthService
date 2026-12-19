import { useMemo, useState } from "react";
import { Eye, LockKeyhole, MoreHorizontal, Trash2 } from "lucide-react";
import {
  Badge,
  Card,
  Dropdown,
  Pagination,
  Table,
  Tabs,
} from "../../../components/ui";
import { SearchBar } from "../../../components/common";
import { statusVariant } from "../data";
import { UserIdentity } from "../components/UserIdentity";

export default function UserList({
  users,
  search,
  onSearch,
  onUser,
  onRemove,
  onStatus,
}) {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const filtered = useMemo(
    () =>
      users.filter(
        (user) =>
          (filter === "All" || user.status === filter) &&
          [user.name, user.email, user.role]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase()),
      ),
    [users, filter, search],
  );
  const pageSize = 5;
  const safePage = Math.min(
    page,
    Math.max(1, Math.ceil(filtered.length / pageSize)),
  );
  const columns = [
    {
      key: "name",
      header: "User",
      render: (user) => <UserIdentity user={user} />,
    },
    { key: "role", header: "Role" },
    {
      key: "status",
      header: "Status",
      render: (user) => (
        <Badge variant={statusVariant(user.status)} dot>
          {user.status}
        </Badge>
      ),
    },
    { key: "created", header: "Registered" },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (user) => (
        <Dropdown
          label={`Actions for ${user.name}`}
          trigger={<MoreHorizontal size={17} />}
          items={[
            { label: "View user", icon: Eye, onClick: () => onUser(user) },
            {
              label:
                user.status === "Active" ? "Suspend user" : "Activate user",
              icon: LockKeyhole,
              onClick: () =>
                onStatus(
                  user.id,
                  user.status === "Active" ? "Suspended" : "Active",
                ),
            },
            { separator: true },
            {
              label: "Delete user",
              icon: Trash2,
              danger: true,
              onClick: () => onRemove(user),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <Card
      className="preview-table-card"
      title="All users"
      description={`${users.length} accounts in this project`}
      footer={
        <Pagination
          page={safePage}
          total={filtered.length}
          pageSize={pageSize}
          onChange={setPage}
        />
      }
    >
      <div className="preview-table-toolbar">
        <Tabs
          items={["All", "Active", "Pending", "Suspended"].map((value) => ({
            label: value,
            value,
          }))}
          value={filter}
          onChange={(value) => {
            setFilter(value);
            setPage(1);
          }}
        />
        <SearchBar
          value={search}
          onChange={(value) => {
            onSearch(value);
            setPage(1);
          }}
          placeholder="Filter users…"
        />
      </div>
      <Table
        caption="Project users"
        columns={columns}
        rows={filtered.slice((safePage - 1) * pageSize, safePage * pageSize)}
        empty="No matching users."
      />
    </Card>
  );
}
