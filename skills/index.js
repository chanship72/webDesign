// POSCO Inquiry System - Skills Module
// Export all skills and utilities

export { POSCO_COLORS, CSS_VARIABLES } from './colors.js';
export { WhiteTheme, DarkTheme } from './theme.js';

// Skill: Apply Theme
export function applyTheme(theme) {
    const root = document.documentElement;
    Object.entries(theme.colors).forEach(([key, value]) => {
        const cssVar = `--${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
        root.style.setProperty(cssVar, value);
    });
}

// Skill: Format Currency (Korean Won)
export function formatCurrency(amount) {
    return new Intl.NumberFormat('ko-KR', {
        style: 'currency',
        currency: 'KRW'
    }).format(amount);
}

// Skill: Format Date (Korean)
export function formatDate(date) {
    return new Intl.DateTimeFormat('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Skill: Calculate Quality Score
export function calculateQualityScore(defects) {
    const { surface, internal, dimension } = defects;
    const totalDefect = surface + internal + dimension;
    return Math.max(0, 100 - totalDefect).toFixed(1);
}

// Skill: Validate Inquiry Data
export function validateInquiry(inquiry) {
    const errors = [];
    if (!inquiry.customerId) errors.push('고객 정보가 필요합니다');
    if (!inquiry.productGrade) errors.push('강종을 선택하세요');
    if (!inquiry.thickness || inquiry.thickness <= 0) errors.push('유효한 두께를 입력하세요');
    if (!inquiry.width || inquiry.width <= 0) errors.push('유효한 폭을 입력하세요');
    if (!inquiry.quantity || inquiry.quantity <= 0) errors.push('유효한 수량을 입력하세요');
    return { valid: errors.length === 0, errors };
}

// Skill: Generate Inquiry ID
export function generateInquiryId() {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `INQ-${year}-${random}`;
}
