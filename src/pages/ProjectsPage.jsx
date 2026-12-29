import { useState } from 'react';
import { useSelector } from 'react-redux';

import ProjectCard from '../components/ProjectCard';
import ProjectList from '../components/ProjectList';
import CreateProjectModal from '../components/CreateProjectModal';
import CreateTaskModal from '../components/CreateTaskModal';

const PROJECTS_PER_PAGE = 9;

function getProjectDetails(project, tasks) {
    const projectTasks = tasks.filter(
        (task) =>
            String(task.projectId) === String(project.id)
    );

    const completedTasks = projectTasks.filter(
        (task) => task.status === 'done'
    );

    const totalTasks = projectTasks.length;

    const progress = totalTasks
        ? Math.round(
            (completedTasks.length / totalTasks) * 100
        )
        : 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const hasOverdueTasks = projectTasks.some(
        (task) =>
            task.status !== 'done' &&
            task.dueDate &&
            new Date(`${task.dueDate}T00:00:00`) < today
    );

    const taskDates = projectTasks
        .map((task) => task.dueDate)
        .filter(Boolean)
        .sort();

    const dueDate =
        project.dueDate ||
        taskDates[taskDates.length - 1] ||
        '';

    const projectOverdue =
        dueDate &&
        new Date(`${dueDate}T00:00:00`) < today;

    let status = 'on-track';

    if (
        totalTasks > 0 &&
        completedTasks.length === totalTasks
    ) {
        status = 'done';
    } else if (hasOverdueTasks || projectOverdue) {
        status = 'at-risk';
    }

    const memberCount = (
        project.members ??
        project.memberIds ??
        []
    ).length;

    const formattedDate = dueDate
        ? new Date(`${dueDate}T00:00:00`)
            .toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
            })
        : 'No due date';

    return {
        ...project,
        totalTasks,
        completedTasks: completedTasks.length,
        progress,
        status,
        dueDate,
        formattedDate,
        memberCount,
    };
}

export default function ProjectsPage() {
    const { projects, tasks } = useSelector(
        (state) => state.workspace
    );

    const [searchTerm, setSearchTerm] = useState('');

    const [sortBy, setSortBy] = useState('name');

    const [statusFilter, setStatusFilter] =
        useState('all');

    const [viewMode, setViewMode] = useState('grid');

    const [currentPage, setCurrentPage] = useState(1);

    const [showProjectModal, setShowProjectModal] =
        useState(false);

    const [taskProjectId, setTaskProjectId] =
        useState(null);

    const projectDetails = projects.map((project) =>
        getProjectDetails(project, tasks)
    );

    const filteredProjects = projectDetails.filter(
        (project) => {
            const matchesSearch = project.name
                .toLowerCase()
                .includes(
                    searchTerm.trim().toLowerCase()
                );

            const matchesStatus =
                statusFilter === 'all' ||
                project.status === statusFilter;

            return matchesSearch && matchesStatus;
        }
    );

    const sortedProjects = [...filteredProjects].sort(
        (a, b) => {
            if (sortBy === 'progress') {
                return b.progress - a.progress;
            }

            if (sortBy === 'dueDate') {
                if (!a.dueDate && !b.dueDate) return 0;
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;

                return a.dueDate.localeCompare(b.dueDate);
            }

            return a.name.localeCompare(b.name);
        }
    );

    const totalPages = Math.ceil(
        sortedProjects.length / PROJECTS_PER_PAGE
    );

    const activePage = Math.min(
        currentPage,
        Math.max(totalPages, 1)
    );

    const startIndex =
        (activePage - 1) * PROJECTS_PER_PAGE;

    const endIndex = startIndex + PROJECTS_PER_PAGE;

    const visibleProjects = sortedProjects.slice(
        startIndex,
        endIndex
    );

    const activeProjects = projectDetails.filter(
        (project) => project.status !== 'done'
    );

    function clearFilters() {
        setSearchTerm('');
        setStatusFilter('all');
        setSortBy('name');
        setCurrentPage(1);
    }

    return (
        <div className="projects">
            <div className="projects--header">
                <div>
                    <h1 className="projects--title">
                        Projects
                    </h1>

                    <p className="projects--subtitle">
                        {activeProjects.length} active
                        {' '}
                        {activeProjects.length === 1
                            ? 'project'
                            : 'projects'}
                        {' '}in Ocyber Team.
                    </p>
                </div>

                <button
                    type="button"
                    className="button button--primary"
                    onClick={() => setShowProjectModal(true)}
                >
                    + New project
                </button>
            </div>

            <div className="projects--filters">
                <input
                    type="search"
                    className="projects--search"
                    placeholder="Search projects"
                    aria-label="Search projects"
                    value={searchTerm}
                    onChange={(event) => {
                        setSearchTerm(event.target.value);
                        setCurrentPage(1);
                    }}
                />

                <label className="projects--filter">
                    Sort by

                    <select
                        value={sortBy}
                        onChange={(event) => {
                            setSortBy(event.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="name">
                            Name
                        </option>

                        <option value="dueDate">
                            Due date
                        </option>

                        <option value="progress">
                            Progress
                        </option>
                    </select>
                </label>

                <label className="projects--filter">
                    Status

                    <select
                        value={statusFilter}
                        onChange={(event) => {
                            setStatusFilter(event.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="all">
                            All
                        </option>

                        <option value="on-track">
                            On track
                        </option>

                        <option value="at-risk">
                            At risk
                        </option>

                        <option value="done">
                            Done
                        </option>
                    </select>
                </label>

                {(searchTerm ||
                    statusFilter !== 'all' ||
                    sortBy !== 'name') && (
                    <button
                        type="button"
                        className="projects--clear"
                        onClick={clearFilters}
                    >
                        Clear filters
                    </button>
                )}

                <div className="projects--view-toggle">
                    <button
                        type="button"
                        className={
                            viewMode === 'grid'
                                ? 'active'
                                : ''
                        }
                        aria-pressed={viewMode === 'grid'}
                        onClick={() => setViewMode('grid')}
                    >
                        Grid
                    </button>

                    <button
                        type="button"
                        className={
                            viewMode === 'list'
                                ? 'active'
                                : ''
                        }
                        aria-pressed={viewMode === 'list'}
                        onClick={() => setViewMode('list')}
                    >
                        List
                    </button>
                </div>
            </div>

            {visibleProjects.length === 0 ? (
                <div className="projects--empty">
                    <h2>
                        {projects.length === 0
                            ? 'No projects yet'
                            : 'No projects found'}
                    </h2>

                    <p>
                        {projects.length === 0
                            ? 'Create your first project to get started.'
                            : 'Try another search or clear your filters.'}
                    </p>

                    {projects.length === 0 ? (
                        <button
                            type="button"
                            className="button button--primary"
                            onClick={() =>
                                setShowProjectModal(true)
                            }
                        >
                            + New project
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="button button--secondary"
                            onClick={clearFilters}
                        >
                            Clear filters
                        </button>
                    )}
                </div>
            ) : viewMode === 'grid' ? (
                <div className="projects--grid">
                    {visibleProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onAddTask={setTaskProjectId}
                        />
                    ))}
                </div>
            ) : (
                <ProjectList
                    projects={visibleProjects}
                    onAddTask={setTaskProjectId}
                />
            )}

            {sortedProjects.length > 0 && (
                <div className="projects--pagination">
                    <span>
                        Showing {startIndex + 1}–
                        {Math.min(
                            endIndex,
                            sortedProjects.length
                        )}
                        {' '}of {sortedProjects.length}
                    </span>

                    <nav
                        className="projects--pages"
                        aria-label="Project pagination"
                    >
                        <button
                            type="button"
                            aria-label="Previous page"
                            disabled={activePage === 1}
                            onClick={() =>
                                setCurrentPage(activePage - 1)
                            }
                        >
                            ‹
                        </button>

                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map((page) => (
                            <button
                                type="button"
                                key={page}
                                className={
                                    activePage === page
                                        ? 'active'
                                        : ''
                                }
                                aria-current={
                                    activePage === page
                                        ? 'page'
                                        : undefined
                                }
                                onClick={() =>
                                    setCurrentPage(page)
                                }
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            type="button"
                            aria-label="Next page"
                            disabled={activePage === totalPages}
                            onClick={() =>
                                setCurrentPage(activePage + 1)
                            }
                        >
                            ›
                        </button>
                    </nav>
                </div>
            )}

            {showProjectModal && (
                <CreateProjectModal
                    onClose={() => setShowProjectModal(false)}
                />
            )}

            {taskProjectId !== null && (
                <CreateTaskModal
                    initialProjectId={String(taskProjectId)}
                    onClose={() => setTaskProjectId(null)}
                />
            )}
        </div>
    );
}