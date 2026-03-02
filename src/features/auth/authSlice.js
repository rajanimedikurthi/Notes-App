//AuthSlice talks to redux toolkit to manage the authentication state of the application.
//  It defines asynchronous thunks for fetching the current user and logging out, which interact
// with the authService to perform the necessary operations. The slice also handles the
// loading and error states for these operations, and updates the user state accordingly.
// When a user logs out, it clears the user state.
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as authService from "./authService";
import { fetchAuthSession } from "aws-amplify/auth";

export const userSignup = createAsyncThunk(
  "auth/signup",
  async (data, { rejectWithValue }) => {
    try {
      return await authService.signup(data);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      await authService.login(email, password);
      // Fetch session to confirm tokens exist
      const session = await fetchAuthSession();
      if (session?.tokens) {
        return {
          idToken: session.tokens.idToken.toString(),
          accessToken: session.tokens.accessToken.toString(),
        };
      }
      return rejectWithValue("No active session");
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
/* ============================
   Check Auth (Refresh Case)
============================ */
export const checkAuth = createAsyncThunk(
  "auth/checkAuth",
  async (_, { rejectWithValue }) => {
    try {
      const session = await fetchAuthSession();

      if (!session?.tokens) {
        return rejectWithValue("No session");
      }

      return {
        idToken: session.tokens.idToken.toString(),
        accessToken: session.tokens.accessToken.toString(),
      };
    } catch (error) {
      return rejectWithValue("Not authenticated");
    }
  }
);
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: true,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.loading = false;
      })
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(checkAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.user = null; // 🔥 important
      });
  },
});

export default authSlice.reducer;
