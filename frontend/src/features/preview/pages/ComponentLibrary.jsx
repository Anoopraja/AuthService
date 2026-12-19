import { useState } from "react";
import { Copy, Mail, Plus, Settings } from "lucide-react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Divider,
  Dropdown,
  IconButton,
  Input,
  Modal,
  Pagination,
  Progress,
  RadioGroup,
  Select,
  Switch,
  Tabs,
  Textarea,
} from "../../../components/ui";
import {
  EmptyState,
  ErrorState,
  Loader,
  Skeleton,
  useToast,
} from "../../../components/feedback";

export default function ComponentLibrary() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "User",
    bio: "",
    agreed: false,
    enabled: true,
    choice: "email",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tab, setTab] = useState("All");
  const [page, setPage] = useState(1);
  const updateForm = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="preview-gallery">
      <Card title="Buttons & badges">
        <div className="preview-wrap">
          {["primary", "secondary", "dark", "ghost", "danger"].map(
            (variant) => (
              <Button
                key={variant}
                variant={variant}
                onClick={() => toast({ title: `${variant} button clicked` })}
              >
                {variant[0].toUpperCase() + variant.slice(1)}
              </Button>
            ),
          )}
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
          <IconButton
            icon={Plus}
            label="Add item"
            onClick={() => toast({ title: "Icon button clicked" })}
          />
        </div>
        <Divider />
        <div className="preview-wrap">
          {["neutral", "success", "warning", "danger", "info"].map(
            (variant) => (
              <Badge key={variant} variant={variant} dot>
                {variant[0].toUpperCase() + variant.slice(1)}
              </Badge>
            ),
          )}
        </div>
        <Divider />
        <div className="preview-wrap">
          <Avatar name="Aarav Mehta" size="sm" />
          <Avatar name="Priya Sharma" />
          <Avatar name="Anoop Rajapati" size="lg" />
        </div>
      </Card>

      <Card title="Form controls">
        <form
          className="preview-form"
          onSubmit={(event) => {
            event.preventDefault();
            toast({ title: "Demo form submitted" });
          }}
        >
          <Input
            label="Name"
            placeholder="Full name"
            value={form.name}
            required
            onChange={(event) => updateForm("name", event.target.value)}
          />
          <Input
            label="Email"
            type="email"
            required
            icon={Mail}
            placeholder="name@example.com"
            value={form.email}
            onChange={(event) => updateForm("email", event.target.value)}
          />
          <Select
            label="Role"
            options={["User", "Admin", "Shop owner"]}
            value={form.role}
            onChange={(event) => updateForm("role", event.target.value)}
          />
          <Textarea
            label="Bio"
            hint="Optional description"
            value={form.bio}
            onChange={(event) => updateForm("bio", event.target.value)}
          />
          <Checkbox
            label="I agree to the terms of this demo"
            required
            checked={form.agreed}
            onChange={(event) => updateForm("agreed", event.target.checked)}
          />
          <Switch
            label="Email notifications"
            checked={form.enabled}
            onChange={(value) => updateForm("enabled", value)}
          />
          <RadioGroup
            label="Preferred sign-in"
            value={form.choice}
            onChange={(value) => updateForm("choice", value)}
            options={[
              { label: "Email", value: "email" },
              { label: "Phone", value: "phone" },
            ]}
          />
          <Button type="submit">Save demo form</Button>
        </form>
      </Card>

      <Card title="Overlays & navigation">
        <div className="preview-wrap">
          <Button onClick={() => setIsModalOpen(true)}>Open modal</Button>
          <Dropdown
            label="Dropdown"
            items={[
              {
                label: "Copy example",
                icon: Copy,
                onClick: () => toast({ title: "Example action selected" }),
              },
              {
                label: "Edit settings",
                icon: Settings,
                onClick: () => toast({ title: "Settings action selected" }),
              },
            ]}
          />
        </div>
        <Divider />
        <Tabs
          items={["All", "Active", "Archived"].map((value) => ({
            label: value,
            value,
          }))}
          value={tab}
          onChange={setTab}
        />
        <p className="preview-muted">Selected filter: {tab}</p>
        <Divider />
        <Pagination page={page} total={48} pageSize={10} onChange={setPage} />
        <Divider />
        <Progress label="Monthly usage" value={72} showValue />
        <Modal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Example dialog"
          description="Reusable native dialog with focus management."
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setIsModalOpen(false);
                  toast({ title: "Confirmed" });
                }}
              >
                Confirm
              </Button>
            </>
          }
        >
          Place any React component here.
        </Modal>
      </Card>

      <Card title="Feedback states">
        <div className="preview-form">
          <Alert variant="success" title="Success">
            Your changes were saved.
          </Alert>
          <Alert variant="warning" title="Warning">
            Review your configuration.
          </Alert>
          <Alert variant="danger" title="Error">
            This is a demonstration error.
          </Alert>
          <Alert variant="info" title="Info">
            A new sign-in method is available.
          </Alert>
          <div className="preview-wrap">
            <Button
              variant="secondary"
              onClick={() =>
                toast({ title: "Saved", message: "Toast notification example" })
              }
            >
              Show toast
            </Button>
          </div>
          <Loader />
          <div className="preview-form">
            <Skeleton width="60%" height={16} />
            <Skeleton height={12} />
            <Skeleton width="82%" height={12} />
          </div>
        </div>
      </Card>

      <Card title="Empty state">
        <EmptyState
          title="No projects"
          description="Example for an empty collection."
          action={
            <Button
              icon={Plus}
              onClick={() => toast({ title: "Create action selected" })}
            >
              Create project
            </Button>
          }
        />
      </Card>
      <Card title="Error state">
        <ErrorState
          onRetry={() => toast({ title: "Retry requested", variant: "info" })}
        />
      </Card>
    </div>
  );
}
