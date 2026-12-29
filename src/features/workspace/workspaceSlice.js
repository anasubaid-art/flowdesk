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
      localStorage.getItem("flowdesk-workspace") || "null",
    );
    return {
      users: saveWorkspace?.users ?? users,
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
  pendingDeletes: [],
  status: "idle",
  error: null,
};

const workspaceSlice = createSlice({
  name: "workspace",
  initialState,

  reducers: {
    updateProfile: (state, action) => {
      const { userId, profile } = action.payload;

      const user = state.users.find(
        (item) => String(item.id) === String(userId),
      );

      if (!user) return;

      user.name = profile.name;
      user.email = profile.email;
      user.jobTitle = profile.jobTitle;
      user.timeZone = profile.timeZone;
      user.avatar = profile.avatar;
    },

    updateMemberRole: (state, action) => {
      const { userId, role } = action.payload;

      const user = state.users.find(
        (item) => String(item.id) === String(userId),
      );

      if (!user) return;

      user.role = role;
    },

    removeMember: (state, action) => {
      const { userId, currentUserId } = action.payload;

      if (String(userId) === String(currentUserId)) {
        return;
      }

      state.users = state.users.filter(
        (user) => String(user.id) !== String(userId),
      );

      state.projects.forEach((project) => {
        if (Array.isArray(project.members)) {
          project.members = project.members.filter(
            (id) => String(id) !== String(userId),
          );
        }

        if (Array.isArray(project.memberIds)) {
          project.memberIds = project.memberIds.filter(
            (id) => String(id) !== String(userId),
          );
        }
      });

      state.tasks.forEach((task) => {
        if (Array.isArray(task.assigneeIds)) {
          task.assigneeIds = task.assigneeIds.filter(
            (id) => String(id) !== String(userId),
          );
        }

        if (String(task.assigneeId) === String(userId)) {
          task.assigneeId = task.assigneeIds?.[0] ?? null;
        }
      });
    },
    createTask: (state, action) => {
      const { task, activity } = action.payload;
      state.tasks.unshift(task);
      state.activities.unshift(activity);
    },
    createProject: (state, action) => {
      const { project, activity } = action.payload;
      state.projects.unshift(project);
      state.activities.unshift(activity);
    },
    deleteTask: (state, action) => {
      const { taskId, userId, userName, timestamp, activityId, expiresAt } =
        action.payload;

      const index = state.tasks.findIndex(
        (item) => String(item.id) === String(taskId),
      );

      if (index === -1) return;

      const task = state.tasks[index];

      state.pendingDeletes.push({
        task,
        index,
        activityId,
        expiresAt,
      });

      state.tasks.splice(index, 1);

      state.activities.unshift({
        id: activityId,
        userId,
        userName,
        taskId: task.id,
        projectId: task.projectId,
        description: `deleted "${task.title}"`,
        createdAt: timestamp,
      });
    },

    undoDeleteTask: (state, action) => {
      const { activityId, timestamp } = action.payload;

      const pending = state.pendingDeletes.find(
        (item) => item.activityId === activityId,
      );

      if (!pending || timestamp >= pending.expiresAt) {
        return;
      }

      state.tasks.splice(pending.index, 0, pending.task);

      state.activities = state.activities.filter(
        (item) => item.id !== activityId,
      );

      state.pendingDeletes = state.pendingDeletes.filter(
        (item) => item.activityId !== activityId,
      );
    },

    clearDeletedTask: (state, action) => {
      state.pendingDeletes = state.pendingDeletes.filter(
        (item) => item.activityId !== action.payload,
      );
    },
    addComment: (state, action) => {
      const { taskId, comment, activityId } = action.payload;

      const task = state.tasks.find(
        (item) => String(item.id) === String(taskId),
      );

      if (!task) return;

      if (!task.comments) {
        task.comments = [];
      }

      task.comments.push(comment);

      state.activities.unshift({
        id: activityId,
        userId: comment.userId,
        userName: comment.userName,
        taskId: task.id,
        projectId: task.projectId,
        description: `commented on "${task.title}"`,
        createdAt: comment.createdAt,
      });
    },

    editComment: (state, action) => {
      const { taskId, commentId, text, userId, timestamp } = action.payload;

      const task = state.tasks.find(
        (item) => String(item.id) === String(taskId),
      );

      const comment = task?.comments?.find((item) => item.id === commentId);

      if (!comment || String(comment.userId) !== String(userId) || !text.trim())
        return;

      comment.text = text.trim();
      comment.updatedAt = timestamp;
    },

    deleteComment: (state, action) => {
      const { taskId, commentId, userId } = action.payload;

      const task = state.tasks.find(
        (item) => String(item.id) === String(taskId),
      );

      if (!task?.comments) return;

      task.comments = task.comments.filter(
        (comment) =>
          comment.id !== commentId || String(comment.userId) !== String(userId),
      );
    },
    addChecklistItem: (state, action) => {
      const { taskId, item } = action.payload;

      const task = state.tasks.find(
        (task) => String(task.id) === String(taskId),
      );

      if (!task) return;

      if (!task.checklist) {
        task.checklist = [];
      }

      task.checklist.push(item);
    },

    toggleChecklistItem: (state, action) => {
      const { taskId, itemId } = action.payload;

      const task = state.tasks.find(
        (task) => String(task.id) === String(taskId),
      );

      if (!task) return;

      const item = task.checklist?.find((item) => item.id === itemId);

      if (item) {
        item.completed = !item.completed;
      }
    },

    deleteChecklistItem: (state, action) => {
      const { taskId, itemId } = action.payload;

      const task = state.tasks.find(
        (task) => String(task.id) === String(taskId),
      );

      if (!task) return;

      task.checklist = (task.checklist || []).filter(
        (item) => item.id !== itemId,
      );
    },
    updateTask: (state, action) => {
      const { taskId, updates, userId, userName, timestamp, activityId } =
        action.payload;

      const task = state.tasks.find(
        (item) => String(item.id) === String(taskId),
      );

      if (!task) return;

      task.title = updates.title;
      task.description = updates.description;
      task.priority = updates.priority;
      task.dueDate = updates.dueDate;
      task.assigneeIds = updates.assigneeIds;
      task.assigneeId = updates.assigneeIds[0] ?? null;
      task.updatedAt = timestamp;

      state.activities.unshift({
        id: activityId,
        userId,
        userName,
        taskId: task.id,
        projectId: task.projectId,
        description: `updated "${task.title}"`,
        createdAt: timestamp,
      });
    },
    moveTask: (state, action) => {
      const { taskId, newStatus, userId, userName, timestamp, activityId } =
        action.payload;

      const task = state.tasks.find(
        (item) => String(item.id) === String(taskId),
      );

      if (!task || task.status === newStatus) {
        return;
      }

      const oldStatus = task.status;

      if (newStatus === "done") {
        task.previousStatus = oldStatus;
        task.completedAt = timestamp;
      } else {
        task.completedAt = null;
      }

      task.status = newStatus;

      const statusLabels = {
        todo: "To do",
        inprogress: "In progress",
        review: "Review",
        done: "Done",
      };

      state.activities.unshift({
        id: activityId,
        userId,
        userName,
        taskId: task.id,
        projectId: task.projectId,
        description: `moved "${task.title}" from ${statusLabels[oldStatus]} to ${statusLabels[newStatus]}`,
        createdAt: timestamp,
      });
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
    moveTask,
    updateTask,
    addChecklistItem,
    toggleChecklistItem,
    deleteChecklistItem,
    addComment,
    editComment,
    deleteComment,
    deleteTask,
    undoDeleteTask,
    clearDeletedTask,
    updateProfile,
    updateMemberRole,
    removeMember,
} = workspaceSlice.actions;

export default workspaceSlice.reducer;