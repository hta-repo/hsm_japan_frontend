import React, { useState, useEffect, useMemo } from 'react'
import { Colors } from '../constants/colors';
import { ProgressBar, ScoreArray, commaSeparated, allYears, allMileage, allEngineRange, allPrices } from '../constants/GlobalConstants';
import {
    Grid, Typography, Box, Card, List, ListItem, ListItemText, ListItemIcon, Checkbox, Divider, Slider,
    RadioGroup, Radio, FormControlLabel, TextField, FormControl, FormLabel, Button, Stack, CircularProgress, Backdrop
} from '@mui/material';

// Component
import AuctionTable from "../components/AuctionTable"

// Api
import { GetModelByMake, GetAuctionList } from "../apis/AuctionApis"

//  Redux
import { useSelector } from "react-redux";

// Toast
import { ToastContainer, toast } from 'react-toastify';

import moment from "moment"

const mainHeaderTypo = {
    fontSize: "1.1rem",
    fontWeight: 500,
    color: Colors.Primary,
    paddingBottom: "7px"
}

const listStyle = {
    width: {
        md: 190,
        sm: "100%",
        xs: "100%"
    },
    height: 300,
    overflow: 'auto',
}

const listTextStyle = {
    fontSize: "13px",
    fontWeight: 300
}

const checkboxWidth = {
    minWidth: "30px",
}

const sliderTypo = {
    textAlign: "center",
    fontSize: "12px",
    fontWeight: 400
}

const checkboxColor = {
    '& .MuiSlider-thumb': {
        color: Colors.Primary
    },
    '& .MuiSlider-track': {
        color: "#000"
    },
    '& .MuiSlider-rail': {
        color: "rgba(204, 7, 26, .6)"
    },
}

const RangeHeader = {
    fontSize: ".8rem",
    fontWeight: 500,
    color: Colors.Primary,
    paddingBottom: "3px"
}

function Auction() {
    const { allMakesData, allColorsData, allAuctionHouses } = useSelector((state) => state.auction);
    // const [yearRange, setYearRange] = useState([1970, 2023]);
    // const [mileageRange, setMileageRange] = useState([0, 1000000]);
    // const [engineRange, setEngineRange] = useState([200, 4000]);
    // const [priceRange, setPriceRange] = useState([null, null]);
    const [minYear, setMinYear] = useState(1980);
    const [maxYear, setMaxYear] = useState(new Date().getFullYear());
    const [minMileage, setMinMileage] = useState(0);
    const [maxMileage, setMaxMileage] = useState(1000000);
    const [minEngine, setMinEngine] = useState(200);
    const [maxEngine, setMaxEngine] = useState(7000);
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(10000000);
    const [selectedDay, setSelectedDay] = useState(moment().format("YYYY-MM-DD"));
    const [lotNo, setLotNo] = useState('');
    const [models, setModels] = useState([]);
    const [makeName, setMakeName] = useState(null);
    const [modelName, setModelName] = useState(null);
    const [selectedAuction, setSelectedAuction] = useState([]);
    const [selectedRates, setSelectedRates] = useState([]);
    const [selectedColors, setSelectedColors] = useState([]);
    const [auctionList, setAuctionList] = useState([]);
    const [modelStatus, setModelStatus] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const allModels = async (data) => {
        setModelStatus(true)
        setModels([])
        const query = "?ModelName=" + data.name + "&date=" + moment().format("YYYY-MM-DD") + "&specificDate=" + data.selectedDay;
        const response = await GetModelByMake(query);
        setModels(response.data)
        setModelStatus(false)
    };

    const SearhData = async () => {
        setLoading(true)
        try {
            const auctionString = selectedAuction.length > 0 ? `(${selectedAuction.map((auction) => `'${auction.name}'`).join(', ')})` : '';
            const rateString = selectedRates.length > 0 ? `(${selectedRates.map((rates) => `'${rates.name}'`).join(', ')})` : '';
            const colorString = selectedColors.length > 0 ? `(${selectedColors.map((colors) => `'${colors.name}'`).join(', ')})` : '';

            let formData = new FormData();
            if (modelName) {
                formData.append("ModelName", `('${modelName}')`);
            }
            // formData.append("minYear", yearRange[0]);
            // formData.append("maxYear", yearRange[1]);
            // formData.append("minMilage", mileageRange[0]);
            // formData.append("maxMilage", mileageRange[1]);
            // formData.append("minEng", engineRange[0]);
            // formData.append("maxEng", engineRange[1]);
            // if (priceRange[0] && priceRange[1]) {
            //     formData.append("minStart", priceRange[0]);
            //     formData.append("maxStart", priceRange[1]);
            // }
            formData.append("minYear", minYear);
            formData.append("maxYear", maxYear);
            formData.append("minMilage", minMileage);
            formData.append("maxMilage", maxMileage);
            formData.append("minEng", minEngine);
            formData.append("maxEng", maxEngine);
            formData.append("minStart", minPrice);
            formData.append("maxStart", maxPrice);
            if (rateString !== '') {
                formData.append("Rate", rateString);
            }
            if (colorString !== '') {
                formData.append("Color", colorString);
            }
            if (auctionString !== '') {
                formData.append("auction", auctionString);
            }
            if (lotNo !== '') {
                formData.append("lot", lotNo);
            }
            formData.append("auctionDate", selectedDay);
            formData.append("status", selectedStatus);
            formData.append("dateCheck", moment().format("YYYY-MM-DD"));
            formData.append("limit", "0,400");

            const response = await GetAuctionList(formData);
            setAuctionList(response.data)
            setLoading(false)
        } catch (error) {
            toast.error(error?.response?.data?.message, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            setLoading(false)
        } finally {
            setLoading(false);
        }
    };

    const handleRatesChange = useMemo(() => (rates) => {
        setSelectedRates((prevSelectedRates) => {
            const isSelected = prevSelectedRates.some((selectedRates) => selectedRates.id === rates.id);
            if (isSelected) {
                return prevSelectedRates.filter((selectedRates) => selectedRates.id !== rates.id);
            } else {
                return [...prevSelectedRates, rates];
            }
        });
    }, []);

    const handleColorsChange = useMemo(() => (color) => {
        setSelectedColors((prevSelectedColors) => {
            const isSelected = prevSelectedColors.some((selectedColors) => selectedColors.id === color.id);
            if (isSelected) {
                return prevSelectedColors.filter((selectedColors) => selectedColors.id !== color.id);
            } else {
                return [...prevSelectedColors, color];
            }
        });
    }, []);

    const handleAuctionChange = useMemo(() => (auction) => {
        setSelectedAuction((prevSelectedAuction) => {
            const isSelected = prevSelectedAuction.some((selectedAuction) => selectedAuction.id === auction.id);
            if (isSelected) {
                return prevSelectedAuction.filter((selectedAuction) => selectedAuction.id !== auction.id);
            } else {
                return [...prevSelectedAuction, auction];
            }
        });
    }, []);

    useEffect(() => {
        if (modelName) {
            SearhData();
        }
    }, [modelName]);

    useEffect(() => {
        if (selectedDay !== '' && modelName) {
            allModels({ name: makeName, selectedDay })
            SearhData()
        }
        if (selectedDay !== '' && makeName) {
            allModels({ name: makeName, selectedDay })
        }
    }, [selectedDay]);

    return (
        <>
            <Backdrop
                sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
                open={loading}
            >
                <CircularProgress color="inherit" />
            </Backdrop>
            <Box sx={{ boxShadow: 1, borderRadius: '5px', p: 2 }} className="auctionPage">
                <Grid container>
                    <Grid item md={4} xs={12}>
                        <FormControl>
                            <FormLabel style={mainHeaderTypo}>
                                Status
                            </FormLabel>
                            <RadioGroup
                                row
                                name="row-radio-buttons-group"
                                value={selectedStatus}
                                onChange={(event) => {
                                    setSelectedStatus(event.target.value);
                                }}
                                sx={{
                                    fontSize: "12px",
                                    color: Colors.lightgray
                                }}
                            >
                                <FormControlLabel value="" control={<Radio size="small" sx={{
                                    '&.Mui-checked': {
                                        color: Colors.Primary,
                                    },
                                }} />} label="Not Sold" />
                                <FormControlLabel value="sold" control={<Radio size="small" sx={{
                                    '&.Mui-checked': {
                                        color: Colors.Primary,
                                    },
                                }} />} label="Sold" />
                            </RadioGroup>
                        </FormControl>
                    </Grid>
                    <Grid item md={5} xs={12}>
                        <FormControl>
                            <FormLabel style={mainHeaderTypo}>
                                Auction Day
                            </FormLabel>
                            <RadioGroup
                                row
                                name="row-radio-buttons-group"
                                value={selectedDay}
                                onChange={(event) => {
                                    setSelectedDay(event.target.value);
                                }}
                                sx={{
                                    fontSize: "12px",
                                    color: Colors.lightgray
                                }}
                            >
                                <FormControlLabel value={moment().format("YYYY-MM-DD")} control={<Radio size="small" sx={{
                                    '&.Mui-checked': {
                                        color: Colors.Primary,
                                    },
                                }} />} label={moment().format('dddd')} />
                                <FormControlLabel value={moment().add(1, 'days').format("YYYY-MM-DD")} control={<Radio size="small" sx={{
                                    '&.Mui-checked': {
                                        color: Colors.Primary,
                                    },
                                }} />} label={moment().add(1, 'days').format('dddd')} />
                                <FormControlLabel value={moment().add(2, 'days').format("YYYY-MM-DD")} control={<Radio size="small" sx={{
                                    '&.Mui-checked': {
                                        color: Colors.Primary,
                                    },
                                }} />} label={moment().add(2, 'days').format('dddd')} />
                            </RadioGroup>
                        </FormControl>
                    </Grid>
                    <Grid item md={3} xs={12}>
                        <FormControl variant="standard">
                            <FormLabel style={mainHeaderTypo}>
                                Search by Lot No
                            </FormLabel>
                            <div>
                                <TextField
                                    autoComplete="off"
                                    variant="outlined"
                                    size="small"
                                    value={lotNo}
                                    onChange={(e) => {
                                        setLotNo(e.target.value);
                                    }}
                                />
                                <Button variant="contained"
                                    sx={{
                                        background: Colors.Primary,
                                        '&:hover': {
                                            background: Colors.Primary,
                                        },
                                    }}
                                    onClick={() => SearhData()}
                                >
                                    Enter
                                </Button>
                            </div>
                        </FormControl>
                    </Grid>
                </Grid>
                <Divider sx={{ margin: ".6rem 0" }} />
                <Stack direction={{ lg: "row", md: "row", sm: "column", xs: "column" }} spacing={2.5} justifyContent="center">
                    <Box>
                        <Typography style={mainHeaderTypo}>Make</Typography>
                        <Card>
                            <List
                                sx={listStyle}
                                dense
                                component="div"
                                role="list"
                            >
                                {allMakesData.length > 0 && (
                                    <>
                                        {allMakesData.map((value, index) => {
                                            return (
                                                <ListItem
                                                    key={index}
                                                    role="listitem"
                                                    sx={{
                                                        color: makeName === value.MARKA_NAME ? Colors.Primary : Colors.lightgray,
                                                        borderBottom: "1px solid #f3f3f3",
                                                        cursor: "pointer"
                                                    }}
                                                    onClick={() => {
                                                        allModels({ name: value.MARKA_NAME, selectedDay })
                                                        setMakeName(value.MARKA_NAME)
                                                    }}
                                                >
                                                    <ListItemText primary={
                                                        <Typography sx={listTextStyle}>{value.MARKA_NAME}</Typography>
                                                    } />
                                                </ListItem>
                                            );
                                        })}
                                    </>
                                )}
                            </List>
                        </Card>
                    </Box>
                    <Box>
                        <Typography style={mainHeaderTypo}>Model</Typography>
                        <Card>
                            <List
                                sx={listStyle}
                                dense
                                component="div"
                                role="list"
                            >
                                {modelStatus ? (
                                    <ProgressBar />
                                ) : (
                                    <>
                                        {models.map((value, index) => {
                                            return (
                                                <ListItem
                                                    key={index}
                                                    role="listitem"
                                                    sx={{
                                                        color: modelName === value.MODEL_NAME ? Colors.Primary : Colors.lightgray,
                                                        borderBottom: "1px solid #f3f3f3",
                                                        cursor: "pointer"
                                                    }}
                                                    onClick={() => {
                                                        setModelName(value.MODEL_NAME)
                                                    }}
                                                >
                                                    <ListItemText primary={
                                                        <Typography sx={listTextStyle}>
                                                            {value.MODEL_NAME}
                                                            <span style={{ color: Colors.Primary, marginLeft: "5px" }}>
                                                                ({value.TAG2})
                                                            </span>
                                                        </Typography>
                                                    } />
                                                </ListItem>
                                            );
                                        })}
                                    </>
                                )
                                }
                            </List>
                        </Card>
                    </Box>
                    <Box>
                        <Typography style={mainHeaderTypo}>Auction</Typography>
                        <Card>
                            <List
                                sx={listStyle}
                                dense
                                component="div"
                                role="list"
                            >
                                {allAuctionHouses.length > 0 && (
                                    <>
                                        {allAuctionHouses.map((value, index) => {
                                            return (
                                                <ListItem
                                                    key={index}
                                                    role="listitem"
                                                    sx={{
                                                        color: Colors.lightgray,
                                                        borderBottom: "1px solid #f3f3f3",
                                                    }}
                                                >
                                                    <ListItemIcon style={checkboxWidth}>
                                                        <Checkbox
                                                            checked={selectedAuction.some((selectedAuction) => selectedAuction.id === index)}
                                                            onChange={() => handleAuctionChange({ id: index, name: value.AUCTION })}
                                                            sx={{
                                                                padding: 0,
                                                                '&.Mui-checked': {
                                                                    color: Colors.Primary,
                                                                },
                                                            }}
                                                            size="small"
                                                        />
                                                    </ListItemIcon>
                                                    <ListItemText primary={
                                                        <Typography sx={listTextStyle}>{value.AUCTION}</Typography>
                                                    } />
                                                </ListItem>
                                            );
                                        })}
                                    </>
                                )}
                            </List>
                        </Card>
                    </Box>
                    <Box>
                        <Typography style={mainHeaderTypo}>Colors</Typography>
                        <Card>
                            <List
                                sx={listStyle}
                                dense
                                component="div"
                                role="list"
                            >
                                {allColorsData?.length > 0 && (
                                    <>
                                        {allColorsData.map((value, index) => {
                                            return (
                                                <ListItem
                                                    key={index}
                                                    role="listitem"
                                                    sx={{
                                                        color: Colors.lightgray,
                                                        borderBottom: "1px solid #f3f3f3",
                                                    }}
                                                >
                                                    <ListItemIcon style={checkboxWidth}>
                                                        <Checkbox
                                                            checked={selectedColors.some((selectedcolor) => selectedcolor.id === index)}
                                                            onChange={() => handleColorsChange({ id: index, name: value.COLOR })}
                                                            sx={{
                                                                padding: 0,
                                                                '&.Mui-checked': {
                                                                    color: Colors.Primary,
                                                                },
                                                            }}
                                                            size="small"
                                                        />
                                                    </ListItemIcon>
                                                    <ListItemText primary={
                                                        <Typography sx={listTextStyle}>
                                                            {value.COLOR}
                                                        </Typography>
                                                    } />
                                                </ListItem>
                                            );
                                        })}
                                    </>
                                )}
                            </List>
                        </Card>
                    </Box>
                    <Box>
                        <Typography style={mainHeaderTypo}>Score</Typography>
                        <Card>
                            <List
                                style={listStyle}
                                dense
                                component="div"
                                role="list"
                            >
                                {ScoreArray?.map((value, index) => {
                                    return (
                                        <ListItem
                                            key={index}
                                            role="listitem"
                                            sx={{
                                                color: Colors.lightgray,
                                                borderBottom: "1px solid #f3f3f3",
                                            }}
                                        >
                                            <ListItemIcon style={checkboxWidth}>
                                                <Checkbox
                                                    checked={selectedRates.some((selectedRates) => selectedRates.id === value.value)}
                                                    onChange={() => handleRatesChange({ id: value.value, name: value.label })}
                                                    sx={{
                                                        padding: 0,
                                                        '&.Mui-checked': {
                                                            color: Colors.Primary,
                                                        },
                                                    }}
                                                    size="small"
                                                />
                                            </ListItemIcon>
                                            <ListItemText primary={
                                                <Typography sx={listTextStyle}>
                                                    {value.label}
                                                </Typography>
                                            } />
                                        </ListItem>
                                    );
                                })}
                            </List>
                        </Card>
                    </Box>
                    <Box sx={{ width: 200 }}>
                        <Stack direction="row" spacing={2} mt={1}>
                            <FormControl variant="standard">
                                <FormLabel style={RangeHeader}>
                                    Min. Year
                                </FormLabel>
                                <select
                                    className='selectInputStyle'
                                    value={minYear}
                                    onChange={e => {
                                        setMinYear(e.target.value);
                                    }}
                                >
                                    {allYears?.map((option, index) => (
                                        <option key={index} value={option.id}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </FormControl>
                            <FormControl variant="standard">
                                <FormLabel style={RangeHeader}>
                                    Max. Year
                                </FormLabel>
                                <select
                                    className='selectInputStyle'
                                    value={maxYear}
                                    onChange={e => {
                                        setMaxYear(e.target.value);
                                    }}
                                >
                                    {allYears?.map((option, index) => (
                                        <option key={index} value={option.id}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </FormControl>
                        </Stack>
                        <Stack direction="row" spacing={2} mt={2}>
                            <FormControl variant="standard">
                                <FormLabel style={RangeHeader}>
                                    Min. Mileage
                                </FormLabel>
                                <select
                                    className='selectInputStyle'
                                    value={minMileage}
                                    onChange={e => {
                                        setMinMileage(e.target.value);
                                    }}
                                >
                                    {allMileage?.map((option, index) => (
                                        <option key={index} value={option.id}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </FormControl>
                            <FormControl variant="standard">
                                <FormLabel style={RangeHeader}>
                                    Max. Mileage
                                </FormLabel>
                                <select
                                    className='selectInputStyle'
                                    value={maxMileage}
                                    onChange={e => {
                                        setMaxMileage(e.target.value);
                                    }}
                                >
                                    {allMileage?.map((option, index) => (
                                        <option key={index} value={option.id}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </FormControl>
                        </Stack>
                        <Stack direction="row" spacing={2} mt={2}>
                            <FormControl variant="standard">
                                <FormLabel style={RangeHeader}>
                                    Min. Engine
                                </FormLabel>
                                <select
                                    className='selectInputStyle'
                                    value={minEngine}
                                    onChange={e => {
                                        setMinEngine(e.target.value);
                                    }}
                                >
                                    {allEngineRange?.map((option, index) => (
                                        <option key={index} value={option.id}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </FormControl>
                            <FormControl variant="standard">
                                <FormLabel style={RangeHeader}>
                                    Max. Engine
                                </FormLabel>
                                <select
                                    className='selectInputStyle'
                                    value={maxEngine}
                                    onChange={e => {
                                        setMaxEngine(e.target.value);
                                    }}
                                >
                                    {allEngineRange?.map((option, index) => (
                                        <option key={index} value={option.id}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </FormControl>
                        </Stack>
                        <Stack direction="row" spacing={2} mt={2}>
                            <FormControl variant="standard">
                                <FormLabel style={RangeHeader}>
                                    Min. Price
                                </FormLabel>
                                <select
                                    className='selectInputStyle'
                                    value={minPrice}
                                    onChange={e => {
                                        setMinPrice(e.target.value);
                                    }}
                                >
                                    {allPrices?.map((option, index) => (
                                        <option key={index} value={option.id}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </FormControl>
                            <FormControl variant="standard">
                                <FormLabel style={RangeHeader}>
                                    Max. Price
                                </FormLabel>
                                <select
                                    className='selectInputStyle'
                                    value={maxPrice}
                                    onChange={e => {
                                        setMaxPrice(e.target.value);
                                    }}
                                >
                                    {allPrices?.map((option, index) => (
                                        <option key={index} value={option.id}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </FormControl>
                        </Stack>
                        <Button variant="contained"
                            onClick={() => SearhData()}
                            disabled={modelName === null}
                            sx={{
                                width: "100%",
                                marginTop: "20px",
                                background: Colors.Primary,
                                '&:hover': {
                                    background: Colors.Primary,
                                },
                            }}
                        >
                            Search
                        </Button>
                    </Box>
                    {/* <Box sx={{ width: 150 }}>
                        <div style={{ margin: "10px 0px" }}>
                            <Typography id="year-slider" style={sliderTypo}>
                                Year Range
                            </Typography>
                            <Slider
                                value={yearRange}
                                onChange={(event, newValue) => {
                                    setYearRange(newValue);
                                }}
                                valueLabelDisplay="auto"
                                min={1970}
                                max={2023}
                                step={1}
                                valueLabelFormat={(value) => value}
                                aria-labelledby="year-slider"
                                sx={checkboxColor}
                            />
                        </div>
                        <div style={{ margin: "10px 0px" }}>
                            <Typography id="mileage-slider" style={sliderTypo}>
                                Mileage Range
                            </Typography>
                            <Slider
                                value={mileageRange}
                                onChange={(event, newValue) => {
                                    setMileageRange(newValue);
                                }}
                                valueLabelDisplay="auto"
                                min={0}
                                max={1000000}
                                step={10000}
                                valueLabelFormat={(value) => commaSeparated(value)}
                                aria-labelledby="mileage-slider"
                                sx={checkboxColor}
                            />
                        </div>
                        <div style={{ margin: "10px 0px" }}>
                            <Typography id="engine-slider" style={sliderTypo}>
                                Engine Size Range
                            </Typography>
                            <Slider
                                value={engineRange}
                                onChange={(event, newValue) => {
                                    setEngineRange(newValue);
                                }}
                                valueLabelDisplay="auto"
                                min={200}
                                max={4000}
                                step={100}
                                valueLabelFormat={(value) => value}
                                aria-labelledby="engine-slider"
                                sx={checkboxColor}
                            />
                        </div>
                        <div style={{ margin: "10px 0px" }}>
                            <Typography id="price-slider" style={sliderTypo}>
                                Price Range (&yen;)
                            </Typography>
                            <Slider
                                value={priceRange}
                                onChange={(event, newValue) => {
                                    setPriceRange(newValue);
                                }}
                                valueLabelDisplay="auto"
                                min={10000}
                                max={1000000}
                                step={10000}
                                valueLabelFormat={(value) => commaSeparated(value)}
                                aria-labelledby="price-slider"
                                sx={checkboxColor}
                            />
                        </div>
                        <Button variant="contained"
                            onClick={() => SearhData()}
                            disabled={modelName === null}
                            sx={{
                                width: "100%",
                                marginTop: "20px",
                                background: Colors.Primary,
                                '&:hover': {
                                    background: Colors.Primary,
                                },
                            }}
                        >
                            Search
                        </Button>
                    </Box> */}
                </Stack>
            </Box>
            <Box sx={{ boxShadow: 2, borderRadius: '5px', p: 2, marginTop: "20px" }}>
                <AuctionTable data={auctionList} />
            </Box>
            <ToastContainer />
        </>
    )
}

export default Auction;