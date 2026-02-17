import React, { useEffect, useState } from 'react'
import { Link, useParams } from "react-router-dom";
import { Colors } from '../constants/colors';
import { commaSeparated, allPrice, DateDifference } from '../constants/GlobalConstants';
import {
    Grid, Box, Breadcrumbs, Typography, Card, CardHeader, Divider, List, ListItem, Button, Autocomplete, TextField, Modal, FormControl, CircularProgress
} from '@mui/material';

// icon
import { RxCross2 } from "react-icons/rx";
import { BsFillTriangleFill } from "react-icons/bs";
import { TbTriangleInvertedFilled } from "react-icons/tb";

import { useFormik } from "formik";
import * as yup from "yup";

// Component 
import ThumbnailSlider from "../components/ThumbnailSlider";

// Api
import { CreateUserBid, GetCarDetail } from "../apis/AuctionApis"

import moment from 'moment';

//  Toast
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

//  Redux
import { useSelector } from "react-redux";

const headerTypo = {
    fontSize: "1rem",
    fontWeight: 500,
}

const ListItemStyle = {
    color: Colors.lightgray,
    borderBottom: "1px solid #f3f3f3",
}

const modalstyle = {
    width: {
        lg: "60%",
        md: "60%",
        sm: "87%",
        xs: "87%"
    },
    p: {
        lg: 3.5,
        md: 3.5,
        sm: 1.5,
        xs: 1.5
    },
    height: {
        lg: 500,
        md: 500,
        sm: 550,
        xs: 550,
    },
    overflowY: "auto",
    margin: "2rem auto 0",
    bgcolor: 'white',
    border: 'white',
    boxShadow: 24,
    borderRadius: '10px'
};

export const CarDetail = () => {
    const { code } = useParams();
    const [urlArray, setUrlArray] = useState([]);
    const [detail, setDetail] = useState({});
    const [open, setOpen] = useState(false);
    const [show, setShow] = useState(false)
    const [bidStatus, setBidStatus] = useState(false);

    useEffect(() => {
        if (code) {
            getDetail(code)
        }
    }, [code]);

    const getDetail = async (id) => {
        const response = await GetCarDetail(id);
        const data = response.data[0]

        const val = DateDifference(data.AUCTION_DATE);
        setShow(val)

        setDetail(data)
        const urlString = data.IMAGES;
        const urlParts = urlString.split('#');
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        const urls = urlParts.flatMap(part => part.match(urlRegex));

        if (urls) {
            setUrlArray(urls);
        }
    };

    useEffect(() => {
        if (bidStatus) {
            toast.success('Your bid has been submitted successfully', {
                position: 'top-right',
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: 'light',
            });
            setBidStatus(false)
        }
    }, [bidStatus]);

    return (
        <>
            <Grid container>
                <Grid item xs={12} sm={12} md={12}>
                    <Box sx={{ boxShadow: 1, borderRadius: '5px', p: 1 }}>
                        <Grid container>
                            <Grid item xs={12} sm={12} md={6}>
                                <Breadcrumbs aria-label="breadcrumb" color="#000" pt={1}>
                                    <Link underline="hover" to="/user/auction" style={{ color: Colors.Primary }}>
                                        HSM
                                    </Link>
                                    <Typography>{detail.MARKA_NAME} {detail.MODEL_NAME} {detail.AUCTION} {detail.YEAR}</Typography>
                                </Breadcrumbs>
                            </Grid>
                            <Grid item xs={12} sm={12} md={3}>
                                <Typography sx={{ color: Colors.Primary }} pt={1}>{commaSeparated(detail.FINISH)}</Typography>
                            </Grid>
                            <Grid item xs={12} sm={12} md={3}>
                                {show ? (
                                    <Button variant="contained"
                                        sx={{
                                            background: "#000",
                                            '&:hover': {
                                                background: "#000",
                                            },
                                        }}
                                        onClick={() => setOpen(true)}
                                    >
                                        Bid Now
                                    </Button>
                                ) : (
                                    <Typography pt={1}>Bidding time of this car is over</Typography>
                                )}
                            </Grid>
                        </Grid>
                    </Box>
                </Grid>
                <Grid container marginTop={'15px'}>
                    <Grid item xs={12} sm={12} md={4}>
                        <ThumbnailSlider imageData={urlArray} />
                    </Grid>
                    <Grid item xs={12} sm={12} md={4}>
                        <Box sx={{
                            width: {
                                md: "90%",
                                sm: "100%",
                                xs: "100%"
                            }, margin: "0 auto"
                        }}>
                            <Card>
                                <CardHeader
                                    sx={{
                                        px: 2,
                                        py: 1,
                                        background: Colors.gray
                                    }}
                                    title={<Typography style={headerTypo}>Car Detail</Typography>}
                                />
                                <Divider />
                                <List
                                    w-full="true"
                                    dense
                                    component="div"
                                    role="list"
                                >
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Lot No</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.LOT}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Auction</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.AUCTION}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Auction Type</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.AUCTION_TYPE}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Auction Date</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{moment(detail.AUCTION_DATE).format("DD MMM, YYYY hh:mm A")}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Make</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.MARKA_NAME}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Model</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.MODEL_NAME}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Year</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.YEAR}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Town</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.TOWN}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Engine</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.ENG_V}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>PW</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.PW}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>KUZOV</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.KUZOV}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                </List>
                            </Card>
                        </Box>
                    </Grid>
                    <Grid item xs={12} sm={12} md={4}>
                        <Box sx={{
                            width: {
                                md: "90%",
                                sm: "100%",
                                xs: "100%"
                            }, margin: "0 auto"
                        }}>
                            <Card>
                                {/* <CardHeader
                                        sx={{
                                            px: 2,
                                            py: 1,
                                            background: Colors.gray
                                        }}
                                        title={<Typography style={headerTypo}>Detail</Typography>}
                                    /> */}
                                <Divider />
                                <List
                                    w-full="true"
                                    dense
                                    component="div"
                                    role="list"
                                >
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Color</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.COLOR}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>KPP</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.KPP}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>KPP Type</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.KPP_TYPE}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>PRIV</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.PRIV}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Mileage</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.MILEAGE}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Equipment</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.EQUIP}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Rate</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.RATE}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Status</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.STATUS}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Serial</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{detail.SERIAL}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Start Price</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{commaSeparated(detail.START)}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>Avg. Price</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{commaSeparated(detail.AVG_PRICE)}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                    <ListItem
                                        role="listitem"
                                        sx={ListItemStyle}
                                    >
                                        <Grid container>
                                            <Grid item xs={4.5} sm={4.5} md={4.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 300 }}>End Price</Typography>
                                            </Grid>
                                            <Grid item xs={7.5} sm={7.5} md={7.5}>
                                                <Typography sx={{ fontSize: "14px", fontWeight: 700 }}>{commaSeparated(detail.FINISH)}</Typography>
                                            </Grid>
                                        </Grid>
                                    </ListItem>
                                </List>
                            </Card>
                        </Box>
                    </Grid>
                </Grid>
            </Grid>
            {open && (
                <CarDetailFunc detail={detail} open={open} setOpen={setOpen} urlArray={urlArray} state={code} setBidStatus={setBidStatus} />
            )}
            <ToastContainer />
        </>
    )
}

export const CarDetailFunc = (props) => {
    console.log("🚀 ~ file: CarDetail.jsx:522 ~ CarDetailFunc ~ props:", props)
    const { loggedUserInfo } = useSelector((state) => state.auth);
    const [loading, setLoading] = useState(false)
    const [amountStatus, setAmountStatus] = useState(false)

    useEffect(() => {
        if (props.highestBid && props.userBid) {
            if (props.highestBid?.userId?._id === props.userBid?.userId) {
                if (props.userBid.amount >= props.highestBid.amount) {
                    setAmountStatus(true)
                }
                else {
                    setAmountStatus(false)
                }
            }
            formik.setFieldValue("bidAmount", props.userBid.amount);
        }
    }, [props.highestBid, props.userBid]);

    const formik = useFormik({
        initialValues: {
            auctionId: "",
            bidAmount: "",
        },
        validationSchema: yup.object({
            auctionId: yup.string(),
            bidAmount: yup.string().required("This field is required"),
        }),
        onSubmit: (values) => {
            if (Number(values.bidAmount) > Number(loggedUserInfo?.balance)) {
                toast.error('You cannot bid this car because of low balance', {
                    position: 'top-right',
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: 'light',
                });
                return;
            }

            values.auctionId = props.detail.ID;
            (async () => {
                setLoading(true)
                try {
                    await CreateUserBid(values);
                    props.setBidStatus(true)
                    props.setOpen(false)
                    setLoading(false)
                } catch (error) {
                    setLoading(false)
                }
            })();
        },
    });

    return (
        <>
            <Modal
                open={props.open}
                onClose={() => props.setOpen(false)}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >

                <Box sx={modalstyle}>
                    <Box sx={{ width: '100%', marginBottom: "10px", textAlign: '-webkit-right', alignItems: 'flex-end' }}>
                        <RxCross2 onClick={() => props.setOpen(false)} style={{ cursor: 'pointer', alignSelf: { xs: 'flex-end' } }} />
                    </Box>

                    <Grid container gap={2} justifyContent={'center'} alignItems={'center'}>
                        <Grid item md={5.8} sm={12} xs={12}>
                            <ThumbnailSlider imageData={props.urlArray} />
                        </Grid>
                        {props.adminNavigation ? (
                            <Grid item xs={12} md={5.8}>
                                <Box sx={{ overflowX: 'hidden', maxHeight: 420, overflowY: 'scroll' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Auction</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{props.detail.AUCTION}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Auction Date</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{moment(props.detail.AUCTION_DATE).format('DD/MM/YYYY')}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Year</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{props.detail.YEAR}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Marka</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{props.detail.MARKA_NAME}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Model</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{props.detail.MODEL_NAME}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Engine_V</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{props.detail.ENG_V}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Equip</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{props.detail.EQUIP}</Typography>
                                    </Box>
                                    <Divider />

                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Grade</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{props.detail.GRADE}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Rate</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{props.detail.RATE}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Milage</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{props.detail.MILEAGE} KM</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Status</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{props.detail.status}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Market Value</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Average Price</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{commaSeparated(props.detail.AVG_PRICE)}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >Start Price</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{commaSeparated(props.detail.START)}</Typography>
                                    </Box>
                                    <Divider />
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                        <Typography sx={{ fontSize: '12px' }} >End Price</Typography>
                                        <Typography sx={{ fontSize: '12px' }} >{commaSeparated(props.detail.FINISH)}</Typography>
                                    </Box>
                                    <Divider />
                                </Box>
                            </Grid>
                        ) :
                            (
                                <Grid item md={5.8} sm={12} xs={12}>
                                    <Box>
                                        {!props.adminNavigation &&
                                            <Grid container gap={2} mt={{ xs: 0, md: 1.5 }} justifyContent={'center'} alignItems={'center'}  >
                                                <Box sx={{ display: 'flex' }} >
                                                    {props.navigation === "userbidPage" && (
                                                        // <Grid item md={1} xs={3} sm={6} mb={1}>
                                                        <Box
                                                            id="basic-button"
                                                            aria-haspopup="true"
                                                            sx={{
                                                                marginTop: '15px',
                                                                cursor: 'pointer',
                                                                backgroundColor: amountStatus ? "green" : Colors.Primary, '&:hover': {
                                                                    backgroundColor: amountStatus ? "green" : Colors.Primary,
                                                                },
                                                                width: { xs: '35px', md: '25px', lg: '25px' },
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                                textTransform: 'capitalize',
                                                                marginRight: '5px',
                                                                borderRadius: '5px'
                                                            }}
                                                        >
                                                            <Typography fontSize={'12px'} fontFamily={"Roboto"} color={'white'} >{amountStatus ? <BsFillTriangleFill /> : <TbTriangleInvertedFilled />}</Typography>
                                                        </Box>
                                                        // </Grid>
                                                    )}
                                                    {/* <Grid item md={6} xs={12} sm={6}> */}
                                                    <form onSubmit={formik.handleSubmit}>
                                                        <Box sx={{ display: 'flex' }}>
                                                            <FormControl className="w-full" sx={{ width: { xs: 'auto' } }} >
                                                                <Autocomplete
                                                                    size="small"
                                                                    options={allPrice}
                                                                    disableClearable
                                                                    sx={{ width: { lg: "20vw", md: "20vw", sm: "28vw", xs: "54vw" } }}
                                                                    getOptionLabel={(option) => option.label}
                                                                    value={allPrice.find((option) => option.value === String(formik.values.bidAmount)) || null}
                                                                    onChange={(e, data) => {
                                                                        formik.setFieldValue("bidAmount", data?.value || '');
                                                                    }}
                                                                    renderInput={(params) => (
                                                                        <TextField
                                                                            {...params}
                                                                            variant="standard"
                                                                            label="Bid Amount"
                                                                        />
                                                                    )}
                                                                    ListboxProps={
                                                                        {
                                                                            style: {
                                                                                maxHeight: '150px',
                                                                            }
                                                                        }
                                                                    }
                                                                />
                                                                {formik.touched.bidAmount && formik.errors.bidAmount ? (
                                                                    <div style={{ color: Colors.Primary }}>{formik.errors.bidAmount}</div>
                                                                ) : null}
                                                            </FormControl>

                                                            <Button
                                                                id="basic-button"
                                                                aria-haspopup="true"
                                                                sx={{
                                                                    marginTop: '15px',
                                                                    backgroundColor: loading ? 'white' : Colors.Primary, '&:hover': {
                                                                        backgroundColor: loading ? 'white' : Colors.Primary,
                                                                    },
                                                                    textTransform: 'capitalize',
                                                                    width: { xs: '100px' }
                                                                }}
                                                                type='submit'
                                                            >
                                                                {loading ? <CircularProgress size={12} color={'warning'} /> : <Typography fontSize={'12px'} fontFamily={"Roboto"} color={'white'} >Upgrade Bid</Typography>}
                                                            </Button>
                                                        </Box>
                                                    </form>
                                                </Box>
                                            </Grid>
                                        }
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >ID</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{props.detail.ID}</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >Location</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{props.detail.TOWN}</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >Date</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{moment(props.detail.AUCTION_DATE).format("DD MMM, YYYY hh:mm A")}</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >Information</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >Maker</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{props.detail.MARKA_NAME}</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >Model</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{props.detail.MODEL_NAME}</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >GRADE</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{props.detail.GRADE}</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >Year</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{props.detail.YEAR}</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >CC</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{props.detail.ENG_V}</Typography>
                                        </Box>
                                        <Divider />

                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >Mileage</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{props.detail.MILEAGE + '( Km )'}</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >Start Price</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{commaSeparated(props.detail.START)}</Typography>
                                        </Box>
                                        <Divider />
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', my: 1, width: '98%' }}>
                                            <Typography sx={{ fontSize: '12px' }} >Avg. Price</Typography>
                                            <Typography sx={{ fontSize: '12px' }} >{commaSeparated(props.detail.AVG_PRICE)}</Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                            )
                        }

                    </Grid>
                </Box>
            </Modal>
            <ToastContainer />
        </>
    );
}