import PostItem from "./PostItem/PostItem";
import { Grid } from "@mui/material";
import { useDispatch} from "react-redux";
import { deletePost } from "../../../store/actions/postsActions";

const NewsList = ({ posts }) => {
    const dispatch = useDispatch();

    return <Grid
        container
        item
        direction="row"
        justifyContent="space-between"
        alignItems="center"
    >
        {
            posts.map(post => (
                <PostItem
                    key={post._id}
                    id={post._id}
                    title={post.title}
                    image={post.image}
                    deletePost={() =>  dispatch(deletePost(post._id))}
                />
            ))
        }
    </Grid>
};

export default NewsList;