import { useSelector } from "react-redux";

export default function ProjectProgress() {
    const projects = useSelector(
        (state) => state.workspace.projects
    );
    const tasks = useSelector(
        (state) => state.workspace.tasks
    );

    return (
        <section className="project-progress">
            <h2 className="project-progress--title">
                Project progress
            </h2>
            <div className="project-progress--list">
                {projects.length === 0 && (
                    <p>No projects available.</p>
                )}
                {projects.map((project) => {
                    const projectTasks = tasks.filter(
                        (task) =>
                            String(task.projectId) === String(project.id)
                    );
                    const completedTasks = projectTasks.filter(
                        (task) => task.status === 'done'
                    );
                    const progress = projectTasks.length
                    ? Math.round(
                        (completedTasks.length / projectTasks.length) * 100
                    )
                    : 0;
                    return (
                        <div className="project-progress--item" key={project.id}>
                            <div className="project-progress--header">
                                <span>{project.name}</span>
                                <span className="project-progress--percentage">
                                    {progress}%
                                </span>
                            </div>
                            <div 
                            className="project-progress--track"
                            role="progressbar"
                            aria-label={project.name}
                            aria-valuenow={progress}
                            aria-valuemin={0}
                            aria-valuemax={100}>
                                <div className="project-progress--fill"
                                style={{
                                    width: `${progress}%`,
                                    background: project.color,
                                }}
                                />
                            </div>
                        </div>
                    ) ;
                })}
            </div>
        </section>
    );
}