import axios from "../../api/axiosApi";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPosts = createAsyncThunk(
    'news/fetch',
    async () => await axios.get('/news').then(res => res.data)
);

export const createPost = createAsyncThunk(
    'news/create',
    async (data) => await axios.post('/news', data).then(res => res.data)
);

export const deletePost = createAsyncThunk(
    'news/delete',
    async (id) => await axios.delete('/news/' + id).then(res => res.data)
);

export const fetchOnePostPost = createAsyncThunk(
    'news/delete',
    async (id) => await axios.delete('/news/' + id).then(res => res.data)
);