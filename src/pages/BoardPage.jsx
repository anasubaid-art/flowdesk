import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { moveTask } from "../features/workspace/workspaceSlice";
import BoardTaskCard from "../components/BoardTaskCard";
import CreateTaskModal from "../components/CreateTaskModal";
import BoardList from "../components/BoardList";
import TaskDetailsDrawer from '../components/TaskDetailsDrawer';
import { useSearchParams } from 'react-router';

const columns = [
    {
        id: 'todo',
        title: 'To do',
        color: '#64748b',
    },
    {
        id: 'inprogress',
        title: 'In progress',
        color: '#d97706',
    },
    {
        id: 'review',
        title: 'Review',
        color: '#0284c7',
    },
    {
        id: 'done',
        title: 'Done',
        color: '#16a34a',
    },
];

export default function BoardPage() {
    const dispatch = useDispatch();

    const currentUser = useSelector(
        (state) => state.auth.user
    );

    const [draggedTaskId, setDraggedTaskId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [assigneeFilter, setAssigneeFilter] = useState('all');
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [viewMode, setViewMode] = useState('board');
    const [mobileColumn, setMobileColumn] = useState('todo');
    const [selectedTaskId, setSelectedTaskId] = useState(null);

    const [dragOverColumn, setDragOverColumn] = useState(null);
    const { projects, tasks, users } = useSelector(
        (state) => state.workspace
    );

    const [searchParams, setSearchParams] =
        useSearchParams();

    const projectFromUrl = searchParams.get('project');

    const selectedProjectId = projects.some(
        (project) =>
            String(project.id) === projectFromUrl
    )
        ? projectFromUrl
        : String(projects[0]?.id ?? '');

    function setSelectedProjectId(projectId) {
        setMobileColumn('todo');
        const params = new URLSearchParams(searchParams);

        params.set('project', String(projectId));

        setSearchParams(params);
    }

    const selectedProject = projects.find(
        (project) =>
            String(project.id) === selectedProjectId
    );

    const projectTasks = tasks.filter(
        (task) =>
            String(task.projectId) === selectedProjectId
    );
    const selectedTask = projectTasks.find(
        (task) =>
            String(task.id) === String(selectedTaskId)
    );

    const filteredTasks = projectTasks.filter((task) => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchTerm.trim().toLowerCase());

        const assigneeIds = (
            task.assigneeIds ?? [task.assigneeId]
        ).map(String);

        const matchesAssignee =
            assigneeFilter === 'all' ||
            assigneeIds.includes(assigneeFilter);

        const matchesPriority =
            priorityFilter === 'all' ||
            task.priority === priorityFilter;

        return matchesSearch &&
            matchesAssignee &&
            matchesPriority;
    });

    function clearFilters() {
        setSearchTerm('');
        setAssigneeFilter('all');
        setPriorityFilter('all');
    }

    function handleDragStart(event, taskId) {
        event.dataTransfer.setData(
            'text/plain',
            String(taskId)
        );

        event.dataTransfer.effectAllowed = 'move';

        setDraggedTaskId(taskId);
    }

    function handleDragOver(event, columnId) {
        if (draggedTaskId === null) return;

        event.preventDefault();

        event.dataTransfer.dropEffect = 'move';

        setDragOverColumn(columnId);
    }

    function handleDrop(event, newStatus) {
        event.preventDefault();

        const taskId = event.dataTransfer.getData(
            'text/plain'
        );

        if (
            draggedTaskId === null ||
            String(draggedTaskId) !== taskId
        ) {
            handleDragEnd();
            return;
        }

        dispatch(
            moveTask({
                taskId,
                newStatus,
                userId: currentUser.id,
                userName: currentUser.name,
                timestamp: new Date().toISOString(),
                activityId: crypto.randomUUID(),
            })
        );

        handleDragEnd();
    }

    function handleDragEnd() {
        setDraggedTaskId(null);
        setDragOverColumn(null);
    }

    return (
        <div className="board">
            <div className="board--header">
                <div>
                    <h1 className="board--title">
                        {selectedProject?.name || 'Board'}
                    </h1>

                    <p className="board--subtitle">
                        <span className="board--desktop-help">
                            {viewMode === 'board'
                            ? 'Drag a card to change its status.'
                            : 'Select a task title to change its status.'}
                        </span>
                        <span className="board--mobile-help">
                            Tap a task title to change its status.
                        </span>
                    </p>
                </div>

                <div className="board--actions">
                    <select
                        className="board--project-select"
                        aria-label="Select project"
                        value={selectedProjectId}
                        onChange={(e) =>
                            setSelectedProjectId(e.target.value)
                        }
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

                    <button
                        type="button"
                        className="button button--primary"
                        onClick={() => setShowTaskModal(true)}
                    >
                        + Add task
                    </button>
                </div>
            </div>
            <div className="board--filters">
                <input
                    type="search"
                    className="board--search"
                    placeholder="Search by title"
                    aria-label="Search by title"
                    value={searchTerm}
                    onChange={(event) =>
                        setSearchTerm(event.target.value)
                    }
                />

                <label className="board--filter">
                    Assignee

                    <select
                        value={assigneeFilter}
                        onChange={(event) =>
                            setAssigneeFilter(event.target.value)
                        }
                    >
                        <option value="all">All people</option>

                        {users.map((user) => (
                            <option
                                key={user.id}
                                value={user.id}
                            >
                                {user.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="board--filter">
                    Priority

                    <select
                        value={priorityFilter}
                        onChange={(event) =>
                            setPriorityFilter(event.target.value)
                        }
                    >
                        <option value="all">All</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                </label>

                {(searchTerm ||
                    assigneeFilter !== 'all' ||
                    priorityFilter !== 'all') && (
                        <button
                            type="button"
                            className="board--clear"
                            onClick={clearFilters}
                        >
                            Clear filters
                        </button>
                    )}
                    {viewMode === 'board' &&(
                        <label className="board--filter">
                            Column
                            <select className="board--column-picker" value={mobileColumn} onChange={(event) =>
                                setMobileColumn(event.target.value)
                            }>
                                {columns.map((column) => (
                                    <option key={column.id} value={column.id}>
                                        {column.title} ({filteredTasks.filter(
                                            (task) => task.status === column.id
                                        ).length})
                                    </option>
                                ))}
                            </select>
                        </label>
                    )}
                <div className="board--view-toggle">
                    <button
                        type="button"
                        className={viewMode === 'board' ? 'active' : ''}
                        aria-pressed={viewMode === 'board'}
                        onClick={() => setViewMode('board')}
                    >
                        Board
                    </button>

                    <button
                        type="button"
                        className={viewMode === 'list' ? 'active' : ''}
                        aria-pressed={viewMode === 'list'}
                        onClick={() => setViewMode('list')}
                    >
                        List
                    </button>
                </div>
            </div>
            {viewMode === 'board' ? (
                <div className="board--columns">

                    {columns.map((column) => {
                        const columnTasks = filteredTasks.filter(
                            (task) => task.status === column.id
                        );

                        return (
                            <section
                                key={column.id}
                                data-current={column.id === mobileColumn}
                                className={`board--column ${dragOverColumn === column.id
                                    ? 'board--column-active'
                                    : ''
                                    }`}
                                onDragOver={(event) =>
                                    handleDragOver(event, column.id)
                                }
                                onDragLeave={(event) => {
                                    if (!event.currentTarget.contains(event.relatedTarget)) {
                                        setDragOverColumn(null);
                                    }
                                }}
                                onDrop={(event) =>
                                    handleDrop(event, column.id)
                                }
                            >
                                <div className="board--column-header">
                                    <div className="board--column-title">
                                        <span
                                            className="board--dot"
                                            style={{
                                                backgroundColor: column.color,
                                            }}
                                        />

                                        <h2>{column.title}</h2>
                                    </div>

                                    <span className="board--count">
                                        {columnTasks.length}
                                    </span>
                                </div>

                                <div className="board--tasks">
                                    {columnTasks.map((task) => (
                                        <BoardTaskCard
                                            key={task.id}
                                            task={task}
                                            project={selectedProject}
                                            users={users}
                                            isDragging={draggedTaskId === task.id}
                                            onDragStart={handleDragStart}
                                            onDragEnd={handleDragEnd}
                                            onOpen={() => setSelectedTaskId(task.id)}
                                        />
                                    ))}

                                    {columnTasks.length === 0 && (
                                        <p className="board--empty">
                                            No tasks yet.
                                        </p>
                                    )}
                                </div>
                            </section>
                        );
                    })}
                </div>
            ) : (
                <BoardList
                    tasks={filteredTasks}
                    users={users}
                    columns={columns}
                    onOpenTask={setSelectedTaskId}
                />
            )}

            {showTaskModal && (
                <CreateTaskModal
                    initialProjectId={selectedProjectId}
                    onClose={() => setShowTaskModal(false)}
                />
            )}
            {selectedTask && (
                <TaskDetailsDrawer
                    task={selectedTask}
                    project={selectedProject}
                    users={users}
                    columns={columns}
                    onClose={() => setSelectedTaskId(null)}
                />
            )}
        </div>
    );
}