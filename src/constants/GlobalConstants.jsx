import {
    Box, CircularProgress
} from '@mui/material';

import { Colors } from './colors';
import moment from 'moment';

export const ProgressBar = () => {
    return (
        <Box sx={{ display: 'flex', justifyContent: "center", marginTop: "20px" }}>
            <CircularProgress style={{ color: Colors.Primary }} />
        </Box>
    );
}

export const commaSeparated = (value) => {
    const numericValue = Number(value);

    if (isNaN(numericValue)) {
        return '';
    }

    return numericValue.toLocaleString('en-US', {
        style: 'currency',
        currency: 'JPY',
        currencyDisplay: 'symbol',
    });
}

export const OnlycommaSeparated = (value) => {
    const numericValue = Number(value);

    if (isNaN(numericValue)) {
        return '';
    }

    return numericValue.toLocaleString('en-US');
}

const price = [];

for (let val = 10; val <= 1000; val += 10) {
    price.push({ label: val.toString() + 'k', value: val.toString() + '000' });
}

export const allPrice = price;


export const DateDifference = (date) => {

    const currentDate = moment();
    const modifiedDate = currentDate.subtract(4, 'hours');
    const anotherDate = moment(date, 'YYYY-MM-DD HH:mm:ss');
    const differenceInHours = anotherDate.diff(modifiedDate, 'hours');

    if (differenceInHours > 0) {
        return true
    }
    else {
        return false
    }
}

export const ScoreArray = [
    { label: "2", value: "2" },
    { label: "3", value: "3" },
    { label: "3.5", value: "3.5" },
    { label: "4", value: "4" },
    { label: "4.5", value: "4.5" },
    { label: "5", value: "5" },
    { label: "6", value: "6" },
    { label: "R", value: "R" },
    { label: "N", value: "N" },
    { label: "99", value: "99" },
];

const currentYear = new Date().getFullYear();

const years = []

for (let year = currentYear; year >= 1980; year--) {
    years.push({ label: year.toString(), id: year })
}

export const allYears = years;

const mileage = [];

for (let miles = 0; miles <= 1000000; miles += 10000) {
    mileage.push({ label: (OnlycommaSeparated(miles)).toString(), id: miles });
}

export const allMileage = mileage;

const engine = [];

for (let eng = 200; eng <= 7000; eng += 100) {
    engine.push({ label: eng.toString(), id: eng });
}

export const allEngineRange = engine;

const prices = [];

for (let pri = 0; pri <= 10000000; pri += 10000) {
    prices.push({ label: (commaSeparated(pri)).toString(), id: pri });
}

export const allPrices = prices;