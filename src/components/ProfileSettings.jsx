import { useRef, useState } from 'react';

import {
    useDispatch,
    useSelector,
} from 'react-redux';

import {
    updateProfile,
} from '../features/workspace/workspaceSlice';

const timeZones = [
    'Asia/Karachi',
    'Asia/Dubai',
    'Asia/Kolkata',
    'Asia/Dhaka',
    'Asia/Tokyo',
    'Europe/London',
    'Europe/Paris',
    'America/New_York',
    'America/Los_Angeles',
    'Australia/Sydney',
    'UTC',
];

function getProfile(user) {
    return {
        name: user.name || '',
        email: user.email || '',
        jobTitle: user.jobTitle || '',
        timeZone: user.timeZone || 'Asia/Karachi',
        avatar: user.avatar || '',
    };
}

export default function ProfileSettings({ showToast }) {
    const dispatch = useDispatch();

    const fileInputRef = useRef(null);

    const currentUser = useSelector(
        (state) => state.auth.user
    );

    const users = useSelector(
        (state) => state.workspace.users
    );

    const savedUser = users.find(
        (user) =>
            String(user.id) === String(currentUser.id)
    ) || currentUser;

    const [profile, setProfile] = useState(
        () => getProfile(savedUser)
    );

    const [error, setError] = useState('');

    const [uploading, setUploading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setProfile((previous) => ({
            ...previous,
            [name]: value,
        }));

        setError('');
    }

    function getInitials(name) {
        return name
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((word) => word[0])
            .join('')
            .toUpperCase();
    }

    function handleUpload(event) {
        const file = event.target.files?.[0];

        event.target.value = '';

        if (!file) return;

        if (!['image/jpeg', 'image/png'].includes(file.type)) {
            setError('Please select a JPG or PNG image.');
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError('Image size must be less than 2 MB.');
            return;
        }

        setUploading(true);
        setError('');

        const reader = new FileReader();

        reader.onload = () => {
            const image = new Image();

            image.onload = () => {
                const canvas = document.createElement('canvas');

                const size = 256;

                canvas.width = size;
                canvas.height = size;

                const context = canvas.getContext('2d');

                if (!context) {
                    setError('Unable to process this image.');
                    setUploading(false);
                    return;
                }

                const cropSize = Math.min(
                    image.width,
                    image.height
                );

                const x = (image.width - cropSize) / 2;
                const y = (image.height - cropSize) / 2;

                context.drawImage(
                    image,
                    x,
                    y,
                    cropSize,
                    cropSize,
                    0,
                    0,
                    size,
                    size
                );

                const avatar = canvas.toDataURL(
                    'image/webp',
                    0.85
                );

                setProfile((previous) => ({
                    ...previous,
                    avatar,
                }));

                setUploading(false);
            };

            image.onerror = () => {
                setError('Invalid image file.');
                setUploading(false);
            };

            image.src = reader.result;
        };

        reader.onerror = () => {
            setError('Unable to read image.');
            setUploading(false);
        };

        reader.readAsDataURL(file);
    }

    function handleCancel() {
        setProfile(getProfile(savedUser));
        setError('');
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (!profile.name.trim()) {
            setError('Full name is required.');
            return;
        }

        if (!profile.email.trim()) {
            setError('Email is required.');
            return;
        }

        const emailExists = users.some(
            (user) =>
                String(user.id) !== String(currentUser.id) &&
                user.email?.toLowerCase() ===
                    profile.email.trim().toLowerCase()
        );

        if (emailExists) {
            setError('This email is already in use.');
            return;
        }

        const updatedProfile = {
            ...profile,
            name: profile.name.trim(),
            email: profile.email.trim(),
            jobTitle: profile.jobTitle.trim(),
        };

        dispatch(
            updateProfile({
                userId: currentUser.id,
                profile: updatedProfile,
            })
        );

        setProfile(updatedProfile);
        setError('');

        showToast('Profile updated successfully.');
    }

    return (
        <section className="settings-card">
            <div className="settings-card--header">
                <h2>Profile</h2>
                <p>This is how your team sees you.</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="settings-profile--photo">
                    <div className="settings-profile--avatar">
                        {profile.avatar ? (
                            <img
                                src={profile.avatar}
                                alt="Profile preview"
                            />
                        ) : (
                            getInitials(profile.name) || '?'
                        )}
                    </div>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg"
                        onChange={handleUpload}
                        hidden
                    />

                    <button
                        type="button"
                        className="button button--secondary"
                        disabled={uploading}
                        onClick={() =>
                            fileInputRef.current?.click()
                        }
                    >
                        {uploading
                            ? 'Uploading...'
                            : 'Upload photo'}
                    </button>

                    {profile.avatar && (
                        <button
                            type="button"
                            className="settings--remove"
                            disabled={uploading}
                            onClick={() =>
                                setProfile((previous) => ({
                                    ...previous,
                                    avatar: '',
                                }))
                            }
                        >
                            Remove
                        </button>
                    )}

                    <span>PNG or JPG, max 2 MB</span>
                </div>

                <div className="settings-card--body">
                    <div className="settings-profile--grid">
                        <label className="settings--field">
                            Full name

                            <input
                                type="text"
                                name="name"
                                value={profile.name}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label className="settings--field">
                            Email

                            <input
                                type="email"
                                name="email"
                                value={profile.email}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label className="settings--field">
                            Job title

                            <input
                                type="text"
                                name="jobTitle"
                                placeholder="Frontend developer"
                                value={profile.jobTitle}
                                onChange={handleChange}
                            />
                        </label>

                        <label className="settings--field">
                            Time zone

                            <select
                                name="timeZone"
                                value={profile.timeZone}
                                onChange={handleChange}
                            >
                                {timeZones.map((zone) => (
                                    <option
                                        key={zone}
                                        value={zone}
                                    >
                                        {zone === 'Asia/Karachi'
                                            ? 'Asia/Karachi (UTC+05:00)'
                                            : zone}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    {error && (
                        <p
                            className="settings--error"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}
                </div>

                <div className="settings-card--footer">
                    <button
                        type="button"
                        className="button button--secondary"
                        onClick={handleCancel}
                        disabled={uploading}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="button button--primary"
                        disabled={uploading}
                    >
                        Save changes
                    </button>
                </div>
            </form>
        </section>
    );
}