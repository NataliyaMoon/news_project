import { Card, CardActions, CardContent, CardHeader, CardMedia, Grid, IconButton } from "@mui/material";
import { Link } from "react-router-dom";
import { POST_VIEW } from "../../../../constansts/routes";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import imageNotAvailable from '../../../../assets/images/image_not_available.png';
import { uploadUrl } from "../../../../constansts/config";
import PropTypes from 'prop-types';

/**
 * @param {String} id
 * @param {String} title
 * @param {String} image
 * @returns {JSX.Element}
 * @constructor
 */
const PostItem = ({ id, title, image, deletePost }) => {
    const imagePath = image
        ? uploadUrl + '/' + image
        : imageNotAvailable;

    return (
        <Grid item xs={12} sm={12} md={6} lg={4}>
            <Card
            sx={{ margin: 2 }}>  
                <CardHeader title={title} />
                <CardContent>
                    <CardMedia
                        image={imagePath}
                        title={title}
                        sx={{ maxWidth: 200, height: 200 }}
                    />
                </CardContent>
                <CardActions>
                    <IconButton component={Link} to={POST_VIEW.replace(':id', id)}> Read full post
                        <ArrowForwardIosIcon />
                    </IconButton>
                </CardActions>
                <IconButton onClick={deletePost}> X Delete post
                </IconButton>
            </Card>
        </Grid>
    );
};

PostItem.propTypes = {
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    image: PropTypes.string
};

export default PostItem;