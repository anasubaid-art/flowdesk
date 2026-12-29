export default function BoardTaskCard({
    task,
    project,
    users,
    isDragging,
    onDragStart,
    onDragEnd,
    onOpen,
}) {
    const assigneeIds = (
        task.assigneeIds ?? [task.assigneeId]
    ).map(String);

    const assignees = users.filter((user) =>
        assigneeIds.includes(String(user.id))
    );

    const checklist = task.checklist || [];

    const completedItems = checklist.filter(
        (item) => item.completed
    ).length;

    const dueDate = task.dueDate
        ? new Date(`${task.dueDate}T00:00:00`)
            .toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
            })
        : 'No date';

    function getInitials(name) {
        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((word) => word[0])
            .join('')
            .toUpperCase();
    }

    return (
        <article
            className={`board-card ${isDragging ? 'board-card--dragging' : ''
                }`}
            draggable={true}
            onDragStart={(event) =>
                onDragStart(event, task.id)
            }
            onDragEnd={onDragEnd}
        >
            <div className="board-card--header">
                <span className="board-card--id">
                    FD-{String(task.id).slice(0, 6).toUpperCase()}
                    {' · '}
                    {project?.name}
                </span>

                <span
                    className={`board-card--priority board-card--priority-${task.priority}`}
                >
                    {task.priority}
                </span>
            </div>

            <h3 className="board-card--title">
                <button
                    type="button"
                    className="task-open-button"
                    onClick={onOpen}
                >
                    {task.title}
                </button>
            </h3>

            <div className="board-card--footer">
                <div className="board-card--meta">
                    <span>
                        {dueDate}
                    </span>

                    <span>
                        ☑ {completedItems}/{checklist.length}
                    </span>
                </div>

                <div className="board-card--avatars">
                    {assignees.map((user) => (
                        <span
                            key={user.id}
                            className="board-card--avatar"
                            title={user.name}
                        >
                            {getInitials(user.name)}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
}