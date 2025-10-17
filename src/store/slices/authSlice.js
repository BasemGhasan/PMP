import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginUser as apiLogin } from '../../network/authService';
import { getUser, getProfilePicture } from '../../network/usersService';
import { CONSTANTS } from '../../utils/constants';

// Async thunks
export const initializeAuth = createAsyncThunk(
  'auth/initialize',
  async (_, { rejectWithValue }) => {
    try {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        return JSON.parse(storedUser);
      }
      return null;
    } catch (error) {
      console.error('Failed to load user from storage', error);
      return rejectWithValue(error.message);
    }
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const loggedInUser = await apiLogin(email, password);
      if (loggedInUser) {
        await AsyncStorage.setItem('user', JSON.stringify(loggedInUser));
        
        return loggedInUser;
      }
      return rejectWithValue('Login failed');
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await AsyncStorage.removeItem('user');
      
      return null;
    } catch (error) {
      console.error('Logout error:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const loadProfilePicture = createAsyncThunk(
  'auth/loadProfilePicture',
  async (userId, { getState, rejectWithValue }) => {
    try {
      const currentUser = getState().auth.user;
      if (!currentUser || currentUser.profilePicture) {
        // Already have picture or no user
        return null;
      }
      
      const profilePicture = await getProfilePicture(userId);
      if (profilePicture) {
        const updatedUser = { ...currentUser, profilePicture };
        await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
        return profilePicture;
      }
      return null;
    } catch (error) {
      console.error('Failed to load profile picture:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const refreshUser = createAsyncThunk(
  'auth/refreshUser',
  async (userId, { rejectWithValue }) => {
    try {
      const refreshedUser = await getUser(userId);
      if (refreshedUser) {
        const profilePicture = await getProfilePicture(userId);
        const userWithProfilePicture = { ...refreshedUser, profilePicture };
        await AsyncStorage.setItem('user', JSON.stringify(userWithProfilePicture));
        return userWithProfilePicture;
      }
      return rejectWithValue('Failed to refresh user');
    } catch (error) {
      console.error('Refresh user error:', error);
      return rejectWithValue(error.message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    loading: true,
    initializing: true,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Initialize auth
      .addCase(initializeAuth.pending, (state) => {
        state.loading = true;
        state.initializing = true;
      })
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
        state.initializing = false;
        state.error = null;
      })
      .addCase(initializeAuth.rejected, (state, action) => {
        state.loading = false;
        state.initializing = false;
        state.error = action.payload;
      })
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Logout
      .addCase(logout.pending, (state) => {
        state.loading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.loading = false;
        state.error = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Refresh user
      .addCase(refreshUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.error = null;
      })
      .addCase(refreshUser.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Load profile picture (lazy)
      .addCase(loadProfilePicture.fulfilled, (state, action) => {
        if (action.payload && state.user) {
          state.user.profilePicture = action.payload;
        }
      });
  },
});

export const { clearError } = authSlice.actions;

// Selectors
export const selectUser = (state) => state.auth.user;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthInitializing = (state) => state.auth.initializing;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
