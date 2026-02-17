import React, { useEffect, useState } from 'react'
import { Grid, Typography, Box, Stack } from '@mui/material';
import { Link } from "react-router-dom";
import { DataGrid } from '@mui/x-data-grid';
import { Colors } from '../constants/colors';
import moment from 'moment';

import { commaSeparated, OnlycommaSeparated } from '../constants/GlobalConstants';

function AuctionTable(props) {
    const [data, setData] = useState([]);

    useEffect(() => {
        setData(props.data || []);
    }, [props.data]);

    const getRowId = (data) => data.ID;

    const columns = [
        {
            field: 'IMAGES',
            headerName: 'Photos',
            width: 180,
            renderCell: ({ row }) => {
                const urlString = row.IMAGES;
                const urlParts = urlString.split('#');
                const urlRegex = /(https?:\/\/[^\s]+)/g;
                const urls = urlParts.flatMap(part => part.match(urlRegex));
                return (
                    <Stack direction="row" spacing={1}>
                        {urls.map((value, index) => {
                            return <img key={index} src={value} alt={value} width="70px" height="60px" />;
                        })}
                    </Stack>
                );
            },
        },
        {
            field: 'LOT',
            headerName: 'Lot No',
            width: 80,
            renderCell: ({ row }) => {
                return (
                    <Link
                        to={{
                            pathname: "/user/car-detail/" + row.ID,
                        }}
                        target="_blank"
                        style={{
                            cursor: "pointer",
                            color: Colors.Primary,
                            textDecoration: "underline",
                            fontWeight: 600,
                        }}
                    >
                        {row.LOT}
                    </Link>
                );
            },
        },
        {
            field: 'AUCTION',
            headerName: 'Auction',
            width: 100,
        },
        {
            field: 'AUCTION_DATE',
            headerName: 'Auction Date',
            width: 130,
            valueGetter: (params) => {
                return moment(params.row?.AUCTION_DATE).format('MMM, DD hh:mm A') ?? "";
            },
        },
        {
            field: 'YEAR',
            headerName: 'Year',
            width: 70,
        },
        {
            field: 'MARKA_NAME',
            headerName: 'Make',
            width: 120,
        },
        {
            field: 'MODEL_NAME',
            headerName: 'Model',
            width: 100,
        },
        {
            field: 'ENG_V',
            headerName: 'Engine',
            width: 80,
        },
        {
            field: 'START',
            headerName: 'Price',
            width: 120,
            valueGetter: (params) => {
                return commaSeparated(params.row?.START) ?? "";
            },
        },
        {
            field: 'MILEAGE',
            headerName: 'Mileage',
            width: 100,
            valueGetter: (params) => {
                return OnlycommaSeparated(params.row?.MILEAGE) ?? "";
            },
        },
        {
            field: 'RATE',
            headerName: 'Score',
            width: 80,
        },
        {
            field: 'COLOR',
            headerName: 'Color',
            width: 90,
        },
        {
            field: 'STATUS',
            headerName: 'Status',
            width: 100,
        },
    ];

    return (
        <Grid container>
            <Grid item xs={12} md={12}>
                <Typography
                    sx={{
                        fontSize: "17px",
                        padding: "10px",
                        color: Colors.lightgray
                    }}
                >Total Founds:
                    <span style={{ color: Colors.Primary }}>{data?.length}</span>
                </Typography>
                <div style={{ maxHeight: '100vh', overflow: 'auto' }}>
                    <DataGrid
                        rows={data}
                        columns={columns.map((column) => ({
                            ...column,
                            cellClassName: 'custom-cell-class',
                        }))}
                        autoHeight
                        style={{ height: "auto", maxHeight: '100%' }}
                        getRowHeight={() => 'auto'}
                        disableRowSelectionOnClick
                        cellClassName="custom-cell-class"
                        getRowId={getRowId}
                    />
                </div>
            </Grid>
        </Grid>
    )
}

export default AuctionTable