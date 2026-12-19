import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Eye,
  Globe,
  Mail,
  Plus,
  Settings,
  ShieldCheck,
  Smartphone,
  UserRoundPlus,
  Users,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Divider,
  IconButton,
  Progress,
  Select,
  Table,
} from "../../../components/ui";
import { StatCard } from "../../../components/common";
import { EmptyState } from "../../../components/feedback";
import { activityItems, statusVariant } from "../data";
import { UserIdentity } from "../components/UserIdentity";

function ActivityChart({ range }) {
  const dataset =
    range === "7d"
      ? [
          [145, 25],
          [100, 16],
          [192, 13],
          [168, 28],
          [263, 12],
          [178, 19],
          [210, 15],
        ]
      : [
          [432, 64],
          [684, 42],
          [369, 60],
          [738, 51],
          [819, 32],
          [558, 45],
          [873, 55],
        ];
  const max = range === "7d" ? 300 : 1000;
  const total = dataset.reduce(
    (sum, [success, failed]) => sum + success + failed,
    0,
  );
  const labels =
    range === "7d"
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : ["Nov 21", "Nov 26", "Dec 1", "Dec 6", "Dec 11", "Dec 16", "Dec 20"];

  return (
    <div>
      <div className="preview-chart-summary">
        <strong>{total.toLocaleString("en-US")}</strong>
        <Badge variant="success">
          <ArrowUpRight size={12} /> 12.4%
        </Badge>
        <span>Authentication requests</span>
      </div>
      <div
        className="preview-chart"
        role="img"
        aria-label={`Illustrative authentication activity: ${dataset.map(([success, failed], index) => `${labels[index]}: ${success} successful and ${failed} failed requests`).join("; ")}`}
      >
        <div className="preview-chart-labels">
          {[max, max * 0.75, max * 0.5, max * 0.25, 0].map((value) => (
            <span key={value}>{value}</span>
          ))}
        </div>
        <div className="preview-chart-plot">
          {dataset.map(([success, failed], index) => (
            <div className="preview-chart-column" key={labels[index]}>
              <div className="preview-bar-area">
                <div
                  className="preview-bar"
                  title={`${labels[index]}: illustrative activity`}
                  style={{
                    height: `${Math.min(100, ((success + failed) / max) * 100)}%`,
                  }}
                >
                  <div className="preview-bar-fail" style={{ flex: failed }} />
                  <div
                    className="preview-bar-success"
                    style={{ flex: success }}
                  />
                </div>
              </div>
              <span>{labels[index]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="preview-chart-legend">
        <span>
          <i className="preview-key-green" />
          Successful
        </span>
        <span>
          <i className="preview-key-gray" />
          Failed
        </span>
      </div>
    </div>
  );
}

export default function Overview({
  users,
  onUsers,
  onSettings,
  onUser,
  onAdd,
  projectName,
}) {
  const [range, setRange] = useState("7d");
  const methods = [
    { icon: Mail, label: "Email & password", value: 68, color: "green" },
    { icon: Globe, label: "Social sign-in", value: 24, color: "blue" },
    { icon: Smartphone, label: "Phone / OTP", value: 8, color: "orange" },
  ];

  return (
    <>
      <div className="preview-stats">
        <StatCard
          label="Total users"
          value="2,481"
          icon={Users}
          change="12.8%"
          note="vs last month"
        />
        <StatCard
          label="Active sessions"
          value="384"
          icon={Activity}
          change="8.2%"
          note="vs last month"
        />
        <StatCard
          label="New sign-ups"
          value="146"
          icon={UserRoundPlus}
          change="16.4%"
          note="vs last month"
        />
        <StatCard
          label="Sign-in success"
          value="99.2%"
          icon={ShieldCheck}
          change="0.6%"
          note="vs last month"
        />
      </div>

      <div className="preview-overview-grid">
        <Card
          title="Authentication activity"
          description="Sign-ins and registrations over time"
          action={
            <Select
              aria-label="Chart date range"
              value={range}
              options={[
                { value: "7d", label: "Last 7 days" },
                { value: "30d", label: "Last 30 days" },
              ]}
              onChange={(event) => setRange(event.target.value)}
            />
          }
        >
          <ActivityChart range={range} />
        </Card>

        <Card
          title="Authentication methods"
          description="Usage by sign-in method"
          action={
            <IconButton
              icon={Settings}
              label="Manage methods"
              variant="ghost"
              size="sm"
              onClick={onSettings}
            />
          }
        >
          <div className="preview-methods">
            {methods.map((method) => (
              <div className="preview-method" key={method.label}>
                <span
                  className={`preview-method-icon preview-tone-${method.color}`}
                >
                  <method.icon size={18} />
                </span>
                <div>
                  <div className="preview-method-label">
                    <strong>{method.label}</strong>
                    <span>{method.value}%</span>
                  </div>
                  <Progress
                    label={method.label}
                    value={method.value}
                    variant={method.color === "orange" ? "warning" : "primary"}
                  />
                </div>
              </div>
            ))}
          </div>
          <Divider />
          <div className="preview-security">
            <span>
              <ShieldCheck size={19} />
            </span>
            <div>
              <strong>Project security</strong>
              <small>Manage policies for {projectName}.</small>
            </div>
            <IconButton
              icon={ArrowUpRight}
              label="Open authentication settings"
              variant="ghost"
              size="sm"
              onClick={onSettings}
            />
          </div>
        </Card>
      </div>

      <div className="preview-lower-grid">
        <Card
          title="Recent users"
          description="Latest registered accounts"
          action={
            <Button
              variant="secondary"
              size="sm"
              endIcon={ArrowUpRight}
              onClick={onUsers}
            >
              View users
            </Button>
          }
          className="preview-table-card"
        >
          <Table
            caption="Recent users"
            columns={[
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
              {
                key: "detail",
                header: "",
                align: "right",
                render: (user) => (
                  <IconButton
                    icon={Eye}
                    label={`View ${user.name}`}
                    variant="ghost"
                    size="sm"
                    onClick={() => onUser(user)}
                  />
                ),
              },
            ]}
            rows={users.slice(0, 4)}
            empty={
              <EmptyState
                title="No users yet"
                action={
                  <Button icon={Plus} size="sm" onClick={onAdd}>
                    Add user
                  </Button>
                }
              />
            }
          />
        </Card>

        <Card
          title="Recent activity"
          description="Latest authentication events"
        >
          <div className="preview-activity">
            {activityItems.map((item) => (
              <div key={item.title} className="preview-event">
                <span
                  className={`preview-method-icon preview-tone-${item.tone}`}
                >
                  <item.icon size={17} />
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.detail}</small>
                </div>
                <time>{item.time}</time>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
