import React, { useEffect, useState } from 'react'

import { Avatar, Grid, LinearProgress, Typography, Box } from '@mui/material';
import { DataGrid, GridToolbarContainer, GridToolbarQuickFilter } from '@mui/x-data-grid';

import { appImages } from '../../assets/images';
import { getAllAdminDashboardData } from '../../apis';

// Chart
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line, ResponsiveContainer
} from 'recharts';

// components
import { commaSeparated } from '../../constants/GlobalConstants';
import { Colors } from '../../constants/colors';
import { FaMinus, FaPlus } from 'react-icons/fa';

function CustomToolbar() {
    return (
        <GridToolbarContainer>
            <GridToolbarQuickFilter />
        </GridToolbarContainer>
    );
}

function AdminDashboard() {
    const [data, setData] = useState()
    const [chartData, setChartData] = useState()
    const [monthWiseChart, setMonthWiseChart] = useState()
    const [tableData, setTableData] = useState()
    const [lastWeekUsers, setLastWeekUsers] = useState()
    const [isLoading, setIsLoading] = useState()

    useEffect(() => {
        handleAllAdminDashboardData()
    }, [])

    const handleAllAdminDashboardData = async () => {
        setIsLoading(true)
        try {
            const res = await getAllAdminDashboardData()
            setData(res?.data)
            const chartData = [{
                name: 'Arrived',
                amount: res?.data?.transit?.dataOfActuionArrived,
            },
            {
                name: 'Cancelled',
                amount: res?.data?.transit?.dataOfActuionCancelled,
            },
            {
                name: 'En Route',
                amount: res?.data?.transit?.dataOfActuionEnRoute,
            }]
            setChartData(chartData)
            let entries = Object.entries(res.data?.lastMonthSales);
            let data = entries.map(([key, val]) => ({
                name: key,
                amount: val,
            }));
            setMonthWiseChart(data)
            let lastWeekEntries = Object.entries(res.data?.lastWeekUsers);
            let lastWeekData = lastWeekEntries.map(([key, val]) => ({
                name: key,
                amount: val,
            }));
            setLastWeekUsers(lastWeekData)
            setTableData(res?.data?.lastWeekTransactions.map((item) => {
                return {
                    id: item?.userID?._id,
                    fullName: item?.userID?.FirstName + ' ' + item?.userID?.LastName,
                    txnDetail: item?.transactionDetail,
                    type: item?.type,
                    txnAmount: commaSeparated(item.amount)
                }
            }))
            setIsLoading(false)
        } catch (error) {
            setIsLoading(false)
        }
    }

    const columns = [
        // { field: 'id', headerName: 'ID', width: 90 },
        {
            field: 'type',
            headerName: 'Type',
            sortable: false,
            // flex: 1,
            width: 100,
            renderCell: (params) => (
                <Box display={'flex'} gap={2} alignItems={'center'}>
                    {params?.row?.type !== "OUT" ?
                        <Box sx={{ backgroundColor: '#39B34A', p: 2, justifyContent: 'center', display: 'flex', alignItems: 'center', borderRadius: '5px' }}>
                            <FaPlus color='white' />
                        </Box>
                        :
                        <Box sx={{ backgroundColor: Colors.Primary, p: 2, justifyContent: 'center', display: 'flex', alignItems: 'center', borderRadius: '5px' }}>
                            <FaMinus color='white' />
                        </Box>

                    }
                </Box>
            ),
        },
        {
            field: 'fullName',
            headerName: 'User',
            // flex: 1,
            width: 200,
            editable: false,
            renderCell: (params) => (
                <Box display={'flex'} gap={2} alignItems={'center'}>
                    {params?.row?.fullName}
                </Box>
            ),
        },
        {
            field: 'txnDetail',
            headerName: 'TXN Detail',
            width: 220,
            editable: false,
        },
        {
            field: 'txnAmount',
            headerName: 'TXN Amount',
            sortable: false,
            // flex: 1,
            width: 150,
            renderCell: (params) => (
                <Box display={'flex'} gap={2} alignItems={'center'} width={100} justifyContent={'right'}>
                    {params.row.txnAmount}
                </Box>
            ),

        },
    ];

    return (
        <div>
            <Grid container md={12} mt={{ xs: 7, md: 0 }} mb={{ xs: 0, md: 1 }} >
                <Grid item xs={12} sm={11} md={12}>
                    <Grid container md={12} gap={2} marginTop={2} justifyContent={{ xs: 'center' }} >
                        <Grid item xs={11} md={3.6} sx={{ boxShadow: 1, borderRadius: '5px', p: 2 }}  >
                            <Box>
                                <Typography sx={{ fontSize: 18 }}>Sales Overview</Typography>
                                <Box marginTop={3} display={'flex'} justifyContent={'space-between'}>
                                    <Box display={'flex'} >
                                        <Avatar variant='square' src={appImages.members} />
                                        <Box marginLeft={'5px'}>
                                            <Typography sx={{ fontSize: 16 }}>{data?.getAllNewCustomers}</Typography>
                                            <Typography sx={{ fontSize: 12 }}>All Customers</Typography>
                                        </Box>
                                    </Box>
                                    <Box display={'flex'} >
                                        <Avatar variant='square' src={appImages.profit} />
                                        <Box marginLeft={'5px'}>
                                            <Box display={'flex'} alignItems={'center'}>
                                                <Typography sx={{ fontSize: 16 }}>{commaSeparated(data?.totalSale)}</Typography>
                                            </Box>
                                            <Typography sx={{ fontSize: 12 }}>Total Sale</Typography>
                                        </Box>
                                    </Box>
                                </Box>
                                <Box display={'flex'} marginTop={4} >
                                    <Avatar variant='square' src={appImages.tansaction} />
                                    <Box marginLeft={'5px'}>
                                        <Typography sx={{ fontSize: 16 }}>{commaSeparated(data?.getAllTansactionAmontData)}</Typography>
                                        <Typography sx={{ fontSize: 12 }}>All Transactions</Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item xs={11} md={3.6} sx={{ boxShadow: 1, borderRadius: '5px', p: 2 }} >
                            <Box>
                                <Typography sx={{ fontSize: 18, mb: 1 }}>Sales This Month</Typography>
                            </Box>
                            <ResponsiveContainer width="100%" height={150}>
                                <LineChart
                                    width={500}
                                    height={150}
                                    data={monthWiseChart}
                                    syncId="anyId"
                                    margin={{
                                        top: 10,
                                        right: 30,
                                        left: 0,
                                        bottom: 0,
                                    }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" style={{ fontSize: '12px' }} />
                                    <YAxis style={{ fontSize: '12px' }} />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="amount" stroke={Colors.Primary} fill={Colors.Primary} />
                                </LineChart>
                            </ResponsiveContainer>
                        </Grid>
                        <Grid item xs={11} md={3.6} sx={{ boxShadow: 1, borderRadius: '5px', p: 2 }} >
                            <Box>
                                <Typography sx={{ fontSize: 18 }}>Last Week Visitors</Typography>
                            </Box>
                            <ResponsiveContainer width="100%" height={150}>
                                <AreaChart
                                    width={500}
                                    height={150}
                                    data={lastWeekUsers}
                                    syncId="weekId"
                                    margin={{
                                        top: 10,
                                        right: 30,
                                        left: 0,
                                        bottom: 0,
                                    }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" style={{ fontSize: '12px' }} />
                                    <YAxis style={{ fontSize: '12px' }} />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="amount" stroke={Colors.Primary} fill={Colors.Primary} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </Grid>
                    </Grid>

                    <Grid container marginTop={2} gap={2} justifyContent={'center'}>
                        <Grid item xs={11} md={8}>
                            <Box sx={{ height: '400px', width: '100%' }}>
                                <DataGrid
                                    rows={tableData || []}
                                    // columns={columns}
                                    columns={columns.map((column) => ({
                                        ...column,
                                        cellClassName: 'custom-cell-class',
                                    }))}
                                    initialState={{
                                        pagination: {
                                            paginationModel: {
                                                pageSize: 20,
                                            },
                                        },
                                    }}
                                    loading={isLoading}
                                    slots={{
                                        loadingOverlay: LinearProgress,
                                        toolbar: CustomToolbar,
                                    }}
                                    pageSizeOptions={[20]}
                                    // checkboxSelection
                                    disableRowSelectionOnClick
                                />
                            </Box>
                        </Grid>
                        <Grid item xs={11} md={3} sx={{ boxShadow: 1, borderRadius: '5px', p: 2 }} >
                            <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} >
                                <Typography sx={{ fontSize: 18, mb: 3 }}>Total Transits</Typography>
                            </Box>
                            <BarChart width={300} height={300} data={chartData && chartData}>
                                <XAxis dataKey="name" style={{ fontSize: '12px' }} />
                                <YAxis style={{ fontSize: '12px' }} />
                                <CartesianGrid strokeDasharray="3 3" />
                                <Tooltip />
                                <Bar dataKey="amount" fill={Colors.Primary} />
                            </BarChart>
                        </Grid>
                    </Grid>
                </Grid>

            </Grid>

        </div>
    )
}

export default AdminDashboard