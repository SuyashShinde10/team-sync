import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Base URL (Assuming your server is running on port 8000)
const API_URL = 'http://localhost:8000/api/tasks/';

// Helper to get token
const getConfig = (thunkAPI) => {
  const token = thunkAPI.getState().auth.user.token;
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// 1. Get User Tasks
export const getTasks = createAsyncThunk('tasks/getAll', async (_, thunkAPI) => {
  try {
    const config = getConfig(thunkAPI);
    const response = await axios.get(API_URL, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

// 2. Create Task
export const createTask = createAsyncThunk('tasks/create', async (taskData, thunkAPI) => {
  try {
    const config = getConfig(thunkAPI);
    const response = await axios.post(API_URL, taskData, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

// 3. Update Task (Drag & Drop Logic)
export const updateTask = createAsyncThunk('tasks/update', async ({ id, taskData }, thunkAPI) => {
  try {
    const config = getConfig(thunkAPI);
    const response = await axios.put(API_URL + id, taskData, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

// 4. Delete Task
export const deleteTask = createAsyncThunk('tasks/delete', async (id, thunkAPI) => {
  try {
    const config = getConfig(thunkAPI);
    await axios.delete(API_URL + id, config);
    return id; 
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

// 5. Add Comment (NEW)
export const addComment = createAsyncThunk('tasks/addComment', async ({ id, text }, thunkAPI) => {
  try {
    const config = getConfig(thunkAPI);
    // POST to /api/tasks/:id/comments
    const response = await axios.post(API_URL + id + '/comments', { text }, config);
    return response.data; // Returns the updated task object
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

const taskSlice = createSlice({
  name: 'task',
  initialState: {
    tasks: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
  },
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTasks.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getTasks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.tasks = action.payload;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((task) => task._id === action.payload._id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.tasks = state.tasks.filter((task) => task._id !== action.payload);
      })
      // NEW: Handle comment addition
      .addCase(addComment.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((task) => task._id === action.payload._id);
        if (index !== -1) {
          state.tasks[index] = action.payload; // Replace old task with updated task (comments included)
        }
      });
  },
});

export const { reset } = taskSlice.actions;
export default taskSlice.reducer;