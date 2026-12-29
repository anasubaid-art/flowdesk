import { useState } from 'react';
import { useDispatch } from 'react-redux';

import {
    addChecklistItem,
    toggleChecklistItem,
    deleteChecklistItem,
} from '../features/workspace/workspaceSlice';

export default function TaskChecklist({ task }) {
    const dispatch = useDispatch();

    const [title, setTitle] = useState('');

    const checklist = task.checklist || [];

    const completedItems = checklist.filter(
        (item) => item.completed
    ).length;

    const progress = checklist.length
        ? Math.round(
            (completedItems / checklist.length) * 100
        )
        : 0;

    function handleAddItem(event) {
        event.preventDefault();

        if (!title.trim()) return;

        dispatch(
            addChecklistItem({
                taskId: task.id,
                item: {
                    id: crypto.randomUUID(),
                    title: title.trim(),
                    completed: false,
                },
            })
        );

        setTitle('');
    }

    return (
        <section className="task-checklist">
            <div className="task-checklist--header">
                <h3>Checklist</h3>

                <span>
                    {completedItems}/{checklist.length}
                </span>
            </div>

            <progress
                className="task-checklist--progress"
                value={progress}
                max="100"
                aria-label="Checklist progress"
            />

            <div className="task-checklist--items">
                {checklist.map((item) => (
                    <div
                        className="task-checklist--item"
                        key={item.id}
                    >
                        <label>
                            <input
                                type="checkbox"
                                checked={item.completed}
                                onChange={() =>
                                    dispatch(
                                        toggleChecklistItem({
                                            taskId: task.id,
                                            itemId: item.id,
                                        })
                                    )
                                }
                            />

                            <span
                                className={
                                    item.completed
                                        ? 'completed'
                                        : ''
                                }
                            >
                                {item.title}
                            </span>
                        </label>

                        <button
                            type="button"
                            className="task-checklist--delete"
                            aria-label={`Delete ${item.title}`}
                            onClick={() =>
                                dispatch(
                                    deleteChecklistItem({
                                        taskId: task.id,
                                        itemId: item.id,
                                    })
                                )
                            }
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>

            <form
                className="task-checklist--form"
                onSubmit={handleAddItem}
            >
                <input
                    type="text"
                    placeholder="Add checklist item"
                    aria-label="New checklist item"
                    value={title}
                    onChange={(event) =>
                        setTitle(event.target.value)
                    }
                />

                <button
                    type="submit"
                    className="button button--primary"
                    disabled={!title.trim()}
                >
                    Add
                </button>
            </form>
        </section>
    );
}