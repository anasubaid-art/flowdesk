import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createProject } from "../features/workspace/workspaceSlice";

const colors = [
    '#4f46e5',
    '#16a34a',
    '#d97706',
    '#dc2626',
    '#2563eb',
    '#9333ea',
];

export default function createProjectModal({onClose}) {
    const dispatch = useDispatch();
    const dialogRef = useRef(null);

    const user = useSelector((state) => state.auth.user);
    const users = useSelector(
        (state) => state.workspace.users
    );
    const projects = useSelector(
        (state) => state.workspace.projects
    );
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [color, setColor] = useState(colors[0]);
    const [members, setMembers] = useState([String(user.id)]);
    const [error, setError] = useState('');

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog.showModal();

        return () => dialog.close();
    }, []);

    function handleMemberToggle(memberId) {
        const id = String(memberId);
        if (id === String(user.id)) return;

        setMembers((previous) =>
        previous.includes(id)
    ? previous.filter((item) => item !== id)
    : [...previous, id]
    );
    }

    function handleSubmit(event) {
        event.preventDefault();
        if (!name.trim()) {
            setError('Project name is required.');
            return;
        }

        if (name.trim().length < 3) {
            setError('Project name must be at least 3 characters.');
            return;
        }
        const alreadyExists = projects.some(
            (project) =>
                project.name.trim().toLowerCase() ===
            name.trim().toLowerCase()
        );
        if (alreadyExists) {
            setError('Project name already exists.');
            return;
        }

        const projectId = crypto.randomUUID();
        const timestamp = new Date().toISOString();

        const newProject = {
            id: projectId,
            name: name.trim(),
            description: description.trim(),
            color,
            members,
            ownerId: String(user.id),
            createdAt: timestamp,
        };
        const activity = {
            id: crypto.randomUUID(),
            userId: user.id,
            userName: user.name,
            projectId,
            description: `created project "${name.trim()}"`,
            createdAt: timestamp,
        };

        dispatch(
            createProject({
                project: newProject,
                activity,
            })
        );
        onClose();
    }

    return (
        <dialog
            ref={dialogRef}
            className="project-modal"
            aria-labelledby="project-modal-title"
            onCancel={onClose}
        >
            <form onSubmit={handleSubmit}>
                <div className="project-modal--header">
                    <h2 id="project-modal-title">
                        New project
                    </h2>

                    <button
                        type="button"
                        className="project-modal--close"
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        ×
                    </button>
                </div>

                <div className="project-modal--body">
                    <div className="project-modal--field">
                        <label htmlFor="project-name">
                            Project name
                        </label>

                        <input
                            id="project-name"
                            type="text"
                            placeholder="Enter project name"
                            value={name}
                            maxLength={80}
                            onChange={(event) => {
                                setName(event.target.value);
                                setError('');
                            }}
                            autoFocus
                        />

                        {error && (
                            <span
                                className="project-modal--error"
                                role="alert"
                            >
                                {error}
                            </span>
                        )}
                    </div>

                    <div className="project-modal--field">
                        <label htmlFor="project-description">
                            Description
                        </label>

                        <textarea
                            id="project-description"
                            placeholder="Describe your project"
                            rows={4}
                            maxLength={500}
                            value={description}
                            onChange={(event) =>
                                setDescription(event.target.value)
                            }
                        />
                    </div>

                    <div className="project-modal--field">
                        <span>Project color</span>

                        <div className="project-modal--colors">
                            {colors.map((item) => (
                                <button
                                    type="button"
                                    key={item}
                                    className={`project-modal--color ${
                                        color === item ? 'selected' : ''
                                    }`}
                                    style={{
                                        backgroundColor: item,
                                    }}
                                    onClick={() => setColor(item)}
                                    aria-label={`Select color ${item}`}
                                    aria-pressed={color === item}
                                >
                                    {color === item && '✓'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="project-modal--field">
                        <span>Team members</span>

                        <div className="project-modal--members">
                            {users.map((member) => (
                                <label
                                    key={member.id}
                                    className="project-modal--member"
                                >
                                    <input
                                        type="checkbox"
                                        checked={members.includes(
                                            String(member.id)
                                        )}
                                        disabled={
                                            String(member.id) ===
                                            String(user.id)
                                        }
                                        onChange={() =>
                                            handleMemberToggle(member.id)
                                        }
                                    />

                                    <span className="project-modal--avatar">
                                        {member.name
                                            .split(' ')
                                            .map((word) => word[0])
                                            .join('')
                                            .toUpperCase()}
                                    </span>

                                    <span>
                                        {member.name}

                                        {String(member.id) ===
                                            String(user.id) && ' (You)'}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="project-modal--footer">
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
                        Create project
                    </button>
                </div>
            </form>
        </dialog>
    );
}