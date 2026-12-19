import { Avatar } from "../../../components/ui";

export function UserIdentity({ user }) {
  return (
    <div className="preview-identity">
      <Avatar
        name={user.name}
        className={`preview-avatar-${Number(user.id) % 4 || 0}`}
      />
      <div>
        <strong>{user.name}</strong>
        <small>{user.email}</small>
      </div>
    </div>
  );
}
