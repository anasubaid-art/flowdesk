import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createTask } from '../features/workspace/workspaceSlice';
import searchIcon from '../assets/icons/search.svg';

export default function CreateTaskModal({
    onClose,
    initialProjectId,
}) {
    const dispatch = useDispatch();
    const dialogRef = useRef(null);

    const user = useSelector((state) => state.auth.user);

    const projects = useSelector(
        (state) => state.workspace.projects
    );

    const users = useSelector(
        (state) => state.workspace.users
    );

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [projectId, setProjectId] = useState(
        String(initialProjectId ?? projects[0]?.id ?? '')
    );
    const [status, setStatus] = useState('todo');
    const [priority, setPriority] = useState('medium');
    const [dueDate, setDueDate] = useState('');
    const [search, setSearch] = useState('');
    const [assigneeIds, setAssigneeIds] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog.showModal();

        return () => dialog.close();
    }, []);

    const selectedProject = projects.find(
        (project) => String(project.id) === projectId
    );

    const projectMembers = users.filter((member) =>
        selectedProject?.members?.some(
            (id) => String(id) === String(member.id)
        )
    );

    const filteredMembers = projectMembers.filter((member) =>
        member.name.toLowerCase().includes(
            search.trim().toLowerCase()
        )
    );

    function handleAssigneeToggle(memberId) {
        const id = String(memberId);

        setAssigneeIds((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );

        setError('');
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim()) {
            setError('Task title is required.');
            return;
        }

        if (title.trim().length < 3) {
            setError('Title must be at least 3 characters.');
            return;
        }

        if (!selectedProject) {
            setError('Please select a project.');
            return;
        }

        if (!assigneeIds.length) {
            setError('Please select at least one assignee.');
            return;
        }

        const taskId = crypto.randomUUID();
        const timestamp = new Date().toISOString();

        const newTask = {
            id: taskId,
            title: title.trim(),
            description: description.trim(),
            projectId,
            status,
            priority,
            dueDate,
            assigneeIds,
            createdBy: String(user.id),
            createdAt: timestamp,
            completedAt: status === 'done' ? timestamp : null,
            checklist: [],
            comments: [],
        };

        const activity = {
            id: crypto.randomUUID(),
            userId: user.id,
            userName: user.name,
            taskId,
            projectId,
            description: `created task "${title.trim()}"`,
            createdAt: timestamp,
        };

        dispatch(
            createTask({
                task: newTask,
                activity,
            })
        );

        onClose();
    }

    return (
        <dialog
            ref={dialogRef}
            className="task-modal"
            aria-labelledby="task-modal-title"
            onCancel={onClose}
        >
            <form onSubmit={handleSubmit}>
                <div className="task-modal--header">
                    <h2 id="task-modal-title">
                        Add task
                    </h2>

                    <button
                        type="button"
                        className="task-modal--close"
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        ×
                    </button>
                </div>

                <div className="task-modal--section">
                    <div className="task-modal--field">
                        <label htmlFor="task-title">
                            Title
                        </label>

                        <input
                            id="task-title"
                            type="text"
                            placeholder="For example: Build login form"
                            value={title}
                            maxLength={100}
                            onChange={(event) => {
                                setTitle(event.target.value);
                                setError('');
                            }}
                            autoFocus
                        />
                    </div>

                    <div className="task-modal--field">
                        <label htmlFor="task-description">
                            Description
                        </label>

                        <textarea
                            id="task-description"
                            placeholder="Add details"
                            rows={3}
                            maxLength={1000}
                            value={description}
                            onChange={(event) =>
                                setDescription(event.target.value)
                            }
                        />
                    </div>
                </div>

                <div className="task-modal--section">
                    <div className="task-modal--grid">
                        <div className="task-modal--field">
                            <label htmlFor="task-project">
                                Project
                            </label>

                            <select
                                id="task-project"
                                value={projectId}
                                onChange={(event) => {
                                    setProjectId(event.target.value);
                                    setAssigneeIds([]);
                                    setSearch('');
                                    setError('');
                                }}
                            >
                                {projects.map((project) => (
                                    <option
                                        key={project.id}
                                        value={project.id}
                                    >
                                        {project.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="task-modal--field">
                            <label htmlFor="task-status">
                                Status
                            </label>

                            <select
                                id="task-status"
                                value={status}
                                onChange={(event) =>
                                    setStatus(event.target.value)
                                }
                            >
                                <option value="todo">To do</option>
                                <option value="inprogress">
                                    In progress
                                </option>
                                <option value="review">Review</option>
                                <option value="done">Done</option>
                            </select>
                        </div>

                        <div className="task-modal--field">
                            <label htmlFor="task-priority">
                                Priority
                            </label>

                            <select
                                id="task-priority"
                                value={priority}
                                onChange={(event) =>
                                    setPriority(event.target.value)
                                }
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <div className="task-modal--field">
                            <label htmlFor="task-due-date">
                                Due date
                            </label>

                            <input
                                id="task-due-date"
                                type="date"
                                value={dueDate}
                                onChange={(event) =>
                                    setDueDate(event.target.value)
                                }
                            />
                        </div>
                    </div>
                </div>

                <div className="task-modal--section">
                    <div className="task-modal--field">
                        <label htmlFor="assignee-search">
                            Assignees
                        </label>

                        <div className="task-modal--people">
                            <div className="task-modal--search">
                                <img
                                    src={searchIcon}
                                    alt=""
                                    width="18"
                                    height="18"
                                />

                                <input
                                    id="assignee-search"
                                    type="search"
                                    placeholder="Search people"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                />
                            </div>

                            <div className="task-modal--members">
                                {filteredMembers.length === 0 && (
                                    <p>No members found.</p>
                                )}

                                {filteredMembers.map((member) => (
                                    <label
                                        className="task-modal--member"
                                        key={member.id}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={assigneeIds.includes(
                                                String(member.id)
                                            )}
                                            onChange={() =>
                                                handleAssigneeToggle(
                                                    member.id
                                                )
                                            }
                                        />

                                        <span className="task-modal--avatar">
                                            {member.name
                                                .split(' ')
                                                .map((word) => word[0])
                                                .join('')
                                                .toUpperCase()}
                                        </span>

                                        <span>{member.name}</span>

                                        <span className="task-modal--role">
                                            {String(member.id) ===
                                                String(selectedProject?.ownerId)
                                                ? 'Owner'
                                                : member.role || 'Member'}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    {error && (
                        <p className="task-modal--error" role="alert">
                            {error}
                        </p>
                    )}
                </div>

                <div className="task-modal--footer">
                    <button
                        type="button"
                        className="button button--secondary"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="button button--primary"
                    >
                        Create task
                    </button>
                </div>
            </form>
        </dialog>
    );
}