import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchPosts } from "../../store/actions/postsActions";
import NewsList from "../../components/Post/NewsList/NewsList";
import PostItem from "../../components/Post/NewsList/PostItem/PostItem";

const SomePost = (id) => {
    const dispatch = useDispatch();
    const somePost = useSelector(state => state.posts);

    useEffect(() => {
        dispatch(fetchPosts(id));
    }, []); 

    return (
        <>
            <h1>Show post</h1>
           
        </>
    )
};

export default SomePost;