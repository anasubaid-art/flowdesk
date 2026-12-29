const persistMiddleware = (store) => (next) => (action) => {
    const result = next(action);

    const actionsToSave = [
        'workspace/toggleTaskComplete',
        'workspace/createProject',
        'workspace/createTask',
    ];

    if (actionsToSave.includes(action.type)) {
        const {tasks, projects, activities} = 
        store.getState().workspace;
        localStorage.setItem(
            'flowdesk-workspace',
            JSON.stringify({
                tasks,
                projects, 
                activities,  
            })
        );
    }

    return result;
};

export default persistMiddleware;