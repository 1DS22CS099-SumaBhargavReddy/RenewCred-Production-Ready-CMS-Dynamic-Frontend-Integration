import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const fetchPages = createAsyncThunk(
  'pages/fetchPages',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/content/pages');
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch pages.');
    }
  }
);

export const fetchPageBySlug = createAsyncThunk(
  'pages/fetchPageBySlug',
  async (slug, { rejectWithValue }) => {
    try {
      const response = await api.get(`/content/pages/${slug}`);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch page.');
    }
  }
);

export const createPage = createAsyncThunk(
  'pages/createPage',
  async (pageData, { rejectWithValue }) => {
    try {
      const response = await api.post('/content/pages', pageData);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create page.');
    }
  }
);

export const updatePage = createAsyncThunk(
  'pages/updatePage',
  async ({ id, pageData }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/content/pages/${id}`, pageData);
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update page.');
    }
  }
);

export const deletePage = createAsyncThunk(
  'pages/deletePage',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/content/pages/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete page.');
    }
  }
);

const pagesSlice = createSlice({
  name: 'pages',
  initialState: {
    items: [],
    currentPage: null,
    isLoading: false,
    error: null,
    saveSuccess: false
  },
  reducers: {
    clearCurrentPage: (state) => {
      state.currentPage = null;
    },
    clearPageError: (state) => {
      state.error = null;
    },
    resetSaveStatus: (state) => {
      state.saveSuccess = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPages.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPages.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchPages.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchPageBySlug.fulfilled, (state, action) => {
        state.currentPage = action.payload;
      })
      .addCase(createPage.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.currentPage = action.payload;
        state.saveSuccess = true;
      })
      .addCase(updatePage.fulfilled, (state, action) => {
        const idx = state.items.findIndex(p => p._id === action.payload._id || p.id === action.payload.id);
        if (idx !== -1) {
          state.items[idx] = action.payload;
        }
        state.currentPage = action.payload;
        state.saveSuccess = true;
      })
      .addCase(deletePage.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p._id !== action.payload && p.id !== action.payload);
      });
  }
});

export const { clearCurrentPage, clearPageError, resetSaveStatus } = pagesSlice.actions;
export default pagesSlice.reducer;
