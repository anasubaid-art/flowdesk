import { useState } from 'react';
import { useSelector } from 'react-redux';

const defaultPreferences = {
    assignedTasks: true,
    taskCompleted: true,
    comments: true,
    dueDates: true,
    projectUpdates: true,
    weeklySummary: false,
};

const notificationOptions = [
    {
        id: 'assignedTasks',
        title: 'Task assignments',
        description: 'Notify me when a task is assigned to me.',
    },
    {
        id: 'taskCompleted',
        title: 'Task completed',
        description: 'Notify me when a task is completed.',
    },
    {
        id: 'comments',
        title: 'Comments',
        description: 'Notify me when someone comments on a task.',
    },
    {
        id: 'dueDates',
        title: 'Due date reminders',
        description: 'Remind me about upcoming deadlines.',
    },
    {
        id: 'projectUpdates',
        title: 'Project updates',
        description: 'Keep me informed about project changes.',
    },
    {
        id: 'weeklySummary',
        title: 'Weekly summary',
        description: 'Include a weekly overview of my workspace.',
    },
];

function loadPreferences(key) {
    try {
        const saved = JSON.parse(
            localStorage.getItem(key) || 'null'
        );

        return {
            ...defaultPreferences,
            ...saved,
        };
    } catch {
        return { ...defaultPreferences };
    }
}

export default function NotificationSettings({
    showToast,
}) {
    const user = useSelector(
        (state) => state.auth.user
    );

    const storageKey = `flowdesk-notifications-${user.id}`;

    const [preferences, setPreferences] = useState(
        () => loadPreferences(storageKey)
    );

    function handleToggle(id) {
        setPreferences((previous) => ({
            ...previous,
            [id]: !previous[id],
        }));
    }

    function handleSave(event) {
        event.preventDefault();

        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(preferences)
            );

            showToast('Notification preferences saved.');
        } catch {
            showToast(
                'Unable to save notification preferences.',
                'error'
            );
        }
    }

    function handleCancel() {
        setPreferences(loadPreferences(storageKey));
    }

    return (
        <section className="settings-card">
            <div className="settings-card--header">
                <h2>Notifications</h2>

                <p>
                    Choose which updates you want to receive.
                </p>
            </div>

            <form onSubmit={handleSave}>
                <div className="settings-card--body">
                    {notificationOptions.map((option) => (
                        <div
                            className="settings-notification"
                            key={option.id}
                        >
                            <div>
                                <h3>{option.title}</h3>

                                <p>{option.description}</p>
                            </div>

                            <button
                                type="button"
                                role="switch"
                                aria-label={option.title}
                                aria-checked={
                                    preferences[option.id]
                                }
                                className={`settings-switch ${
                                    preferences[option.id]
                                        ? 'active'
                                        : ''
                                }`}
                                onClick={() =>
                                    handleToggle(option.id)
                                }
                            >
                                <span />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="settings-card--footer">
                    <button
                        type="button"
                        className="button button--secondary"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="button button--primary"
                    >
                        Save changes
                    </button>
                </div>
            </form>
        </section>
    );
}