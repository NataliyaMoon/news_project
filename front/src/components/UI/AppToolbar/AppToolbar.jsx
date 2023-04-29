import {AppBar, Box, Toolbar, Typography, Button, IconButton} from '@mui/material';
import { NavLink } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import {MAIN, POST_ADD} from '../../../constansts/routes';

const AppToolbar = () => {
    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
                <Toolbar>
                    <Button color="inherit" component={NavLink} to={MAIN} >News</Button>
                </Toolbar>
            </AppBar>
        </Box>
    );
};

export default AppToolbar;