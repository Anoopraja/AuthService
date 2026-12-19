import { useState } from "react";
import { Button, Card, Switch } from "../../../components/ui";
import { useToast } from "../../../components/feedback";

const settingOptions = [
  {
    id: "email",
    label: "Email & password",
    description: "Allow sign-in with email and password.",
  },
  {
    id: "social",
    label: "Social sign-in",
    description: "Enable external identity providers.",
  },
  {
    id: "otp",
    label: "Phone verification",
    description: "Allow one-time codes via phone.",
  },
  {
    id: "verify",
    label: "Require verified email",
    description: "Require email verification in sign-in flows.",
  },
];

export default function AuthSettings() {
  const [settings, setSettings] = useState({
    email: true,
    social: false,
    otp: false,
    verify: true,
  });
  const { toast } = useToast();

  return (
    <Card
      title="Sign-in configuration"
      description="Choose which authentication methods appear in the demo."
      className="preview-settings"
      footer={
        <Button
          onClick={() =>
            toast({
              title: "Demo preferences saved",
              message: "No backend was contacted.",
            })
          }
        >
          Save changes
        </Button>
      }
    >
      {settingOptions.map((setting) => (
        <div className="preview-setting" key={setting.id}>
          <Switch
            label={setting.label}
            description={setting.description}
            checked={settings[setting.id]}
            onChange={(value) =>
              setSettings((current) => ({ ...current, [setting.id]: value }))
            }
          />
        </div>
      ))}
    </Card>
  );
}
