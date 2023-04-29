import axios from "../../api/axiosApi";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPosts = createAsyncThunk(
    'posts/fetch',
    async () => await axios.get('/posts').then(res => res.data)
);

export const createPost = createAsyncThunk(
    'posts/create',
    async (data) => await axios.post('/posts', data).then(res => res.data)
);