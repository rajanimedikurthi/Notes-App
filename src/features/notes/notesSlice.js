//Redux slice for managing notes state async thunks for API calls
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as notesAPI from "./notesAPI";

const initialState = {
  notes: [],
  loading: false,
  error: null,
  filter: "all", // 'all', 'active', 'archived'
};

// Async thunks for API calls
export const fetchNotes = createAsyncThunk(
  "notes/fetchNotes",
  async (_, { rejectWithValue, getState }) => {
    const state = getState();

    const token = state.auth.user?.idToken;

    try {
      return await notesAPI.fetchNotes(token);
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const createNote = createAsyncThunk(
  "notes/createNote",
  async (note, { rejectWithValue, getState }) => {
    const state = getState();
    const token = state.auth.user?.signInUserSession?.idToken?.jwtToken;
    try {
      return await notesAPI.createNote(note, token);
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const updateNote = createAsyncThunk(
  "notes/updateNote",
  async ({ note }, { rejectWithValue, getState }) => {
    const state = getState();
    const token = state.auth.user?.signInUserSession?.idToken?.jwtToken;
    try {
      return await notesAPI.updateNote(note, token);
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const deleteNote = createAsyncThunk(
  "notes/deleteNote",
  async ({ id }, { rejectWithValue, getState }) => {
    const state = getState();
    const token = state.auth.user?.signInUserSession?.idToken?.jwtToken;
    try {
      return await notesAPI.deleteNote(id, token);
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.loading = false;
        state.notes = action.payload;
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createNote.fulfilled, (state, action) => {
        state.notes.unshift(action.payload);
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        const updatedNote = action.payload;
        const index = state.notes.findIndex(
          (n) => n.noteid === updatedNote.noteid
        );

        if (index !== -1) {
          state.notes[index] = updatedNote;
        }
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.notes = state.notes.filter(
          (n) => n.noteid !== action.payload.noteid
        );
      });
  },
});

export const { setFilter } = notesSlice.actions;
export default notesSlice.reducer;
