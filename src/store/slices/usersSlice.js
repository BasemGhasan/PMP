import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getUsers, getUser, getProfilePicture } from '../../network/usersService';

const CACHE_DURATION = 5 * 60 * 1000;

// Async thunks
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState().users;
      const now = Date.now();
      
      // Use cached data if valid
      const cacheValid = state.cacheTimestamp && 
                         (now - state.cacheTimestamp) < CACHE_DURATION;

      if (cacheValid && state.users.length > 0) {
        return { users: state.users, fromCache: true };
      }

      const usersList = await getUsers();
      return { users: usersList, cacheTimestamp: now };
    } catch (error) {
      console.error('Failed to load users', error);
      return rejectWithValue(error.message);
    }
  }
);

export const refreshUsers = createAsyncThunk(
  'users/refreshUsers',
  async (_, { rejectWithValue }) => {
    try {
      const usersList = await getUsers();
      return usersList;
    } catch (error) {
      console.error('Failed to refresh users', error);
      return rejectWithValue(error.message);
    }
  }
);

export const getUserById = createAsyncThunk(
  'users/getUserById',
  async (userId, { rejectWithValue }) => {
    try {
      const user = await getUser(userId);
      if (user) {
        const profilePicture = await getProfilePicture(userId);
        return { ...user, profilePicture };
      }
      return null;
    } catch (error) {
      console.error('Failed to get user by id', error);
      return rejectWithValue(error.message);
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    users: [],
    loading: true,
    error: null,
    selectedUser: null,
    cacheTimestamp: null,
  },
  reducers: {
    clearUsersError: (state) => {
      state.error = null;
    },
    clearSelectedUser: (state) => {
      state.selectedUser = null;
    },
    clearUsers: (state) => {
      state.users = [];
      state.loading = false;
      state.error = null;
      state.selectedUser = null;
      state.cacheTimestamp = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        // Don't update if using cached data
        if (!action.payload.fromCache) {
          state.users = action.payload.users;
          state.cacheTimestamp = action.payload.cacheTimestamp;
        }
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Refresh users
      .addCase(refreshUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(refreshUsers.fulfilled, (state, action) => {
        state.users = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(refreshUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get user by ID
      .addCase(getUserById.pending, (state) => {
        state.error = null;
      })
      .addCase(getUserById.fulfilled, (state, action) => {
        state.selectedUser = action.payload;
        state.error = null;
      })
      .addCase(getUserById.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearUsersError, clearSelectedUser, clearUsers } = usersSlice.actions;

// Selectors
export const selectUsers = (state) => state.users.users;
export const selectUsersLoading = (state) => state.users.loading;
export const selectUsersError = (state) => state.users.error;
export const selectSelectedUser = (state) => state.users.selectedUser;

export default usersSlice.reducer;
