import PostForm from "../../components/Post/PostForm/PostForm";
import {Typography} from "@mui/material";
import {createPost} from "../../store/actions/postsActions";
import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";


const AddPost = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onPostFormSubmit = async postData => {
        await dispatch(createPost(postData));
        navigate('/');
    };

    return (
        <>
            <Typography variant='h4'>
                New Post
            </Typography>
            <PostForm createPostHandler={onPostFormSubmit}/>
        </>
    );
};

export default AddPost;