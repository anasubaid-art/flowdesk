import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchWorkspace = createAsyncThunk(
  "workspace/fetchWorkspace",
  async () => {
    const responses = await Promise.all([
      fetch("/data/users.json"),
      fetch("/data/projects.json"),
      fetch("/data/tasks.json"),
      fetch("/data/activity.json"),
    ]);

    if (responses.some((response) => !response.ok)) {
      throw new Error("Failed to load workspace data");
    }

    const [users, projects, tasks, activities] = await Promise.all(
      responses.map((response) => response.json()),
    );

    const saveWorkspace = JSON.parse(
      localStorage.getItem('flowdesk-workspace') || 'null'
    );
    return {
      users,
      projects: saveWorkspace?.projects ?? projects,
      tasks: saveWorkspace?.tasks ?? tasks,
      activities: saveWorkspace?.activities ?? activities,
    };
  },
  {
    condition: (_, { getState }) => {
      return getState().workspace.status === "idle";
    },
  },
);

const initialState = {
  users: [],
  projects: [],
  tasks: [],
  activities: [],
  status: "idle",
  error: null,
};

const workspaceSlice = createSlice({
  name: "workspace",
  initialState,

  reducers: {
    createTask: (state, action) => {
      const {task, activity} = action.payload;
      state.tasks.unshift(activity);
      state.activities.unshift(activity);
    },
    createProject: (state, action) => {
      const {project, activity} = action.payload;
      state.projects.unshift(project);
      state.activities.unshift(activity);
    },
    toggleTaskComplete: (state, action) => {
      const { taskId, userId, userName, timestamp, activityId } =
        action.payload;

      const task = state.tasks.find(
        (item) => String(item.id) === String(taskId),
      );

      if (!task) return;

      if (task.status === "done") {
        task.status = task.previousStatus || "todo";
        task.completedAt = null;
      } else {
        task.previousStatus = task.status;
        task.status = "done";
        task.completedAt = timestamp;
      }

      state.activities.unshift({
        id: activityId,
        userId,
        userName,
        taskId: task.id,
        projectId: task.projectId,
        description:
          task.status === "done"
            ? `completed "${task.title}"`
            : `reopened "${task.title}"`,
        createdAt: timestamp,
      });
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkspace.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchWorkspace.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.users = action.payload.users;
        state.projects = action.payload.projects;
        state.tasks = action.payload.tasks;
        state.activities = action.payload.activities;
      })

      .addCase(fetchWorkspace.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const {
  toggleTaskComplete,
  createProject,
  createTask,
} = workspaceSlice.actions;
export default workspaceSlice.reducer;
