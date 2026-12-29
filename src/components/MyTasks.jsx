import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router';
import { toggleTaskComplete } from '../features/workspace/workspaceSlice';

export default function MyTasks() {
    const dispatch = useDispatch();

    const user = useSelector((state) => state.auth.user);

    const tasks = useSelector(
        (state) => state.workspace.tasks
    );

    const projects = useSelector(
        (state) => state.workspace.projects
    );

    const myTasks = tasks.filter((task) => {
        const assignees = task.assigneedIds ?? [task.assigneedId];
        return assignees.some(
            (id) => String(id) === String(user.id)
        );
    });

    function handleComplete(taskId) {
        dispatch(
            toggleTaskComplete({
                taskId,
                userId: user.id,
                userName: user.name,
                timestamp: new Date().toISOString(),
                activityId: crypto.randomUUID(),
            })
        );
    }

    function formatDate(date) {
        if (!date) return 'No date';

        const dueDate = new Date(date + 'T00:00:00');

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        if (dueDate.getTime() === today.getTime()) {
            return 'Today';
        }

        if (dueDate.getTime() === tomorrow.getTime()) {
            return 'Tomorrow';
        }

        return dueDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        });
    }

    return (
        <section className="my-tasks">
            <div className="my-tasks--header">
                <h2>My tasks</h2>

                <Link to="/app/board">
                    View board
                </Link>
            </div>

            <div className="my-tasks--list">
                {myTasks.length === 0 && (
                    <p>No tasks assigned to you.</p>
                )}

                {myTasks.map((task) => {
                    const project = projects.find(
                        (item) =>
                            String(item.id) === String(task.projectId)
                    );

                    return (
                        <div
                            className="my-tasks--item"
                            key={task.id}
                        >
                            <input
                                type="checkbox"
                                checked={task.status === 'done'}
                                onChange={() => handleComplete(task.id)}
                                aria-label={task.title}
                            />

                            <div className="my-tasks--info">
                                <h3
                                    className={
                                        task.status === 'done'
                                            ? 'completed'
                                            : ''
                                    }
                                >
                                    {task.title}
                                </h3>

                                <span>{project?.name}</span>
                            </div>

                            <span
                                className={`my-tasks--priority ${task.priority}`}
                            >
                                {task.priority}
                            </span>

                            <span className="my-tasks--date">
                                {formatDate(task.dueDate)}
                            </span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}