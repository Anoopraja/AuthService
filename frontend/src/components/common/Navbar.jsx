import { Bell, Menu, ChevronDown } from "lucide-react";
import { Avatar, Dropdown, IconButton } from "../ui";
import SearchBar from "./SearchBar";
export default function Navbar({
  user,
  search,
  onSearch,
  onMenu,
  onNotifications,
  profileItems = [],
  actions,
  searchPlaceholder = "Search users…",
}) {
  return (
    <header className="au-navbar">
      <div className="au-navbar-start">
        {onMenu && (
          <IconButton
            icon={Menu}
            label="Open navigation"
            className="au-menu-mobile"
            onClick={onMenu}
          />
        )}
        {onSearch && (
          <SearchBar
            className="au-global-search"
            label="Search users"
            value={search}
            onChange={onSearch}
            placeholder={searchPlaceholder}
          />
        )}
      </div>
      <div className="au-navbar-end">
        {actions}
        {onNotifications && (
          <IconButton
            icon={Bell}
            label="Notifications"
            onClick={onNotifications}
          />
        )}
        {user && (
          <Dropdown
            label="Account menu"
            className="au-account-menu"
            trigger={
              <>
                <Avatar size="sm" name={user.name} src={user.avatar} />
                <span className="au-account-text">
                  <strong>{user.name}</strong>
                  <small>{user.email}</small>
                </span>
                <ChevronDown size={14} aria-hidden="true" />
              </>
            }
            items={profileItems}
          />
        )}
      </div>
    </header>
  );
}
