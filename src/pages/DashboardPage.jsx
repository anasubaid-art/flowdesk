import { useSelector } from "react-redux";
import MyTasks from "../components/MyTasks";
import ActivityFeed from "../components/ActivityFeed";
import ProjectProgress from "../components/ProjectProgress";
import WeeklyChart from "../components/WeeklyChart";
import { useState } from "react";
import CreateProjectModal from "../components/CreateProjectModal";
import CreateTaskModal from "../components/CreateTaskModal";

export default function DashboardPage() {
    const [showProjectModal, setShowProjectModal] = useState(false);
    const [showTaskModal, setShowTaskModal] = useState(false);
    const user = useSelector((state) => state.auth.user);
    const tasks = useSelector((state) => state.workspace.tasks);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const startOfWeek = new Date(today);

    startOfWeek.setDate(
        today.getDate() - ((today.getDay() + 6) % 7)
    );

    const endOfWeek = new Date(startOfWeek);

    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.status === 'done'
    );

    const openTasks = tasks.filter(
        (task) => task.status !== 'done'
    );

    const dueThisWeek = openTasks.filter((task) => {
        if (!task.dueDate) return false;

        const dueDate = new Date(task.dueDate + 'T00:00:00');

        return dueDate >= startOfWeek && dueDate <= endOfWeek;
    });

    const overdueTasks = openTasks.filter((task) => {
        if (!task.dueDate) return false;

        const dueDate = new Date(task.dueDate + 'T00:00:00');

        return dueDate < today;
    });

    const dueToday = openTasks.filter((task) => {
        if (!task.dueDate) return false;

        const dueDate = new Date(task.dueDate + 'T00:00:00');

        return dueDate.getTime() === today.getTime();
    });

    const completedThisWeek = completedTasks.filter((task) => {
        if (!task.completedAt) return false;

        const completedDate = new Date(task.completedAt);

        return completedDate >= startOfWeek &&
            completedDate <= endOfWeek;
    });

    const myDueTasks = dueThisWeek.filter((task) => {
        const assignees = task.assigneeIds ?? [task.assigneeId];
        return assignees.some(
            (id) => String(id) === String(user.id)
        );
    });
    const stats = [
        {
            title: 'Total tasks',
            value: totalTasks,
            description: `${openTasks.length} open tasks`,
            color: 'var(--color-primary-500)',
        },
        {
            title: 'Due this week',
            value: dueThisWeek.length,
            description: `${dueToday.length} due today`,
            color: 'var(--color-warning-500)',
        },
        {
            title: 'Completed',
            value: completedTasks.length,
            description: `${completedThisWeek.length} this week`,
            color: 'var(--color-success-500)',
        },
        {
            title: 'Overdue',
            value: overdueTasks.length,
            description: overdueTasks.length
                ? 'Needs attention'
                : 'All caught up',
            color: 'var(--color-danger-500)',
        },
    ];
    const firstName = user?.name?.trim().split(' ')[0] || 'User';
    const hour = new Date().getHours();
    const greeting =
        hour < 12
            ? 'Good morning'
            : hour < 18
                ? 'Good afternoon'
                : 'Good evening';

    return (
        <div className="dashboard">
            <div className="dashboard--header">
                <div>
                    <h1 className="dashboard--title">
                        {greeting}, {firstName}
                    </h1>
                    <p className="dashboard--subtitle">
                        You have {myDueTasks.length} tasks due this week
                    </p>
                </div>
                <div className="dashboard--actions">
                    <button type="button" className="button button--secondary" onClick={() => setShowProjectModal(true)}>
                        New project
                    </button>
                    <button type="button" className="button button--primary" onClick={() => setShowTaskModal(true)}>
                        + Add task
                    </button>
                </div>
            </div>
            <div className="dashboard--stats">
                {stats.map((stat) => (
                    <div className="dashboard--card" key={stat.title}>
                        <div className="dashboard--card-header">
                            <span className="dashboard--card-title">
                                {stat.title}
                            </span>
                            <span className="dashboard--dot" style={{
                                backgroundColor: stat.color,
                            }} />
                        </div>
                        <h2 className="dashboard--value">
                            {stat.value}
                        </h2>
                        <p className="dashboard--description">
                            {stat.description}
                        </p>
                    </div>
                ))}
            </div>
            <div className="dashboard--middle">
                <MyTasks/>
                <ActivityFeed/>
            </div>
            <div className="dashboard--bottom">
                <ProjectProgress/>
                <WeeklyChart/>
            </div>
            {showProjectModal && (
                <CreateProjectModal
                onClose={() => setShowProjectModal(false)} />
            )}
            {showTaskModal && (
                <CreateTaskModal
                onClose={() => setShowTaskModal(false)} />
            )}
        </div>
    );
}