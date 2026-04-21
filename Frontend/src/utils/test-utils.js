

const maskMobileNumber = (mobile) => {
    if (!mobile || mobile.length < 4) return '---';
    const lastFour = mobile.slice(-4);
    return `XXXXXX${lastFour}`;
};

console.log('\n🚀 Starting Frontend Logic Tests...');

const assert = (condition, message) => {
    if (condition) {
        console.log(`✅ ${message}`);
    } else {
        console.error(`❌ ${message}`);
        process.exit(1);
    }
};

assert(
    maskMobileNumber('9876543210') === 'XXXXXX3210', 
    'PII Masking: Correctly masks 10-digit number'
);
assert(
    maskMobileNumber('12') === '---', 
    'PII Masking: Handles edge case for short numbers'
);

console.log('✨ All Frontend tests passed!\n');
