import { AxiosInstance } from './AxiosInstance';

export const loginUser = async (credentials) => {
    const response = await AxiosInstance.post('/PortalLogin', { ...credentials });
    localStorage.setItem("loggedUser", JSON.stringify(response.data.data));
    return response.data;
};

export const detailedUser = async (_id) => {
    const response = await AxiosInstance.get('/DetailedUser/' + _id);
    return response.data;
};

export const getSingleBidDetail = async (_id) => {
    const response = await AxiosInstance.get('/GetSingleBid/' + _id);
    return response.data;
};

export const getMarkBidInProcess = async (_id) => {
    const response = await AxiosInstance.get('/MarkBidInProcess/' + _id);
    return response.data;
};
export const getMarkBidInLose = async (_id) => {
    const response = await AxiosInstance.get('/MarkBidToLose/' + _id);
    return response.data;
};
export const getActivetoPending = async (_id) => {
    const response = await AxiosInstance.get('/MarkBidInProcess/' + _id);
    return response.data;
};

export const downloadInvoice = async (id) => {
    const response = await AxiosInstance.get('/DownloadInvoice/' + id);
    return response.data;
};

export const verifyUser = async (_id) => {
    const response = await AxiosInstance.get('/VerifyUser/' + _id);
    return response.data;
};

export const GetAllUsers = async () => {
    const response = await AxiosInstance.get(`/GetAllUsers`);
    return response.data;
};

export const totalUsersWidget = async () => {
    const response = await AxiosInstance.get(`/TotalUserWidget`);
    return response.data;
};
export const activeUsersWidget = async () => {
    const response = await AxiosInstance.get(`/ActiveUserWidget`);
    return response.data;
};
export const paidUsersWidget = async () => {
    const response = await AxiosInstance.get(`/PaidUserWidget`);
    return response.data;
};
export const pendingUsersWidget = async () => {
    const response = await AxiosInstance.get(`/PendingUserWidget`);
    return response.data;
};
export const getAdminBidList = async (date) => {
    const response = await AxiosInstance.get(`/AdminBidList` + date);
    return response.data;
};

export const getTransitData = async () => {
    const response = await AxiosInstance.get(`/Admintransit`);
    return response.data;
};

export const bidCompleteAPI = async (token, formData) => {
    const headers = AxiosInstance.defaults.headers;
    headers['Authorization'] = `Bearer ${token}`;
    headers["Content-Type"] = "multipart/form-data";
    const response = await AxiosInstance.post('/BidComplete', formData);
    return response.data;
};
export const bidUpdateData = async (token, formData) => {
    const headers = AxiosInstance.defaults.headers;
    headers['Authorization'] = `Bearer ${token}`;
    headers["Content-Type"] = "multipart/form-data";
    const response = await AxiosInstance.post('/BidUpdate', formData);
    return response.data;
};
