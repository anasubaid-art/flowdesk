import {
    useEffect,
    useRef,
    useState,
} from 'react';

import {
    useDispatch,
    useSelector,
} from 'react-redux';

import {
    updateMemberRole,
    removeMember,
} from '../features/workspace/workspaceSlice';

const roles = [
    'Owner',
    'Admin',
    'Member',
    'Viewer',
];

export default function TeamSettings({ showToast }) {
    const dispatch = useDispatch();

    const dialogRef = useRef(null);

    const users = useSelector(
        (state) => state.workspace.users
    );

    const currentUser = useSelector(
        (state) => state.auth.user
    );

    const [selectedMember, setSelectedMember] =
        useState(null);

    function getInitials(name) {
        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((word) => word[0])
            .join('')
            .toUpperCase();
    }

    function getRole(user) {
        return user.role || (
            String(user.id) === '1'
                ? 'Owner'
                : 'Member'
        );
    }

    function handleRoleChange(userId, role) {
        dispatch(
            updateMemberRole({
                userId,
                role,
            })
        );

        showToast('Member role updated.');
    }

    useEffect(() => {
        if (!selectedMember) return;

        const dialog = dialogRef.current;

        if (!dialog.open) {
            dialog.showModal();
        }

        return () => {
            dialog.close();
        };
    }, [selectedMember]);

    function handleRemove() {
        if (!selectedMember) return;

        dispatch(
            removeMember({
                userId: selectedMember.id,
                currentUserId: currentUser.id,
            })
        );

        setSelectedMember(null);

        showToast('Team member removed.');
    }

    return (
        <section className="settings-card">
            <div className="settings-card--header">
                <h2>Team</h2>

                <p>
                    Manage workspace members and their roles.
                </p>
            </div>

            <div className="settings-card--body">
                <div className="settings-team--header">
                    <h3>
                        Team members ({users.length})
                    </h3>
                </div>

                <div className="settings-team--table">
                    <table>
                        <thead>
                            <tr>
                                <th>Member</th>
                                <th>Role</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => {
                                const isCurrentUser =
                                    String(user.id) ===
                                    String(currentUser.id);

                                return (
                                    <tr key={user.id}>
                                        <td>
                                            <div className="settings-team--user">
                                                <div className="settings-team--avatar">
                                                    {user.avatar ? (
                                                        <img
                                                            src={user.avatar}
                                                            alt=""
                                                        />
                                                    ) : (
                                                        getInitials(user.name)
                                                    )}
                                                </div>

                                                <div>
                                                    <strong>
                                                        {user.name}

                                                        {isCurrentUser &&
                                                            ' (You)'}
                                                    </strong>

                                                    <p>{user.email}</p>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <select
                                                aria-label={`Role for ${user.name}`}
                                                value={getRole(user)}
                                                disabled={isCurrentUser}
                                                onChange={(event) =>
                                                    handleRoleChange(
                                                        user.id,
                                                        event.target.value
                                                    )
                                                }
                                            >
                                                {roles.map((role) => (
                                                    <option
                                                        key={role}
                                                        value={role}
                                                    >
                                                        {role}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>

                                        <td>
                                            {isCurrentUser ? (
                                                <span>—</span>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="settings--remove"
                                                    onClick={() =>
                                                        setSelectedMember(user)
                                                    }
                                                >
                                                    Remove
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedMember && (
                <dialog
                    ref={dialogRef}
                    className="settings-confirm"
                    aria-labelledby="remove-member-title"
                    onCancel={() => setSelectedMember(null)}
                >
                    <h2 id="remove-member-title">
                        Remove team member?
                    </h2>

                    <p>
                        Are you sure you want to remove
                        {' '}
                        <strong>
                            {selectedMember.name}
                        </strong>
                        {' '}
                        from this workspace?
                    </p>

                    <p>
                        Their tasks will remain in the workspace.
                    </p>

                    <div className="settings-confirm--actions">
                        <button
                            type="button"
                            className="button button--secondary"
                            onClick={() =>
                                setSelectedMember(null)
                            }
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            className="settings-confirm--delete"
                            onClick={handleRemove}
                        >
                            Remove member
                        </button>
                    </div>
                </dialog>
            )}
        </section>
    );
}