import {createSlice} from "@reduxjs/toolkit";
import { createPost, fetchPosts } from "../actions/postsActions";

const initialState = {
    posts: []
};

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    extraReducers: {
        [fetchPosts.fulfilled]: (state, action) => {
            state.posts = action.payload || [];
        },
        [createPost.fulfilled]: (state, action) => {
            state.posts.push(action.payload);
        },
    }
});

export default postsSlice.reducer;
