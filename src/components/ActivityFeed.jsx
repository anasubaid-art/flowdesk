import { useSelector } from 'react-redux';

export default function ActivityFeed() {
    const activities = useSelector(
        (state) => state.workspace.activities
    );

    const user = useSelector((state) => state.auth.user);

    return (
        <section className="activity-feed">
            <div className="activity-feed--header">
                <h2>Activity</h2>
            </div>

            <div className="activity-feed--list">
                {activities.length === 0 && (
                    <p>No activity yet.</p>
                )}

                {activities.map((activity) => (
                    <div
                        className="activity-feed--item"
                        key={activity.id}
                    >
                        <div className="activity-feed--avatar">
                            {activity.userName
                                ?.split(' ')
                                .map((name) => name[0])
                                .join('')
                                .toUpperCase()}
                        </div>

                        <div className="activity-feed--content">
                            <p>
                                <strong>
                                    {String(activity.userId) ===
                                    String(user.id)
                                        ? 'You'
                                        : activity.userName}
                                </strong>

                                {' '}
                                {activity.description}
                            </p>

                            <span>
                                {new Date(
                                    activity.createdAt
                                ).toLocaleString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    hour: 'numeric',
                                    minute: '2-digit',
                                })}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}