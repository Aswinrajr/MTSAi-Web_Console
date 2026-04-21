import axios from 'axios';


const API_BASE_URL = import.meta.env.VITE_API_URL 

const apiClient = axios.create({
    baseURL: `${API_BASE_URL}/api/rewards`,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const searchRewards = async (query, startDate, endDate) => {
    let url = `/search?query=${query || ''}`;
    if (startDate) url += `&startDate=${startDate}`;
    if (endDate) url += `&endDate=${endDate}`;
    const response = await apiClient.get(url);
    return response.data;
};

export const getDashboardStats = async (startDate, endDate) => {
    let url = `/stats`;
    if (startDate || endDate) {
        url += '?';
        if (startDate) url += `startDate=${startDate}`;
        if (startDate && endDate) url += '&';
        if (endDate) url += `endDate=${endDate}`;
    }
    const response = await apiClient.get(url);
    return response.data;
};

export const getRewardDetails = async (rewardId) => {
    const response = await apiClient.get(`/${rewardId}`);
    return response.data;
};

export const triggerManualRetry = async (rewardId) => {
    const response = await apiClient.post(`/${rewardId}/retry`);
    return response.data;
};

export const addSupportNote = async (rewardId, note) => {
    const response = await apiClient.post(`/${rewardId}/notes`, { note });
    return response.data;
};

export const toggleRewardReviewStatus = async (rewardId) => {
    const response = await apiClient.patch(`/${rewardId}/review`);
    return response.data;
};

export const updateRewardStatus = async (rewardId, status) => {
    const response = await apiClient.patch(`/${rewardId}/status`, { status });
    return response.data;
};

export default {
    searchRewards,
    getRewardDetails,
    triggerManualRetry,
    addSupportNote,
    updateRewardStatus,
    toggleRewardReviewStatus
};
