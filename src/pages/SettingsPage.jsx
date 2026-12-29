import { useEffect, useRef, useState } from 'react';

import ProfileSettings from '../components/ProfileSettings';
import NotificationSettings from '../components/NotificationSettings';
import AppearanceSettings from '../components/AppearanceSettings';
import TeamSettings from '../components/TeamSettings';

const tabs = [
    {
        id: 'profile',
        title: 'Profile',
    },
    {
        id: 'notifications',
        title: 'Notifications',
    },
    {
        id: 'appearance',
        title: 'Appearance',
    },
    {
        id: 'team',
        title: 'Team',
    },
];

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile');

    const [toast, setToast] = useState(null);

    const timerRef = useRef(null);

    function showToast(message, type = 'success') {
        clearTimeout(timerRef.current);

        setToast({
            message,
            type,
        });

        timerRef.current = setTimeout(() => {
            setToast(null);
        }, 3000);
    }

    useEffect(() => {
        function handleStorageError() {
            window.setTimeout(() => {
                showToast(
                    'Changes could not be saved. Check browser storage.',
                    'error'
                );
            }, 0);
        }

        window.addEventListener(
            'flowdesk-storage-error',
            handleStorageError
        );

        return () => {
            clearTimeout(timerRef.current);

            window.removeEventListener(
                'flowdesk-storage-error',
                handleStorageError
            );
        };
    }, []);

    return (
        <div className="settings">
            <h1 className="settings--title">
                Settings
            </h1>

            <div className="settings--layout">
                <nav
                    className="settings--tabs"
                    aria-label="Settings sections"
                >
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            className={
                                activeTab === tab.id
                                    ? 'settings--tab active'
                                    : 'settings--tab'
                            }
                            aria-pressed={activeTab === tab.id}
                            onClick={() =>
                                setActiveTab(tab.id)
                            }
                        >
                            {tab.title}
                        </button>
                    ))}
                </nav>

                <div className="settings--content">
                    {activeTab === 'profile' && (
                        <ProfileSettings
                            showToast={showToast}
                        />
                    )}

                    {activeTab === 'notifications' && (
                        <NotificationSettings
                            showToast={showToast}
                        />
                    )}

                    {activeTab === 'appearance' && (
                        <AppearanceSettings
                            showToast={showToast}
                        />
                    )}

                    {activeTab === 'team' && (
                        <TeamSettings
                            showToast={showToast}
                        />
                    )}
                </div>
            </div>

            {toast && (
                <div
                    className={`settings--toast settings--toast-${toast.type}`}
                    role={
                        toast.type === 'error'
                            ? 'alert'
                            : 'status'
                    }
                >
                    {toast.message}

                    <button
                        type="button"
                        aria-label="Close notification"
                        onClick={() => setToast(null)}
                    >
                        ×
                    </button>
                </div>
            )}
        </div>
    );
}