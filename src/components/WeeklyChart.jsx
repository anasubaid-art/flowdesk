import { useSelector } from "react-redux";

export default function WeeklyChart() {
    const tasks = useSelector(
        (state) => state.workspace.tasks
    );
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(
        today.getDate() - ((today.getDay() + 6) % 7)
    );
    startOfWeek.setHours(0, 0, 0, 0);

    const days = [
        'Mon',
        'Tue',
        'Wed',
        'Thu',
        'Fri',
        'Sat',
        'Sun',
    ];

    const WeeklyData = days.map((day, index) => {
        const currentDate = new Date(startOfWeek);

        currentDate.setDate(
            startOfWeek.getDate() + index
        );
        const completedTasks = tasks.filter((task) => {
            if (task.status !== 'done' || !task.completedAt) {
                return false;
            }
            const completedDate = new Date(task.completedAt);
        return (
            completedDate.toDateString() ===
            currentDate.toDateString()
        );
    });

    return {
        day,
        count: completedTasks.length,
    };
});

const totalCompleted = WeeklyData.reduce(
    (total, item) => total + item.count,
    0
);
const maxCount = Math.max(
    1,
    ...WeeklyData.map((item) => item.count)
);

return (
    <section className="weekly-chart">
        <div className="weekly-chart--header">
            <h2>Tasks done this week</h2>
            <span>{totalCompleted} total</span>
        </div>
        <div className="weekly-chart--graph">
            {WeeklyData.map((item) => (
                <div className="weekly-chart--column" key={item.day}>
                    <div className="weekly-chart--bar-area">
                        <span className="weekly-chart--count">
                            {item.count}
                        </span>
                        <div className="weekly-chart--bar" style={{
                            height: `${
                                (item.count / maxCount) * 85
                            }%`,
                        }}
                        title={`${item.day}: ${item.count} tasks completed`}
                        />
                    </div>
                    <span className="weekly-chart--day">
                        {item.day}
                    </span>
                </div>
            ))}
        </div>
    </section>
);
}