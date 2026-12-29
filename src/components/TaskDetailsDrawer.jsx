import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    moveTask,
    deleteTask,
} from '../features/workspace/workspaceSlice';
import EditTaskForm from './EditTaskForm.jsx';
import TaskChecklist from './TaskChecklist';
import TaskComments from './TaskComments';

export default function TaskDetailsDrawer({
    task,
    project,
    users,
    columns,
    onClose,
}) {
    const drawerRef = useRef(null);
    const [isEditing, setIsEditing] = useState(false);
    const dispatch = useDispatch();

    const currentUser = useSelector(
        (state) => state.auth.user
    );

    useEffect(() => {
        const drawer = drawerRef.current;

        drawer.showModal();

        return () => {
            drawer.close();
        };
    }, []);

    const assigneeIds = (
        task.assigneeIds ?? [task.assigneeId]
    ).map(String);

    const assignees = users.filter(
        (user) => assigneeIds.includes(String(user.id))
    );

    function handleStatusChange(event) {
        const newStatus = event.target.value;

        dispatch(
            moveTask({
                taskId: task.id,
                newStatus,
                userId: currentUser.id,
                userName: currentUser.name,
                timestamp: new Date().toISOString(),
                activityId: crypto.randomUUID(),
            })
        );
    }

    function handleDeleteTask() {
        dispatch(
            deleteTask({
                taskId: task.id,
                userId: currentUser.id,
                userName: currentUser.name,
                timestamp: new Date().toISOString(),
                activityId: crypto.randomUUID(),
                expiresAt: Date.now() + 5000,
            })
        );

        onClose();
    }

    return (
        <dialog
            ref={drawerRef}
            className="task-drawer"
            aria-labelledby="task-drawer-title"
            onCancel={onClose}
        >
            <div className="task-drawer--header">
                <span>
                    FD-{String(task.id).slice(0, 6).toUpperCase()}
                    {' · '}
                    {project?.name}
                </span>

                <button
                    type="button"
                    className="task-drawer--close"
                    onClick={onClose}
                    aria-label="Close task details"
                >
                    ×
                </button>
            </div>

            <div className="task-drawer--body">
                <h2
                    id="task-drawer-title"
                    className="task-drawer--title"
                >
                    {task.title}
                </h2>

                {isEditing ? (
                    <EditTaskForm
                        task={task}
                        users={users}
                        onCancel={() => setIsEditing(false)}
                        onSave={() => setIsEditing(false)}
                    />
                ) : (
                    <>
                        <button
                            type="button"
                            className="button button--secondary"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit task
                        </button>

                        <div className="task-drawer--details">
                            <div className="task-drawer--row">
                                <span>Status</span>

                                <select
                                    className="task-drawer--select"
                                    value={task.status}
                                    onChange={handleStatusChange}
                                    aria-label="Task status"
                                >
                                    {columns.map((column) => (
                                        <option
                                            key={column.id}
                                            value={column.id}
                                        >
                                            {column.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="task-drawer--row">
                                <span>Priority</span>

                                <span
                                    className={`board-card--priority board-card--priority-${task.priority}`}
                                >
                                    {task.priority}
                                </span>
                            </div>

                            <div className="task-drawer--row">
                                <span>Assignee</span>

                                <strong>
                                    {assignees.length
                                        ? assignees
                                            .map((user) => user.name)
                                            .join(', ')
                                        : 'Unassigned'}
                                </strong>
                            </div>

                            <div className="task-drawer--row">
                                <span>Due date</span>

                                <strong>
                                    {task.dueDate || 'No date'}
                                </strong>
                            </div>
                        </div>

                        <div className="task-drawer--description">
                            <h3>Description</h3>

                            <p>
                                {task.description ||
                                    'No description added.'}
                            </p>
                        </div>
                        <TaskChecklist task={task} />
                        <TaskComments task={task} />
                        <div className="task-drawer--danger">
                            <button
                                type="button"
                                className="task-drawer--delete"
                                onClick={handleDeleteTask}
                            >
                                Delete task
                            </button>
                        </div>
                    </>
                )}
            </div>
        </dialog>
    );
}