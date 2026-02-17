import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Grid, Box, Button, LinearProgress, Typography, Tabs, Tab } from '@mui/material';
import {
    DataGrid,
    GridToolbarQuickFilter,
    GridToolbarContainer,
} from '@mui/x-data-grid';
import { commaSeparated, DateDifference } from '../constants/GlobalConstants';

// Icons
import { BsFillTriangleFill } from "react-icons/bs";
import { TbTriangleInvertedFilled } from "react-icons/tb";

// Api
import { GetUserBidList } from "../apis/AuctionApis"

import { CarDetailFunc } from "./CarDetail"

import moment from "moment"

//  Toast
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { FiRefreshCcw } from "react-icons/fi";

function UserBid() {
    const [open, setOpen] = useState(false);
    const [bidData, setBidData] = useState([]);
    const [urlArray, setUrlArray] = useState([]);
    const [detail, setDetail] = useState({});
    const [highestBid, setHighestBid] = useState({});
    const [userBid, setUserBid] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [bidStatus, setBidStatus] = useState(false);
    const [value, setValue] = useState(0);
    const [dateChange, setDateChange] = useState(moment().format("YYYY-MM-DD"));

    //  Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const [pageSize, setPageSize] = useState(10);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const dateChangeRef = useRef(dateChange);

    function CustomToolbar() {
        return (
            <GridToolbarContainer>
                <FiRefreshCcw style={{ fontSize: "20px", cursor: "pointer", paddingRight: "15px" }} onClick={() => allBids()} />
                <GridToolbarQuickFilter />
            </GridToolbarContainer>
        );
    }

    const allBids = useCallback(() => {
        (async () => {
            setIsLoading(true)
            const query = "?date=" + dateChangeRef.current + "&page=" + currentPage + "&limit=" + pageSize;
            const response = await GetUserBidList(query);
            setTotalRecords(response.data.totalRecords);
            setBidData(response.data.result)
            setIsLoading(false)
        })();
    }, [currentPage, pageSize, dateChange]);

    useEffect(() => {
        allBids();
    }, [allBids]);

    useEffect(() => {
        const intervalId = setInterval(() => {
            allBids();
        }, 10000);

        return () => clearInterval(intervalId);
    }, [allBids]);

    const handleTabClick = (newDate) => {
        setDateChange(newDate);
        dateChangeRef.current = newDate;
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
            allBids();
            setBidStatus(false)
        }
    }, [bidStatus, allBids]);

    const getRowId = (bidData) => bidData.auction.ID;

    const columns = [
        {
            field: 'MARKA_NAME',
            headerName: 'Car Name',
            width: 220,
            valueGetter: ({ row }) => {
                return row?.auction.MARKA_NAME + ' ' + row?.auction.MODEL_NAME + ' ' + row?.auction.YEAR ?? "";
            },
        },
        {
            field: 'LOT',
            headerName: 'Lot No',
            width: 100,
            valueGetter: ({ row }) => {
                return row?.auction.LOT ?? "";
            },
        },
        {
            field: 'AUCTION',
            headerName: 'Auction',
            width: 150,
            valueGetter: ({ row }) => {
                return row?.auction.AUCTION ?? "";
            },
        },
        // {
        //     field: 'AUCTION_DATE',
        //     headerName: 'Auction Date',
        //     width: 100,
        //     valueGetter: ({ row }) => {
        //         return moment(row?.auction.AUCTION_DATE).format("DD MMM, YYYY hh:mm A") ?? "";
        //     },
        // },
        {
            field: 'START',
            headerName: 'Start Price',
            width: 110,
            valueGetter: ({ row }) => {
                return commaSeparated(row?.auction.START) ?? "";
            },
        },
        {
            field: 'AVG_PRICE',
            headerName: 'Avg. Price',
            width: 110,
            valueGetter: ({ row }) => {
                return commaSeparated(row?.auction.AVG_PRICE) ?? "";
            },
        },
        {
            field: 'FINISH',
            headerName: 'End. Price',
            width: 110,
            valueGetter: ({ row }) => {
                return commaSeparated(row?.auction.FINISH) ?? "";
            },
        },
        {
            field: 'amount',
            headerName: 'User Bid',
            width: 150,
            renderCell: ({ row }) => {
                let AmountStatus = false;
                if (row.highestBid && row.userBid) {
                    if (row.highestBid?.userId?._id === row.userBid?.userId) {
                        if (row.userBid.amount >= row.highestBid.amount) {
                            AmountStatus = true
                        }
                        else {
                            AmountStatus = false
                        }
                    }
                }
                return (
                    <Box sx={{
                        background: AmountStatus ? " #C9F7EA" : "#F7C9CD",
                        padding: "7px",
                        borderRadius: "7px",
                        textAlign: "center",
                        width: "85%",
                        margin: "0 auto",
                        fontWeight: "bold"
                    }}>
                        {AmountStatus ? (
                            <BsFillTriangleFill size={12} />
                        ) : (
                            <TbTriangleInvertedFilled size={12} />
                        )}
                        <span style={{ paddingLeft: "5px" }}>
                            {commaSeparated(row?.userBid.amount)}
                        </span>
                    </Box>
                );
            },
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 100,
            renderCell: ({ row }) => {
                return (
                    <>
                        {row.auction?.status === 'Pending' && (
                            <Typography sx={{ cursor: 'pointer', fontSize: '12px', backgroundColor: 'rgba(253, 181, 40, 0.2)', py: 0.2, px: 1, borderRadius: '5px', color: '#FDB528' }}>
                                Pending
                            </Typography>
                        )}
                        {row.auction?.status === 'Active' && (
                            <Typography sx={{ cursor: 'pointer', fontSize: '12px', backgroundColor: 'rgba(103, 187, 47, 0.2)', py: 0.2, px: 1, borderRadius: '5px', color: '#67BB2F' }}>
                                Active
                            </Typography>
                        )}
                        {row.auction?.status === "InProgress" && (
                            <Typography sx={{ cursor: 'pointer', fontSize: '12px', backgroundColor: '#D5EBFE', py: 0.2, px: 1, borderRadius: '5px', color: '#56AEF7' }}>
                                In Biding
                            </Typography>
                        )}
                    </>
                );
            },
        },
        {
            field: 'action',
            headerName: 'Action',
            flex: 1,
            renderCell: ({ row }) => {
                const statusVal = DateDifference(row?.auction.AUCTION_DATE)
                return (
                    <>
                        {statusVal && (
                            <Button variant="contained"
                                sx={{
                                    background: "#000",
                                    '&:hover': {
                                        background: "#000",
                                    },
                                }}
                                onClick={() => {
                                    const urlString = row?.auction.IMAGES;
                                    const urlParts = urlString.split('#');
                                    const urlRegex = /(https?:\/\/[^\s]+)/g;
                                    const urls = urlParts.flatMap(part => part.match(urlRegex));

                                    if (urls) {
                                        setUrlArray(urls);
                                    }
                                    setHighestBid(row?.highestBid)
                                    setUserBid(row?.userBid)
                                    setDetail(row?.auction)
                                    setOpen(true)
                                }}
                            >
                                Update
                            </Button>
                        )}
                    </>
                );
            },
        },
    ];

    const handlePageChange = (params) => {
        setCurrentPage(params + 1);
    };

    const handlePageSizeChange = (params) => {
        setPageSize(params);
    };

    return (
        <>
            <Grid container>
                <Grid item xs={12} sm={12} md={12}>
                    <Grid container justifyContent={'center'}>
                        <Grid item xs={12} sm={8} md={4}>
                            <Tabs
                                value={value}
                                onChange={handleChange}
                                variant="fullWidth"
                                aria-label="full width tabs example"
                            >
                                <Tab label={moment().format('dddd')} sx={{ textTransform: "capitalize" }}
                                    onClick={() => handleTabClick(moment().format('YYYY-MM-DD'))}
                                />
                                <Tab label={moment().add(1, 'days').format('dddd')} sx={{ textTransform: "capitalize" }}
                                    onClick={() => handleTabClick(moment().add(1, 'days').format('YYYY-MM-DD'))}
                                />
                                <Tab label={moment().add(2, 'days').format('dddd')} sx={{ textTransform: "capitalize" }}
                                    onClick={() => handleTabClick(moment().add(2, 'days').format('YYYY-MM-DD'))}
                                />
                            </Tabs>
                        </Grid>
                    </Grid>
                </Grid>
                <Grid item xs={12} sm={12} md={12} boxShadow={1}>
                    <Box sx={{ height: 600, width: '100%', overflowX: 'auto' }}>
                        <DataGrid
                            rows={bidData}
                            columns={columns.map((column) => ({
                                ...column,
                                cellClassName: 'custom-cell-class',
                            }))}
                            pagination
                            pageSize={pageSize}
                            rowsPerPageOptions={[10, 25, 50]}
                            rowCount={totalRecords}
                            paginationMode="server"
                            onPageChange={handlePageChange}
                            onPageSizeChange={handlePageSizeChange}
                            getRowHeight={() => 'auto'}
                            slots={{
                                loadingOverlay: LinearProgress,
                                toolbar: CustomToolbar,
                            }}
                            loading={isLoading}
                            slotProps={{
                                toolbar: {
                                    showQuickFilter: true,
                                },
                            }}
                            getRowId={getRowId}
                        />
                    </Box>
                </Grid>
            </Grid>
            {(open && urlArray.length > 0 && detail) && (
                <CarDetailFunc detail={detail} open={open} setOpen={setOpen} urlArray={urlArray} navigation="userbidPage" highestBid={highestBid} userBid={userBid} setBidStatus={setBidStatus} />
            )}
            <ToastContainer />
        </>
    )
}

export default UserBid