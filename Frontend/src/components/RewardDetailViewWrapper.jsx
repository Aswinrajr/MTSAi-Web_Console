import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import RewardDetailView from './RewardDetailView';

const RewardDetailViewWrapper = ({ theme }) => {
    const { rewardId } = useParams();
    const navigate = useNavigate();

    return (
        <RewardDetailView 
            rewardId={rewardId} 
            theme={theme}
            onBack={() => navigate(-1)} 
        />
    );
};

export default RewardDetailViewWrapper;
