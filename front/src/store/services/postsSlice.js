import { createSlice } from "@reduxjs/toolkit";
import { createPost, fetchPosts, deletePost } from "../actions/postsActions";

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
        [deletePost.fulfilled]: (state, action) => {
            const index = state.posts.findIndex(post => post.id === action.payload);
            state.posts.splice(index, 1);
        }
    }
});

export default postsSlice.reducer;
