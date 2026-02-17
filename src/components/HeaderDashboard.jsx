import { AppBar, Avatar, Box, Button, Divider, IconButton, Menu, MenuItem, Stack, Toolbar, Typography, useMediaQuery } from '@mui/material'
import React, { useState } from 'react'
import { appImages } from '../assets/images';
import { BiChevronDown, BiMenu } from 'react-icons/bi';

//  Redux
import { useSelector } from "react-redux";
import { useNavigate } from 'react-router-dom';
import { Colors } from '../constants/colors';
import DrawerDashboard from './DrawerDashboard';

const HeaderDashboard = () => {
    const navigate = useNavigate()
    const { loggedUserInfo } = useSelector((state) => state.auth);

    const matches = useMediaQuery('(max-width:820px)');
    const [drawerOpen, setDrawerOpen] = React.useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleAddPayment = () => {
        handleClose()
        navigate('/user/payment')
    }

    const handleDrawerToggle = () => {
        setDrawerOpen(!drawerOpen);
    };

    return (
        <>
            {matches ? (
                <>
                    <AppBar position="fixed">
                        <Toolbar sx={{ backgroundColor: Colors.white, justifyContent: 'space-between' }}>
                            {matches && (
                                <IconButton
                                    sx={{ width: '50px' }}
                                    color="inherit"
                                    aria-label="open drawer"
                                    onClick={handleDrawerToggle}
                                    edge="start"
                                >
                                    <BiMenu color={Colors.Primary} />
                                </IconButton>
                            )}

                            <Avatar
                                variant="square"
                                src={appImages.hsmj}
                                sx={{
                                    width: 50,
                                    height: 50,
                                    '& .MuiAvatar-img': { objectFit: 'contain' },
                                    alignSelf: 'center'
                                }} />
                            <Box sx={{}}>
                                <Button
                                    id="basic-button"
                                    aria-controls={open ? 'basic-menu' : undefined}
                                    aria-haspopup="true"
                                    aria-expanded={open ? 'true' : undefined}
                                    onClick={handleClick}
                                >
                                    <Avatar sx={{ width: 25, height: 25, marginRight: '5px' }} />
                                    <BiChevronDown size={'16px'} color={'black'} />
                                </Button>
                                <Menu
                                    id="basic-menu"
                                    anchorEl={anchorEl}
                                    open={open}
                                    onClose={handleClose}
                                    MenuListProps={{
                                        'aria-labelledby': 'basic-button',
                                    }}
                                >

                                    <MenuItem onClick={handleClose}>
                                        {loggedUserInfo ? loggedUserInfo?.FirstName + ' ' + loggedUserInfo?.LastName : ''}</MenuItem>
                                    <Divider />
                                    <MenuItem onClick={handleClose}>Profile</MenuItem>
                                    {loggedUserInfo?.Role?.RoleName === "User" ? <MenuItem onClick={handleAddPayment}>Add Payment</MenuItem> : ''}
                                    <MenuItem onClick={() => {
                                        localStorage.removeItem('loggedUser')
                                        document.location.reload(navigate("/"))
                                    }} >Logout</MenuItem>
                                </Menu>
                            </Box>
                        </Toolbar>
                    </AppBar>

                    <DrawerDashboard />


                </>
            ) : (
                <Stack width={'100%'} >
                    <Stack px={1} height={'65px'} direction={"row"} display={'flex'} justifyContent={'space-between'} alignItems={"center"} borderBottom={'2px solid #CC071A'} >
                        <Avatar
                            variant="square"
                            src={appImages.hsmj}
                            sx={{
                                width: 100,
                                height: 100,
                                '& .MuiAvatar-img': { objectFit: 'contain' }
                            }} />
                        <Typography sx={{ color: '#ecd2d4', fontSize: '44px', fontWeight: 'bold', letterSpacing: '44px', textTransform: 'uppercase' }}>{loggedUserInfo?.Role?.RoleName === 'Admin' && 'Admin'}</Typography>
                        <Stack direction={'row'} alignItems={'center'}>
                            <Avatar variant='square'
                                sx={{
                                    width: 25,
                                    height: 25,
                                    marginRight: '10px',
                                    '& .MuiAvatar-img': { objectFit: 'contain' }
                                }}
                                src={appImages.bell}
                            />
                            <Button
                                id="basic-button"
                                aria-controls={open ? 'basic-menu' : undefined}
                                aria-haspopup="true"
                                aria-expanded={open ? 'true' : undefined}
                                onClick={handleClick}
                            >
                                <Avatar sx={{ width: 25, height: 25, marginRight: '5px' }} />
                                <Typography fontSize={'12px'} fontFamily={"Roboto"} color={'black'}>
                                    {loggedUserInfo ? loggedUserInfo?.FirstName + ' ' + loggedUserInfo?.LastName : ''}
                                </Typography>
                                <BiChevronDown size={'16px'} color={'black'} />
                            </Button>
                            <Menu
                                id="basic-menu"
                                anchorEl={anchorEl}
                                open={open}
                                onClose={handleClose}
                                MenuListProps={{
                                    'aria-labelledby': 'basic-button',
                                }}
                            >
                                <MenuItem onClick={handleClose}>Profile</MenuItem>
                                {loggedUserInfo?.Role?.RoleName === "User" ? <MenuItem onClick={handleAddPayment}>Add Payment</MenuItem> : ''}
                                <MenuItem onClick={() => {
                                    localStorage.removeItem('loggedUser')
                                    document.location.reload(navigate("/"))
                                }} >Logout</MenuItem>
                            </Menu>
                        </Stack>

                    </Stack>
                </Stack>
            )}
        </>

    )
}

export default HeaderDashboard