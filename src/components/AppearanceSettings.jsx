import { useDispatch, useSelector } from 'react-redux';

import { setTheme } from '../features/ui/uiSlice';

const themes = [
    {
        id: 'light',
        title: 'Light',
        description: 'Use a light background.',
    },
    {
        id: 'dark',
        title: 'Dark',
        description: 'Use a dark background.',
    },
    {
        id: 'system',
        title: 'System',
        description: 'Follow your device settings.',
    },
];

export default function AppearanceSettings({
    showToast,
}) {
    const dispatch = useDispatch();

    const themePreference = useSelector(
        (state) => state.ui.themePreference
    );

    function handleThemeChange(preference) {
        const systemDark = window.matchMedia(
            '(prefers-color-scheme: dark)'
        ).matches;

        const resolvedTheme =
            preference === 'system'
                ? systemDark
                    ? 'dark'
                    : 'light'
                : preference;

        dispatch(
            setTheme({
                preference,
                resolvedTheme,
            })
        );

        showToast('Appearance updated successfully.');
    }

    return (
        <section className="settings-card">
            <div className="settings-card--header">
                <h2>Appearance</h2>

                <p>
                    Choose how FlowDesk looks on your device.
                </p>
            </div>

            <div className="settings-card--body">
                <div className="settings-appearance">
                    {themes.map((theme) => (
                        <button
                            type="button"
                            key={theme.id}
                            aria-pressed={
                                themePreference === theme.id
                            }
                            className={`settings-theme ${
                                themePreference === theme.id
                                    ? 'active'
                                    : ''
                            }`}
                            onClick={() =>
                                handleThemeChange(theme.id)
                            }
                        >
                            <div
                                className={`settings-theme--preview settings-theme--${theme.id}`}
                                aria-hidden="true"
                            >
                                <div className="settings-theme--sidebar" />

                                <div className="settings-theme--content">
                                    <span />
                                    <span />
                                    <span />
                                </div>
                            </div>

                            <div className="settings-theme--info">
                                <div>
                                    <h3>{theme.title}</h3>

                                    <p>{theme.description}</p>
                                </div>

                                <span className="settings-theme--radio">
                                    {themePreference === theme.id && (
                                        <span />
                                    )}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}