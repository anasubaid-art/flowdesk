import { Link } from 'react-router';
import ProjectMenu from './ProjectMenu';

const statusLabels = {
    'on-track': 'On track',
    'at-risk': 'At risk',
    done: 'Done',
};

export default function ProjectList({
    projects,
    onAddTask,
}) {
    return (
        <div className="project-list">
            <table>
                <thead>
                    <tr>
                        <th>Project</th>
                        <th>Tasks</th>
                        <th>Progress</th>
                        <th>Status</th>
                        <th>Due date</th>
                        <th>Members</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {projects.map((project) => (
                        <tr key={project.id}>
                            <td data-label="Project">
                                <div className="project-list--name">
                                    <span
                                        className="project-card--icon"
                                        style={{
                                            backgroundColor:
                                                project.color ||
                                                'var(--color-primary-500)',
                                        }}
                                    >
                                        {project.name
                                            .charAt(0)
                                            .toUpperCase()}
                                    </span>

                                    <Link
                                        to={`/app/board?project=${encodeURIComponent(project.id)}`}
                                    >
                                        {project.name}
                                    </Link>
                                </div>
                            </td>

                            <td data-label="Tasks">
                                {project.totalTasks}
                            </td>

                            <td data-label="Progress">
                                <div className="project-list--progress">
                                    <span>
                                        {project.progress}%
                                    </span>

                                    <div className="project-card--track">
                                        <div
                                            className="project-card--fill"
                                            style={{
                                                width: `${project.progress}%`,
                                                backgroundColor:
                                                    project.color ||
                                                    'var(--color-primary-500)',
                                            }}
                                        />
                                    </div>
                                </div>
                            </td>

                            <td data-label="Status">
                                <span
                                    className={`project-status project-status--${project.status}`}
                                >
                                    <span className="project-status--dot" />

                                    {statusLabels[project.status]}
                                </span>
                            </td>

                            <td data-label="Due date">
                                {project.formattedDate}
                            </td>

                            <td data-label="Members">
                                {project.memberCount}
                            </td>

                            <td data-label="Actions">
                                <ProjectMenu
                                    project={project}
                                    onAddTask={onAddTask}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}