const persistMiddleware = (store) => (next) => (action) => {
    const result = next(action);

    if (action.type === 'workspace/toggleTaskComplete') {
        const {tasks, activities} = store.getState().workspace;
        localStorage.setItem(
            'flowdesk-workspace',
            JSON.stringify({tasks, activities})
        );
    }

    return result;
};

export default persistMiddleware;