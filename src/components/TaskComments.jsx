import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
    addComment,
    editComment,
    deleteComment,
} from '../features/workspace/workspaceSlice';

export default function TaskComments({ task }) {
    const dispatch = useDispatch();

    const currentUser = useSelector(
        (state) => state.auth.user
    );

    const [text, setText] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');

    const comments = task.comments || [];

    function getInitials(name) {
        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((word) => word[0])
            .join('')
            .toUpperCase();
    }

    function handleAddComment(event) {
        event.preventDefault();

        if (!text.trim()) return;

        dispatch(
            addComment({
                taskId: task.id,
                activityId: crypto.randomUUID(),

                comment: {
                    id: crypto.randomUUID(),
                    userId: currentUser.id,
                    userName: currentUser.name,
                    text: text.trim(),
                    createdAt: new Date().toISOString(),
                },
            })
        );

        setText('');
    }

    function handleEdit(comment) {
        setEditingId(comment.id);
        setEditText(comment.text);
    }

    function handleSaveEdit() {
        if (!editText.trim()) return;

        dispatch(
            editComment({
                taskId: task.id,
                commentId: editingId,
                text: editText,
                userId: currentUser.id,
                timestamp: new Date().toISOString(),
            })
        );

        setEditingId(null);
        setEditText('');
    }

    function handleDelete(commentId) {
        dispatch(
            deleteComment({
                taskId: task.id,
                commentId,
                userId: currentUser.id,
            })
        );
    }

    return (
        <section className="task-comments">
            <h3 className="task-comments--title">
                Comments ({comments.length})
            </h3>

            <div className="task-comments--list">
                {comments.length === 0 && (
                    <p className="task-comments--empty">
                        No comments yet.
                    </p>
                )}

                {comments.map((comment) => (
                    <div
                        className="task-comments--item"
                        key={comment.id}
                    >
                        <div className="task-comments--avatar">
                            {getInitials(comment.userName)}
                        </div>

                        <div className="task-comments--content">
                            <div className="task-comments--header">
                                <strong>
                                    {comment.userName}
                                </strong>

                                <span>
                                    {new Date(
                                        comment.createdAt
                                    ).toLocaleString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        hour: 'numeric',
                                        minute: '2-digit',
                                    })}
                                </span>
                            </div>

                            {editingId === comment.id ? (
                                <>
                                    <textarea
                                        aria-label="Edit comment"
                                        rows="3"
                                        value={editText}
                                        onChange={(event) =>
                                            setEditText(
                                                event.target.value
                                            )
                                        }
                                    />

                                    <div className="task-comments--actions">
                                        <button
                                            type="button"
                                            onClick={handleSaveEdit}
                                            disabled={!editText.trim()}
                                        >
                                            Save
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setEditingId(null)
                                            }
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <p className="task-comments--text">
                                        {comment.text}
                                    </p>

                                    {comment.updatedAt && (
                                        <small>Edited</small>
                                    )}

                                    {String(comment.userId) ===
                                        String(currentUser.id) && (
                                        <div className="task-comments--actions">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleEdit(comment)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                className="task-comments--delete"
                                                onClick={() =>
                                                    handleDelete(
                                                        comment.id
                                                    )
                                                }
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <form
                className="task-comments--form"
                onSubmit={handleAddComment}
            >
                <textarea
                    rows="3"
                    placeholder="Write a comment..."
                    aria-label="Write a comment"
                    value={text}
                    onChange={(event) =>
                        setText(event.target.value)
                    }
                />

                <button
                    type="submit"
                    className="button button--primary"
                    disabled={!text.trim()}
                >
                    Add comment
                </button>
            </form>
        </section>
    );
}