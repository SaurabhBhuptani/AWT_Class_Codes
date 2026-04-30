import { useState } from "react";
import Modal from "../../../shared/components/Modal";
import Input from "../../../shared/components/Input";
import Select from "../../../shared/components/Select";
import Button from "../../../shared/components/Button";
import Table from "../../../shared/components/Table";
import Badge from "../../../shared/components/Badge";
import { USER_STATUSES, ROLES } from "../../../utils/constants";
import { formatDate } from "../../../utils/helpers";

export default function LibrarianUserList({ users, onSave }) {
  const [editingUser, setEditingUser] = useState(null);
  const [draft, setDraft] = useState(null);

  const startEdit = (user) => {
    setEditingUser(user);
    setDraft({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      department: user.department || "",
    });
  };

  const columns = [
    { label: "Name" },
    { label: "Email" },
    { label: "Role" },
    { label: "Status" },
    { label: "Joined" },
    { label: "Borrowed" },
    { label: "Action" },
  ];

  return (
    <div>
      <PageHeaderBlock />
      <Table
        columns={columns}
        data={users}
        emptyText="No users found"
        renderRow={(user) => (
          <>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>
              <Badge tone={user.role === "librarian" ? "purple" : "info"}>
                {user.role}
              </Badge>
            </td>
            <td>
              <Badge tone={user.status === "Active" ? "success" : "danger"}>
                {user.status}
              </Badge>
            </td>
            <td>{formatDate(user.joinedAt)}</td>
            <td>{user.borrowedBooks?.length || 0}</td>
            <td>
              <Button variant="secondary" onClick={() => startEdit(user)}>
                Edit
              </Button>
            </td>
          </>
        )}
      />

      <Modal
        open={Boolean(editingUser)}
        title="Edit User"
        onClose={() => setEditingUser(null)}
        width="760px"
      >
        {draft && (
          <div className="form-grid">
            <Input
              label="Name"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            />
            <Input
              label="Email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            />
            <Select
              label="Role"
              options={ROLES}
              value={draft.role}
              onChange={(e) => setDraft({ ...draft, role: e.target.value })}
            />
            <Select
              label="Status"
              options={USER_STATUSES}
              value={draft.status}
              onChange={(e) => setDraft({ ...draft, status: e.target.value })}
            />
            <Input
              label="Department"
              value={draft.department}
              onChange={(e) => setDraft({ ...draft, department: e.target.value })}
            />

            <div className="inline-actions" style={{ justifyContent: "flex-end", gridColumn: "1 / -1" }}>
              <Button variant="secondary" onClick={() => setEditingUser(null)}>
                Cancel
              </Button>
              <Button
                onClick={async () => {
                  await onSave(editingUser.id, draft);
                  setEditingUser(null);
                }}
              >
                Save Changes
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function PageHeaderBlock() {
  return (
    <div className="section-card section-inner" style={{ marginBottom: 18 }}>
      <h2 style={{ margin: 0, fontSize: 30 }}>Users</h2>
    </div>
  );
}