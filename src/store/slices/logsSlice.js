import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getLogsByUserRole, createLog as apiCreateLog, updateLog as apiUpdateLog, deleteLog as apiDeleteLog } from '../../network/logsService';
import { getUsersBatch } from '../../network/usersService';
import { CONSTANTS } from '../../utils/constants';

// Cache duration: 5 minutes
const CACHE_DURATION = 5 * 60 * 1000;

// Smart limits based on user role
const getLimit = (userRole) => {
  if (!userRole) return CONSTANTS.LOG_LIMIT_TEAM_MEMBER;
  if (userRole === CONSTANTS.ROLE_ADMIN) return CONSTANTS.LOG_LIMIT_ADMIN;
  if (userRole === CONSTANTS.ROLE_MANAGER) return CONSTANTS.LOG_LIMIT_MANAGER;
  return CONSTANTS.LOG_LIMIT_TEAM_MEMBER;
};

// Async thunks
export const fetchLogs = createAsyncThunk(
  'logs/fetchLogs',
  async ({ user, forceRefresh = false }, { getState, rejectWithValue }) => {
    try {
      if (!user) {
        return { logs: [], offset: 0, hasMore: false };
      }

      const state = getState().logs;
      const now = Date.now();
      const cacheValid = state.cacheTimestamp && 
                         state.lastFetchUserId === user?.id && 
                         (now - state.cacheTimestamp) < CACHE_DURATION;

      // Use cached data if valid and not forcing refresh
      if (!forceRefresh && cacheValid && state.logs.length > 0) {
        return { 
          logs: state.logs, 
          offset: state.offset, 
          hasMore: state.hasMore,
          fromCache: true 
        };
      }

      const limit = getLimit(user?.role);
      const userLogs = await getLogsByUserRole(user, 0, limit);
      
      return {
        logs: userLogs,
        offset: limit,
        hasMore: userLogs.length === limit,
        cacheTimestamp: now,
        lastFetchUserId: user?.id,
      };
    } catch (error) {
      console.error('Failed to fetch logs:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const loadMoreLogs = createAsyncThunk(
  'logs/loadMoreLogs',
  async (user, { getState, rejectWithValue }) => {
    try {
      if (!user) {
        return { logs: [], hasMore: false };
      }

      const state = getState().logs;
      
      if (state.loadingMore || !state.hasMore) {
        return { logs: [], hasMore: false, skip: true };
      }

      const limit = getLimit(user?.role);
      const newLogs = await getLogsByUserRole(user, state.offset, limit);
      
      return {
        logs: newLogs,
        hasMore: newLogs.length === limit,
        newOffset: state.offset + limit,
      };
    } catch (error) {
      console.error('Failed to load more logs:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const addLog = createAsyncThunk(
  'logs/addLog',
  async (logData, { rejectWithValue }) => {
    try {
      const newLog = await apiCreateLog(logData);
      return newLog;
    } catch (error) {
      console.error('Failed to add log:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const updateLog = createAsyncThunk(
  'logs/updateLog',
  async ({ logData, logId, user }, { rejectWithValue }) => {
    try {
      const updatedLog = await apiUpdateLog(logData, logId, user);
      return { updatedLog, oldLogId: logId };
    } catch (error) {
      console.error('Failed to update log:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const deleteLog = createAsyncThunk(
  'logs/deleteLog',
  async (logId, { rejectWithValue }) => {
    try {
      await apiDeleteLog(logId);
      return logId;
    } catch (error) {
      console.error('Failed to delete log:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const refreshLogs = createAsyncThunk(
  'logs/refreshLogs',
  async (user, { rejectWithValue }) => {
    try {
      if (!user) {
        return { logs: [], offset: 0, hasMore: false };
      }

      const limit = getLimit(user?.role);
      const userLogs = await getLogsByUserRole(user, 0, limit);
      
      return {
        logs: userLogs,
        offset: limit,
        hasMore: userLogs.length === limit,
        cacheTimestamp: Date.now(),
      };
    } catch (error) {
      console.error('Failed to refresh logs:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const getTeamMemberOptionsFromSprint = createAsyncThunk(
  'logs/getTeamMemberOptions',
  async (sprintNumber, { getState, rejectWithValue }) => {
    try {
      const state = getState().logs;
      const sprintLogs = state.logs.filter(log => log.sprint === sprintNumber);
      const userIds = [...new Set(sprintLogs.map(log => log.teamMember))];
      
      if (userIds.length === 0) return [];
      
      const users = await getUsersBatch(userIds);
      return users.filter(Boolean).map(user => ({
        label: user?.fullName || 'Unknown',
        value: user?.id || '',
      }));
    } catch (error) {
      console.error('Failed to get team member options:', error);
      return rejectWithValue(error.message);
    }
  }
);

const logsSlice = createSlice({
  name: 'logs',
  initialState: {
    logs: [],
    loading: true,
    loadingMore: false,
    error: null,
    cacheTimestamp: null,
    lastFetchUserId: null,
    offset: 0,
    hasMore: true,
  },
  reducers: {
    clearLogsError: (state) => {
      state.error = null;
    },
    invalidateCache: (state) => {
      state.cacheTimestamp = null;
    },
    clearLogs: (state) => {
      state.logs = [];
      state.loading = false;
      state.loadingMore = false;
      state.error = null;
      state.cacheTimestamp = null;
      state.lastFetchUserId = null;
      state.offset = 0;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch logs
      .addCase(fetchLogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLogs.fulfilled, (state, action) => {
        if (action.payload.fromCache) {
          state.loading = false;
          return;
        }
        state.logs = action.payload.logs;
        state.offset = action.payload.offset;
        state.hasMore = action.payload.hasMore;
        state.cacheTimestamp = action.payload.cacheTimestamp;
        state.lastFetchUserId = action.payload.lastFetchUserId;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchLogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Load more logs
      .addCase(loadMoreLogs.pending, (state) => {
        state.loadingMore = true;
        state.error = null;
      })
      .addCase(loadMoreLogs.fulfilled, (state, action) => {
        if (action.payload.skip) {
          state.loadingMore = false;
          return;
        }
        if (action.payload.logs.length > 0) {
          state.logs = [...state.logs, ...action.payload.logs];
          state.offset = action.payload.newOffset;
          state.hasMore = action.payload.hasMore;
        } else {
          state.hasMore = false;
        }
        state.loadingMore = false;
        state.error = null;
      })
      .addCase(loadMoreLogs.rejected, (state, action) => {
        state.loadingMore = false;
        state.error = action.payload;
      })
      // Add log
      .addCase(addLog.pending, (state) => {
        state.error = null;
      })
      .addCase(addLog.fulfilled, (state, action) => {
        state.logs = [action.payload, ...state.logs];
        state.cacheTimestamp = null; // Invalidate cache
        state.error = null;
      })
      .addCase(addLog.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Update log
      .addCase(updateLog.pending, (state) => {
        state.error = null;
      })
      .addCase(updateLog.fulfilled, (state, action) => {
        const { updatedLog, oldLogId } = action.payload;
        
        // If document ID changed, remove old and add new
        if (updatedLog.id !== oldLogId) {
          state.logs = [
            updatedLog,
            ...state.logs.filter(log => log.id !== oldLogId)
          ];
        } else {
          // Same ID, just update the log
          state.logs = state.logs.map(log => 
            log.id === oldLogId ? updatedLog : log
          );
        }
        
        state.cacheTimestamp = null; // Invalidate cache
        state.error = null;
      })
      .addCase(updateLog.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Delete log
      .addCase(deleteLog.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteLog.fulfilled, (state, action) => {
        state.logs = state.logs.filter(log => log.id !== action.payload);
        state.cacheTimestamp = null; // Invalidate cache
        state.error = null;
      })
      .addCase(deleteLog.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Refresh logs
      .addCase(refreshLogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(refreshLogs.fulfilled, (state, action) => {
        state.logs = action.payload.logs;
        state.offset = action.payload.offset;
        state.hasMore = action.payload.hasMore;
        state.cacheTimestamp = action.payload.cacheTimestamp;
        state.loading = false;
        state.error = null;
      })
      .addCase(refreshLogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get team member options
      .addCase(getTeamMemberOptionsFromSprint.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(getTeamMemberOptionsFromSprint.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearLogsError, invalidateCache, clearLogs } = logsSlice.actions;

// Selectors
export const selectLogs = (state) => state.logs.logs;
export const selectLogsLoading = (state) => state.logs.loading;
export const selectLogsLoadingMore = (state) => state.logs.loadingMore;
export const selectLogsError = (state) => state.logs.error;
export const selectLogsHasMore = (state) => state.logs.hasMore;

// Helper selectors
export const selectLogsBySprint = (sprintNumber) => (state) => 
  state.logs.logs.filter(log => log.sprint === sprintNumber);

export const selectAvailableMemberOptions = (sprintNumber, allMemberOptions) => (state) => {
  if (!sprintNumber || !allMemberOptions || allMemberOptions.length === 0) {
    return allMemberOptions || [];
  }
  
  const sprintLogs = state.logs.logs.filter(log => log.sprint === sprintNumber);
  const submittedUserIds = sprintLogs.map(log => log[CONSTANTS.FIELD_TEAM_MEMBER]);
  return allMemberOptions.filter(option => !submittedUserIds.includes(option.value));
};

export const selectAvailableSprintOptions = (userId) => (state) => {
  if (!userId) {
    return CONSTANTS.SPRINT_OPTIONS;
  }
  
  const userLogs = state.logs.logs.filter(log => log[CONSTANTS.FIELD_TEAM_MEMBER] === userId);
  const submittedSprints = userLogs.map(log => log.sprint);
  return CONSTANTS.SPRINT_OPTIONS.filter(sprint => !submittedSprints.includes(sprint.value));
};

export default logsSlice.reducer;
