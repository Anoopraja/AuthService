import { useState } from "react";
import { Badge, Button, Card, Modal, Table } from "../../../components/ui";
import { useToast } from "../../../components/feedback";

const initialSessions = [
  {
    id: "s1",
    device: "Chrome on macOS",
    email: "aarav@example.com",
    status: "Active",
    activity: "Just now",
  },
  {
    id: "s2",
    device: "Safari on iPhone",
    email: "priya@example.com",
    status: "Active",
    activity: "12 min ago",
  },
  {
    id: "s3",
    device: "Firefox on Linux",
    email: "rohan@example.com",
    status: "Active",
    activity: "1 hr ago",
  },
];

export default function Sessions() {
  const [rows, setRows] = useState(initialSessions);
  const [selected, setSelected] = useState(null);
  const { toast } = useToast();

  function revokeSelected() {
    setRows((currentRows) =>
      currentRows.map((row) =>
        row.id === selected.id ? { ...row, status: "Revoked" } : row,
      ),
    );
    setSelected(null);
    toast({ title: "Demo session revoked" });
  }

  return (
    <>
      <Card
        title="Device sessions"
        description="Demonstration sessions"
        className="preview-table-card"
      >
        <Table
          caption="Sessions"
          rows={rows}
          columns={[
            { key: "device", header: "Device" },
            { key: "email", header: "User" },
            { key: "activity", header: "Last activity" },
            {
              key: "status",
              header: "Status",
              render: (row) => (
                <Badge
                  variant={row.status === "Active" ? "success" : "neutral"}
                  dot
                >
                  {row.status}
                </Badge>
              ),
            },
            {
              key: "revoke",
              header: "",
              align: "right",
              render: (row) => (
                <Button
                  variant="danger"
                  size="sm"
                  disabled={row.status !== "Active"}
                  onClick={() => setSelected(row)}
                >
                  Revoke
                </Button>
              ),
            },
          ]}
        />
      </Card>
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Revoke session?"
        description="This only changes the local demo session."
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={revokeSelected}>
              Revoke session
            </Button>
          </>
        }
      />
    </>
  );
}
