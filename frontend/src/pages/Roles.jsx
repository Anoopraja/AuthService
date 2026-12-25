import { useState, useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import {
  Shield,
  Plus,
  Search as SearchIcon,
  Trash2,
  KeyRound,
} from 'lucide-react'

// Components
import { PageHeader } from '../components/common.jsx'
import {
  Badge,
  Button,
  Field,
  Modal,
  Search,
} from '../components/ui.jsx'
import {
  EmptyState,
  FormError,
  Resource,
} from '../components/feedback.jsx'

// APIs
import { roleApi } from '../api/role.api.js'
import { userApi } from '../api/user.api.js'
import { errorMessage } from '../api/client.js'

// Hooks and utilities
import { useResource } from '../utils/useResource.js'
import { useToast } from '../context/ToastContext.jsx'
import { formatDate } from '../utils/format.js'

// Shared components
import { ConfirmDelete } from './Overview.jsx'


// ==========================================
// CREATE ROLE FORM
// ==========================================

const permissionOptions = ['read', 'write', 'update', 'delete']

function PermissionCheckboxes({ value, onChange, disabled }) {
  return (
    <div className="permission-options">
      {permissionOptions.map((permission) => (
        <label className="permission-option" key={permission}>
          <input
            type="checkbox"
            checked={value.includes(permission)}
            disabled={disabled}
            onChange={(event) => onChange(
              event.target.checked
                ? [...value, permission]
                : value.filter((selected) => selected !== permission)
            )}
          />
          <span>{permission}</span>
        </label>
      ))}
    </div>
  )
}

function RoleForm({ projectId, onClose, onSaved }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [permissions, setPermissions] = useState([])

  const toast = useToast()

  async function submit(e) {
    e.preventDefault()

    const data = Object.fromEntries(
      new FormData(e.currentTarget)
    )

    const name = data.name.trim()

    if (!name) {
      setError('Enter a role name.')
      return
    }

    const body = {
      name,
      description: data.description.trim(),
      isDefault: data.isDefault === 'on',
      permissions,
    }

    setBusy(true)
    setError('')

    try {
      await roleApi.create(projectId, body)

      toast('Role created.')
      onSaved()
      onClose()
    } catch (error) {
      setError(errorMessage(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      title="Create role"
      description="Define a role for users in this project."
      onClose={onClose}
      busy={busy}
    >
      <form className="form-stack" onSubmit={submit}>

        <Field label="Role name *">
          <input
            name="name"
            required
            autoFocus
            disabled={busy}
            placeholder="e.g. buyer"
          />
        </Field>

        <Field label="Description (optional)">
          <textarea
            name="description"
            rows="3"
            disabled={busy}
            placeholder="Describe this role"
          />
        </Field>

        <div className="field">
          <span>Permissions (optional)</span>
          <PermissionCheckboxes
            value={permissions}
            onChange={setPermissions}
            disabled={busy}
          />
        </div>

        <label className="checkbox-line">
          <input
            type="checkbox"
            name="isDefault"
            disabled={busy}
          />

          <div>
            <strong>Default role</strong>
            <small>
              Mark this role as the project default.
            </small>
          </div>
        </label>

        <FormError message={error} />

        <div className="modal-actions">
          <Button
            type="button"
            variant="secondary"
            disabled={busy}
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button type="submit" busy={busy}>
            Create role
          </Button>
        </div>

      </form>
    </Modal>
  )
}

function PermissionForm({ projectId, role, onClose, onSaved }) {
  const [keys, setKeys] = useState(
    (role.permissions || [])
      .map((permission) => permission.key)
      .filter((permission) => permissionOptions.includes(permission))
  )
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const toast = useToast()

  async function submit(event) {
    event.preventDefault()

    setBusy(true)
    setError('')
    try {
      await roleApi.replacePermissions(projectId, role.id, keys)
      toast('Role permissions updated.')
      onSaved()
      onClose()
    } catch (requestError) {
      setError(errorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      title={`Permissions for ${role.name}`}
      description="Set the permission keys assigned to this role."
      onClose={onClose}
      busy={busy}
    >
      <form className="form-stack" onSubmit={submit}>
        <div className="field">
          <span>Permissions</span>
          <small>Select the actions this role can perform. Saving replaces current permissions.</small>
          <PermissionCheckboxes
            value={keys}
            onChange={setKeys}
            disabled={busy}
          />
        </div>

        <FormError message={error} />
        <div className="modal-actions">
          <Button
            type="button"
            variant="secondary"
            disabled={busy}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button type="submit" busy={busy}>Save permissions</Button>
        </div>
      </form>
    </Modal>
  )
}


// ==========================================
// ROLE CARD
// ==========================================

function RoleCard({
  role,
  assigned,
  usersLoading,
  usersError,
  onDelete,
  onEditPermissions,
}) {
  return (
    <div className="panel role-card">

      <div className="project-card-top">
        <span className="project-icon">
          <Shield size={22} />
        </span>

        {role.isDefault && (
          <Badge tone="purple">Default</Badge>
        )}
      </div>

      <h2>{role.name}</h2>

      <p>{role.description || 'No description'}</p>

      <div className="role-meta">

        <div>
          <small>Assigned users</small>

          <strong>
            {usersLoading
              ? '…'
              : usersError
                ? '—'
                : assigned}
          </strong>
        </div>

        <div>
          <small>Created</small>
          <strong>{formatDate(role.createdAt)}</strong>
        </div>

      </div>

      <div className="role-permissions">
        <small>Permissions ({role.permissions?.length || 0})</small>
        {role.permissions?.length ? (
          <div className="permission-keys">
            {role.permissions.map((permission) => (
              <code key={permission.id || permission.key}>{permission.key}</code>
            ))}
          </div>
        ) : (
          <span className="muted">No permissions assigned</span>
        )}
      </div>

      <Button
        variant="secondary"
        aria-label={`Edit ${role.name} permissions`}
        onClick={() => onEditPermissions(role)}
      >
        <KeyRound size={16} />
        Edit permissions
      </Button>

      <Button
        variant="danger-outline"
        aria-label={`Delete ${role.name} role`}
        onClick={() => onDelete(role)}
      >
        <Trash2 size={16} />
        Delete role
      </Button>

    </div>
  )
}


// ==========================================
// ROLE LIST
// ==========================================

function RoleList({
  items,
  users,
  counts,
  search,
  setSearch,
  onCreate,
  onDelete,
  onEditPermissions,
}) {
  const query = search.toLowerCase().trim()

  const matched = items.filter((role) => {
    const text = `${role.name} ${role.description || ''}`

    return text.toLowerCase().includes(query)
  })

  return (
    <>
      <div className="summary-line">

        <span>
          <strong>{items.length}</strong>{' '}
          {items.length === 1 ? 'role' : 'roles'}
        </span>

        <div className="search-wrap">
          <SearchIcon size={17} />

          <Search
            value={search}
            onChange={setSearch}
            placeholder="Search roles"
          />
        </div>

      </div>

      {users.error && (
        <div className="notice">
          <span>User counts unavailable.</span>

          <Button
            variant="ghost"
            onClick={users.reload}
          >
            Retry
          </Button>
        </div>
      )}

      {!matched.length ? (
        <div className="panel">
          <EmptyState
            icon={Shield}
            title={
              items.length
                ? 'No matching roles'
                : 'No roles yet'
            }
            description={
              items.length
                ? 'Try another search.'
                : 'Create a role to assign to new users.'
            }
            action={
              !items.length ? (
                <Button onClick={onCreate}>
                  <Plus size={16} />
                  Create role
                </Button>
              ) : null
            }
          />
        </div>
      ) : (
        <div className="project-grid">
          {matched.map((role) => (
            <RoleCard
              key={role.id}
              role={role}
              assigned={counts.get(role.id) || 0}
              usersLoading={users.loading}
              usersError={users.error}
              onDelete={onDelete}
              onEditPermissions={onEditPermissions}
            />
          ))}
        </div>
      )}
    </>
  )
}


// ==========================================
// MAIN ROLES PAGE
// ==========================================

export default function Roles() {
  const { projectId } = useOutletContext()

  const roles = useResource(roleApi.all, projectId)
  const users = useResource(userApi.all, projectId)

  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [remove, setRemove] = useState(null)
  const [editingPermissions, setEditingPermissions] = useState(null)

  const toast = useToast()

  // Calculate assigned users for each role
  const counts = useMemo(() => {
    const map = new Map()

    for (const user of users.data || []) {
      map.set(
        user.roleId,
        (map.get(user.roleId) || 0) + 1
      )
    }

    return map
  }, [users.data])
  const removeAssigned = remove ? counts.get(remove.id) || 0 : 0

  // Handle successful deletion
  function handleDeleted() {
    toast(removeAssigned ? 'Role and assigned user accounts deleted.' : 'Role deleted.')

    setRemove(null)
    roles.reload()
    users.reload()
  }

  return (
    <>
      <PageHeader
        title="Roles"
        description="Define custom roles and see how users are assigned."
        action={
          <Button onClick={() => setOpen(true)}>
            <Plus size={18} />
            Create role
          </Button>
        }
      />

      <Resource resource={roles}>
        {(items) => (
          <RoleList
            items={items}
            users={users}
            counts={counts}
            search={search}
            setSearch={setSearch}
            onCreate={() => setOpen(true)}
            onDelete={setRemove}
            onEditPermissions={setEditingPermissions}
          />
        )}
      </Resource>

      {/* Create role modal */}
      {open && (
        <RoleForm
          projectId={projectId}
          onClose={() => setOpen(false)}
          onSaved={roles.reload}
        />
      )}

      {editingPermissions && (
        <PermissionForm
          projectId={projectId}
          role={editingPermissions}
          onClose={() => setEditingPermissions(null)}
          onSaved={roles.reload}
        />
      )}

      {/* Delete role confirmation */}
      {remove && (
        <ConfirmDelete
          title={removeAssigned ? 'Delete role and users?' : 'Delete role?'}
          description={removeAssigned
            ? `This will permanently delete this role and ${removeAssigned} assigned user account${removeAssigned === 1 ? '' : 's'}. This cannot be undone.`
            : 'This will permanently delete this role. This cannot be undone.'}
          expected={remove.name}
          action={() =>
            roleApi.remove(projectId, remove.id)
          }
          onClose={() => setRemove(null)}
          onDeleted={handleDeleted}
        />
      )}
    </>
  )
}