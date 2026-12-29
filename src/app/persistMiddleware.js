const persistMiddleware = (store) => (next) => (action) => {
    const result = next(action);

    const actionsToSave = [
        'workspace/toggleTaskComplete',
        'workspace/createProject',
        'workspace/createTask',
        'workspace/moveTask',
        'workspace/updateTask',
        'workspace/addChecklistItem',
        'workspace/toggleChecklistItem',
        'workspace/deleteChecklistItem',
        'workspace/addComment',
        'workspace/editComment',
        'workspace/deleteComment',
        'workspace/deleteTask',
        'workspace/undoDeleteTask',
        'workspace/updateProfile',
        'workspace/updateMemberRole',
        'workspace/removeMember',
    ];

    if (actionsToSave.includes(action.type)) {
        const {
            tasks,
            projects,
            activities,
            users,
        } = store.getState().workspace;

        try {
            localStorage.setItem(
                'flowdesk-workspace',
                JSON.stringify({
                    tasks,
                    projects,
                    activities,
                    users,
                })
            );
        } catch (error) {
            console.error('Workspace save failed', error);

            window.dispatchEvent(
                new Event('flowdesk-storage-error')
            );
        }
    }

    return result;
};

export default persistMiddleware;