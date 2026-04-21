
export const maskMobileNumber = (mobile) => {
    if (!mobile || mobile.length < 4) return '---';

    const lastFour = mobile.slice(-4);
    return `XXXXXX${lastFour}`;
};


export const formatRewardAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
};