import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
    undoDeleteTask,
    clearDeletedTask,
} from '../features/workspace/workspaceSlice';

function ToastItem({ item }) {
    const dispatch = useDispatch();

    useEffect(() => {
        const remaining = Math.max(
            0,
            item.expiresAt - Date.now()
        );

        const timer = setTimeout(() => {
            dispatch(clearDeletedTask(item.activityId));
        }, remaining);

        return () => clearTimeout(timer);
    }, [dispatch, item.activityId, item.expiresAt]);

    function handleUndo() {
        dispatch(
            undoDeleteTask({
                activityId: item.activityId,
                timestamp: Date.now(),
            })
        );
    }

    return (
        <div className="undo-toast--item">
            <span role="status">
                Task "{item.task.title}" deleted
            </span>

            <button
                type="button"
                className="undo-toast--button"
                onClick={handleUndo}
            >
                Undo
            </button>

            <button
                type="button"
                className="undo-toast--close"
                aria-label="Dismiss notification"
                onClick={() =>
                    dispatch(clearDeletedTask(item.activityId))
                }
            >
                ×
            </button>
        </div>
    );
}

export default function UndoToast() {
    const pendingDeletes = useSelector(
        (state) => state.workspace.pendingDeletes
    );

    return (
        <div className="undo-toast">
            {pendingDeletes.map((item) => (
                <ToastItem
                    key={item.activityId}
                    item={item}
                />
            ))}
        </div>
    );
}