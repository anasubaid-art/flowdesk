export default function BoardList({
    tasks,
    users,
    columns,
    onOpenTask,
}) {
    return (
        <div className="board-list">
            <table>
                <thead>
                    <tr>
                        <th>Task</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Assignee</th>
                        <th>Due date</th>
                    </tr>
                </thead>

                <tbody>
                    {tasks.map((task) => {
                        const assigneeIds = (
                            task.assigneeIds ??
                            [task.assigneeId]
                        ).map(String);

                        const assignees = users.filter(
                            (user) =>
                                assigneeIds.includes(
                                    String(user.id)
                                )
                        );

                        const column = columns.find(
                            (item) =>
                                item.id === task.status
                        );

                        return (
                            <tr key={task.id}>
                                <td data-label="Task">
                                    <button
                                        type="button"
                                        className="task-open-button"
                                        onClick={() => onOpenTask(task.id)}
                                    >
                                        {task.title}
                                    </button>
                                </td>

                                <td data-label="Status">
                                    {column?.title}
                                </td>

                                <td data-label="Priority">
                                    <span
                                        className={`board-card--priority board-card--priority-${task.priority}`}
                                    >
                                        {task.priority}
                                    </span>
                                </td>

                                <td data-label="Assignee">
                                    {assignees.length
                                        ? assignees
                                            .map((user) => user.name)
                                            .join(', ')
                                        : 'Unassigned'}
                                </td>

                                <td data-label="Due date">
                                    {task.dueDate
                                        ? new Date(
                                            `${task.dueDate}T00:00:00`
                                        ).toLocaleDateString(
                                            'en-US',
                                            {
                                                month: 'short',
                                                day: 'numeric',
                                            }
                                        )
                                        : 'No date'}
                                </td>
                            </tr>
                        );
                    })}

                    {tasks.length === 0 && (
                        <tr>
                            <td colSpan={5}>
                                No tasks found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}