import PostItem from "./PostItem/PostItem";
import { Grid } from "@mui/material";

const NewsList = ({ posts }) => {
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
                />
            ))
        }
    </Grid>
};

export default NewsList;