import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';

export default function ProjectMenu({
    project,
    onAddTask,
}) {
    const [isOpen, setIsOpen] = useState(false);

    const menuRef = useRef(null);
    const buttonRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        function handleOutsideClick(event) {
            if (!menuRef.current?.contains(event.target)) {
                setIsOpen(false);
            }
        }

        function handleEscape(event) {
            if (event.key === 'Escape') {
                setIsOpen(false);
                buttonRef.current?.focus();
            }
        }

        document.addEventListener(
            'pointerdown',
            handleOutsideClick
        );

        document.addEventListener(
            'keydown',
            handleEscape
        );

        return () => {
            document.removeEventListener(
                'pointerdown',
                handleOutsideClick
            );

            document.removeEventListener(
                'keydown',
                handleEscape
            );
        };
    }, [isOpen]);

    return (
        <div className="project-menu" ref={menuRef}>
            <button
                ref={buttonRef}
                type="button"
                className="project-menu--trigger"
                aria-label={`Actions for ${project.name}`}
                aria-expanded={isOpen}
                onClick={() => setIsOpen(!isOpen)}
            >
                ⋯
            </button>

            {isOpen && (
                <div className="project-menu--dropdown">
                    <Link
                        to={`/app/board?project=${encodeURIComponent(project.id)}`}
                        onClick={() => setIsOpen(false)}
                    >
                        Open board
                    </Link>

                    <button
                        type="button"
                        onClick={() => {
                            setIsOpen(false);
                            onAddTask(project.id);
                        }}
                    >
                        Add task
                    </button>
                </div>
            )}
        </div>
    );
}