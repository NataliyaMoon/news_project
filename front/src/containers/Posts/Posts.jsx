import { Button, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { POST_ADD } from "../../constansts/routes";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from '../../store/actions/postsActions';
import { useEffect } from "react";
import NewsList from "../../components/Post/NewsList/NewsList";

const Posts = () => {
    const dispatch = useDispatch();
    const posts = useSelector(state => state.posts);

    useEffect(() => {
        dispatch(fetchPosts());
    }, []);

    return (
        <Grid container direction="column" spacing={2}>
            <Grid
                container
                item
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Grid item>
                    <Typography variant="h4">
                        News list
                    </Typography>
                </Grid>
                <Grid item>
                    <Button color="primary" component={Link} to={POST_ADD}>
                        Add post
                    </Button>
                </Grid>
            </Grid>
            <NewsList posts={posts}/>
        </Grid>
    );
};

export default Posts;