import React, { useState } from 'react'
import { Sidebar, Menu, MenuItem } from 'react-pro-sidebar';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { IoHomeOutline, IoDocumentTextOutline, IoDocumentsOutline, IoSettingsOutline, IoLogOutOutline } from "react-icons/io5";
import { RiAuctionLine } from "react-icons/ri";
import { FaRegUser } from "react-icons/fa";
import { Typography } from '@mui/material';
import { BsBuildings } from "react-icons/bs";
import { Box } from '@mui/system';
import { Colors } from '../constants/colors';
import { useMediaQuery } from 'react-responsive';

export const UserSideBarView = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const pathname = location.pathname;

    const userMenu = [
        {
            title: 'Dashboard',
            url: '/user/dashboard',
            icon: <IoHomeOutline size={18} style={{ marginRight: '10px', color: pathname === "/user/dashboard" && Colors.white }} />
        },
        {
            title: 'Auction',
            url: '/user/auction',
            icon: <RiAuctionLine size={18} style={{ marginRight: '10px', color: pathname === "/user/auction" && Colors.white }} />
        },
        {
            title: 'Bids',
            url: '/user/bids',
            icon: <IoHomeOutline size={18} style={{ marginRight: '10px', color: pathname === "/user/bids" && Colors.white }} />
        },
        {
            title: 'Bids History',
            url: '/user/bidshistory',
            icon: <IoHomeOutline size={18} style={{ marginRight: '10px', color: pathname === "/user/bidshistory" && Colors.white }} />
        },
        {
            title: 'Invoices',
            url: '/user/invoice',
            icon: <IoDocumentTextOutline size={18} style={{ marginRight: '10px', color: pathname === "/user/invoice" && Colors.white }} />
        },
        {
            title: 'In Transit',
            url: '/user/transit',
            icon: <IoDocumentsOutline size={18} style={{ marginRight: '10px', color: pathname === "/user/transit" && Colors.white }} />
        },
        {
            title: 'My Account',
            url: '/user/account',
            icon: <FaRegUser size={18} style={{ marginRight: '10px', color: pathname === "/user/account" && Colors.white }} />
        },
        // {
        //     title: 'Company',
        //     url: '',
        //     icon: <BsBuildings size={18} style={{ marginRight: '10px', color: pathname === "/company" && Colors.white }} />
        // },
        {
            title: 'Settings',
            url: '/user/settings',
            icon: <IoSettingsOutline size={18} style={{ marginRight: '10px', color: pathname === "/user/settings" && Colors.white }} />
        },
    ]
    const [collapsed, setCollapsed] = useState(true);

    const handleMouseEnter = () => {
        setCollapsed(false);
    };

    const handleMouseLeave = () => {
        setCollapsed(true);
    };

    // const isMobile = useMediaQuery({ maxWidth: 900 });
    return (
        <Sidebar collapsed={collapsed} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} collapsedWidth={"70px"}
        >
            {/* <Sidebar collapsed={isMobile} collapsedWidth={"70px"} > */}
            <Menu
                sx={{ backgroundColor: 'white', border: 'none' }}
                menuItemStyles={{
                    button: ({ level, active, disabled }) => {
                        if (level === 0)
                            return {
                                color: disabled ? Colors.white : '#d359ff',
                                backgroundColor: active ? Colors.Primary : '#EEEEF1',
                            };
                    },
                }}
            >
                {(userMenu).map((item, i) => {
                    return (
                        <MenuItem
                            key={i}
                            style={{ fontSize: '18px', color: '#636578', marginTop: '5%', marginLeft: '5%', marginBottom: '2%', borderRadius: '5px', backgroundColor: pathname === item.url && Colors.Primary }}
                            component={<Link to={item.url} />}
                        >
                            <Box display={'inline-flex'} alignItems={'center'} >
                                {item.icon}
                                <Typography sx={{ color: pathname === item.url && "white" }}>{item.title}</Typography>
                            </Box>
                        </MenuItem>
                    )
                })}
                <MenuItem
                    onClick={() => {
                        localStorage.removeItem('loggedUser')
                        document.location.reload(navigate("/"))
                    }}
                    style={{ fontSize: '18px', color: '#636578', marginTop: '5%', marginLeft: '5%', marginBottom: '2%', borderRadius: '5px' }}
                >
                    <Box display={'inline-flex'} alignItems={'center'}>
                        <IoLogOutOutline size={18} style={{ marginRight: '10px' }} />
                        <Typography>Logout</Typography>
                    </Box>
                </MenuItem>
            </Menu>
        </Sidebar>
    )
}

export const AdminSideBarView = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const pathname = location.pathname;

    const adminMenu = [
        {
            title: 'Dashboard',
            url: '/admin/dashboard',
            icon: <IoHomeOutline size={18} style={{ marginRight: '10px', color: pathname === "/admin/dashboard" && Colors.white }} />
        },
        {
            title: 'Manage Customers',
            url: '/admin/userbalance',
            icon: <FaRegUser size={18} style={{ marginRight: '10px', color: pathname === "/admin/userbalance" && Colors.white }} />
        },
        {
            title: 'Running Bids',
            url: '/admin/bid',
            icon: <IoHomeOutline size={18} style={{ marginRight: '10px', color: pathname === "/admin/bid" && Colors.white }} />
        },
        {
            title: 'In Transit',
            url: '/admin/transit',
            icon: <RiAuctionLine size={18} style={{ marginRight: '10px', color: pathname === "/admin/transit" && Colors.white }} />
        },
        {
            title: 'Settings',
            url: '',
            icon: <IoSettingsOutline size={18} style={{ marginRight: '10px', color: pathname === "/admin/adminsettings" && Colors.white }} />
        },


        // {
        //     title: 'Invoices',
        //     url: '/admin/invoice',
        //     icon: <IoDocumentTextOutline size={18} style={{ marginRight: '10px', color: pathname === "/admin/invoice" && Colors.white }} />
        // },
        // {
        //     title: 'Status Report',
        //     url: '',
        //     icon: <IoDocumentsOutline size={18} style={{ marginRight: '10px', color: pathname === "/admin/adminstatusreport" && Colors.white }} />
        // },

        // {
        //     title: 'Company',
        //     url: '',
        //     icon: <BsBuildings size={18} style={{ marginRight: '10px', color: pathname === "/admin/admincompany" && Colors.white }} />
        // },

    ]

    const [collapsed, setCollapsed] = useState(true);

    const handleMouseEnter = () => {
        setCollapsed(false);
    };

    const handleMouseLeave = () => {
        setCollapsed(true);
    };

    // const isMobile = useMediaQuery({ maxWidth: 900 });
    return (
        <div>
            <Sidebar collapsed={collapsed} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} collapsedWidth={"70px"}
            >
                {/* <Sidebar collapsed={isMobile} collapsedWidth={"70px"} > */}
                <Menu
                    sx={{ backgroundColor: 'white', border: 'none' }}
                    menuItemStyles={{
                        button: ({ level, active, disabled }) => {
                            if (level === 0)
                                return {
                                    color: disabled ? Colors.white : '#d359ff',
                                    backgroundColor: active ? Colors.Primary : '#EEEEF1',
                                };
                        },
                    }}
                >
                    {(adminMenu).map((item, index) => {
                        return (
                            <MenuItem
                                key={index}
                                style={{ fontSize: '18px', color: '#636578', marginTop: '5%', marginLeft: '5%', marginBottom: '2%', borderRadius: '5px', backgroundColor: pathname === item.url && Colors.Primary }}
                                component={<Link to={item.url} />}
                            >
                                <Box display={'inline-flex'} alignItems={'center'} >
                                    {item.icon}
                                    <Typography sx={{ color: pathname === item.url && "white" }}>{item.title}</Typography>
                                </Box>
                            </MenuItem>
                        )
                    })}
                    <MenuItem
                        onClick={() => {
                            localStorage.removeItem('loggedUser')
                            document.location.reload(navigate("/"))
                        }}
                        style={{ fontSize: '18px', color: '#636578', marginTop: '5%', marginLeft: '5%', marginBottom: '2%', borderRadius: '5px' }}
                    >
                        <Box display={'inline-flex'} alignItems={'center'}>
                            <IoLogOutOutline size={18} style={{ marginRight: '10px' }} />
                            <Typography>Logout</Typography>
                        </Box>
                    </MenuItem>
                </Menu>
            </Sidebar>
        </div>
    )
}
