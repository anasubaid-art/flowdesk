import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateTask } from '../features/workspace/workspaceSlice';

export default function EditTaskForm({
    task,
    users,
    onCancel,
    onSave,
}) {
    const dispatch = useDispatch();

    const currentUser = useSelector(
        (state) => state.auth.user
    );

    const [title, setTitle] = useState(task.title);

    const [description, setDescription] = useState(
        task.description || ''
    );

    const [priority, setPriority] = useState(
        task.priority || 'medium'
    );

    const [dueDate, setDueDate] = useState(
        task.dueDate || ''
    );

    const [assigneeIds, setAssigneeIds] = useState(
        (task.assigneeIds ?? [task.assigneeId])
            .filter((id) => id != null)
            .map(String)
    );

    const [error, setError] = useState('');

    function handleAssigneeChange(userId) {
        const id = String(userId);

        setAssigneeIds((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim()) {
            setError('Task title is required.');
            return;
        }

        dispatch(
            updateTask({
                taskId: task.id,
                updates: {
                    title: title.trim(),
                    description: description.trim(),
                    priority,
                    dueDate,
                    assigneeIds,
                },
                userId: currentUser.id,
                userName: currentUser.name,
                timestamp: new Date().toISOString(),
                activityId: crypto.randomUUID(),
            })
        );

        onSave();
    }

    return (
        <form
            className="edit-task"
            onSubmit={handleSubmit}
        >
            <label className="edit-task--field">
                Task title

                <input
                    type="text"
                    value={title}
                    onChange={(event) => {
                        setTitle(event.target.value);
                        setError('');
                    }}
                    required
                />
            </label>

            {error && (
                <p className="edit-task--error" role="alert">
                    {error}
                </p>
            )}

            <label className="edit-task--field">
                Description

                <textarea
                    rows="4"
                    value={description}
                    onChange={(event) =>
                        setDescription(event.target.value)
                    }
                />
            </label>

            <label className="edit-task--field">
                Priority

                <select
                    value={priority}
                    onChange={(event) =>
                        setPriority(event.target.value)
                    }
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </label>

            <label className="edit-task--field">
                Due date

                <input
                    type="date"
                    value={dueDate}
                    onChange={(event) =>
                        setDueDate(event.target.value)
                    }
                />
            </label>

            <fieldset className="edit-task--members">
                <legend>Assignees</legend>

                {users.map((user) => (
                    <label
                        className="edit-task--member"
                        key={user.id}
                    >
                        <input
                            type="checkbox"
                            checked={assigneeIds.includes(
                                String(user.id)
                            )}
                            onChange={() =>
                                handleAssigneeChange(user.id)
                            }
                        />

                        {user.name}
                    </label>
                ))}
            </fieldset>

            <div className="edit-task--actions">
                <button
                    type="button"
                    className="button button--secondary"
                    onClick={onCancel}
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="button button--primary"
                >
                    Save changes
                </button>
            </div>
        </form>
    );
}