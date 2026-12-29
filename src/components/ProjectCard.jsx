import { Link } from 'react-router';
import ProjectMenu from './ProjectMenu';

const statusLabels = {
    'on-track': 'On track',
    'at-risk': 'At risk',
    done: 'Done',
};

export default function ProjectCard({
    project,
    onAddTask,
}) {
    const projectColor =
        project.color || 'var(--color-primary-500)';

    return (
        <article className="project-card">
            <div className="project-card--header">
                <div className="project-card--identity">
                    <div
                        className="project-card--icon"
                        style={{
                            backgroundColor: projectColor,
                        }}
                    >
                        {project.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="project-card--info">
                        <h2>
                            <Link
                                to={`/app/board?project=${encodeURIComponent(project.id)}`}
                            >
                                {project.name}
                            </Link>
                        </h2>

                        <p>
                            {project.totalTasks}
                            {' '}
                            {project.totalTasks === 1
                                ? 'task'
                                : 'tasks'}
                            {' · '}
                            {project.dueDate
                                ? `Due ${project.formattedDate}`
                                : 'No due date'}
                        </p>
                    </div>
                </div>

                <ProjectMenu
                    project={project}
                    onAddTask={onAddTask}
                />
            </div>

            <div className="project-card--progress">
                <div className="project-card--progress-header">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                </div>

                <div
                    className="project-card--track"
                    role="progressbar"
                    aria-label={`${project.name} progress`}
                    aria-valuenow={project.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                >
                    <div
                        className="project-card--fill"
                        style={{
                            width: `${project.progress}%`,
                            backgroundColor: projectColor,
                        }}
                    />
                </div>
            </div>

            <div className="project-card--footer">
                <span
                    className={`project-status project-status--${project.status}`}
                >
                    <span className="project-status--dot" />

                    {statusLabels[project.status]}
                </span>

                <span className="project-card--members">
                    {project.memberCount}
                    {' '}
                    {project.memberCount === 1
                        ? 'member'
                        : 'members'}
                </span>
            </div>
        </article>
    );
}