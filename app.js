// POSCO Inquiry System - Main Application JavaScript

// Mock Data
const customerData = {
    'C001': {
        code: 'C001',
        name: '삼성중공업',
        type: '조선',
        contact: '박영희',
        phone: '02-1234-5678',
        credit: 'A+',
        history: '15년 (VIP)',
        lastOrder: '2026-01-05'
    },
    'C002': {
        code: 'C002',
        name: '현대자동차',
        type: '자동차',
        contact: '김민수',
        phone: '031-456-7890',
        credit: 'A',
        history: '12년 (VIP)',
        lastOrder: '2026-01-08'
    },
    'C003': {
        code: 'C003',
        name: '대우조선해양',
        type: '조선',
        contact: '이정호',
        phone: '055-789-0123',
        credit: 'A+',
        history: '18년 (VIP)',
        lastOrder: '2025-12-28'
    },
    'C004': {
        code: 'C004',
        name: '기아자동차',
        type: '자동차',
        contact: '정수진',
        phone: '02-567-8901',
        credit: 'A',
        history: '10년 (일반)',
        lastOrder: '2026-01-03'
    }
};

const inquiryData = {
    'INQ-2026-0001': {
        id: 'INQ-2026-0001',
        date: '2026-01-10',
        status: '검토중',
        product: '후판',
        grade: 'AH36',
        thickness: '25.0',
        width: '3,200',
        length: '12,000',
        quantity: '500',
        delivery: '2026-03-15',
        notes: '선급 인증 필요 (LR, DNV), 표면품질 엄격관리 요청'
    },
    'INQ-2026-0002': {
        id: 'INQ-2026-0002',
        date: '2026-01-08',
        status: '승인대기',
        product: '열연강판',
        grade: 'SPFH590',
        thickness: '3.2',
        width: '1,500',
        length: 'COIL',
        quantity: '1,200',
        delivery: '2026-02-28',
        notes: '자동차 프레임용, 고강도 요구'
    },
    'INQ-2026-0003': {
        id: 'INQ-2026-0003',
        date: '2026-01-05',
        status: '검토중',
        product: '냉연강판',
        grade: 'SPCC',
        thickness: '1.0',
        width: '1,219',
        length: 'COIL',
        quantity: '800',
        delivery: '2026-03-01',
        notes: '표면 무결점 요구, BA 마감'
    }
};

const productionData = [
    { date: '2026-01-08', grade: 'AH36', thickness: '25.0', width: '3,200', quantity: '120톤', quality: 'good' },
    { date: '2026-01-05', grade: 'AH36', thickness: '24.0', width: '3,100', quantity: '85톤', quality: 'good' },
    { date: '2026-01-02', grade: 'AH32', thickness: '25.0', width: '3,200', quantity: '150톤', quality: 'warning' },
    { date: '2025-12-28', grade: 'AH36', thickness: '26.0', width: '3,000', quantity: '200톤', quality: 'good' },
    { date: '2025-12-25', grade: 'DH36', thickness: '20.0', width: '3,200', quantity: '180톤', quality: 'good' },
    { date: '2025-12-20', grade: 'AH36', thickness: '25.0', width: '3,100', quantity: '95톤', quality: 'good' },
    { date: '2025-12-18', grade: 'EH36', thickness: '30.0', width: '3,000', quantity: '110톤', quality: 'warning' },
    { date: '2025-12-15', grade: 'AH36', thickness: '25.0', width: '3,200', quantity: '140톤', quality: 'good' }
];

const chatResponses = {
    '이 고객의 최근 3개월 주문 이력을 알려줘': `📊 **삼성중공업 최근 3개월 주문 이력**

| 주문일 | 제품 | 강종 | 수량 | 상태 |
|--------|------|------|------|------|
| 2026-01-05 | 후판 | AH36 | 300톤 | 출하완료 |
| 2025-12-15 | 후판 | DH36 | 450톤 | 출하완료 |
| 2025-11-28 | 후판 | AH32 | 200톤 | 출하완료 |
| 2025-11-10 | 후판 | EH36 | 380톤 | 출하완료 |

총 주문량: 1,330톤
평균 납기준수율: 98.5%`,

    '동일 규격 생산 이력 조회': `🔍 **AH36 / 25.0mm / 3,200mm 동일규격 생산이력**

최근 6개월간 총 12회 생산
- 총 생산량: 1,850톤
- 평균 품질율: 96.8%
- 최근 생산일: 2026-01-08

**품질 현황**
- 양호: 10회 (83.3%)
- 보통: 2회 (16.7%)
- 불량: 0회 (0%)

💡 해당 규격은 안정적인 생산 실적을 보유하고 있습니다.`,

    '품질 위험 요소 분석': `⚠️ **품질 위험 요소 분석 결과**

**1. 주요 위험 요소**
- 표면 스케일 발생 가능성: 낮음 (12%)
- 내부 크랙 발생 가능성: 매우 낮음 (3%)
- 두께 편차 발생 가능성: 중간 (18%)

**2. 권장 조치사항**
1. 압연온도 5°C 상향 조정
2. 냉각속도 1°C/s 감소
3. 디스케일러 압력 점검

**3. 과거 유사 규격 불량 원인**
- 표면결함 45%: 스케일 잔류
- 치수불량 35%: 압연온도 편차
- 기타 20%: 원료 편석

✅ 권장사항 적용 시 예상 품질율: 97.2%`
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeDate();
    initializeEventListeners();
    initializeDateInputs();
});

function initializeDate() {
    const dateElement = document.getElementById('currentDate');
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    dateElement.textContent = now.toLocaleDateString('ko-KR', options);
}

function initializeEventListeners() {
    // Customer Select
    document.getElementById('customerSelect').addEventListener('change', function() {
        updateCustomerInfo(this.value);
    });

    // Inquiry Select
    document.getElementById('inquirySelect').addEventListener('change', function() {
        updateInquiryInfo(this.value);
        updateQualityPrediction();
    });
}

function initializeDateInputs() {
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    document.getElementById('searchDateFrom').value = formatDate(thirtyDaysAgo);
    document.getElementById('searchDateTo').value = formatDate(today);
}

function formatDate(date) {
    return date.toISOString().split('T')[0];
}

// Customer Info Functions
function updateCustomerInfo(customerId) {
    const customer = customerData[customerId];
    if (!customer) return;

    document.getElementById('custCode').textContent = customer.code;
    document.getElementById('custName').textContent = customer.name;
    document.getElementById('custType').textContent = customer.type;
    document.getElementById('custContact').textContent = customer.contact;
    document.getElementById('custPhone').textContent = customer.phone;
    document.getElementById('custCredit').textContent = customer.credit;
    document.getElementById('custHistory').textContent = customer.history;
    document.getElementById('custLastOrder').textContent = customer.lastOrder;

    // Update credit rating color
    const creditElement = document.getElementById('custCredit');
    creditElement.className = 'value';
    if (customer.credit.startsWith('A')) {
        creditElement.classList.add('grade-a');
    }
}

// Inquiry Info Functions
function updateInquiryInfo(inquiryId) {
    const inquiry = inquiryData[inquiryId];
    if (!inquiry) return;

    document.getElementById('inqId').textContent = inquiry.id;
    document.getElementById('inqDate').textContent = inquiry.date;
    document.getElementById('inqStatus').textContent = inquiry.status;
    document.getElementById('inqProduct').textContent = inquiry.product;
    document.getElementById('inqGrade').textContent = inquiry.grade;
    document.getElementById('inqThickness').textContent = inquiry.thickness;
    document.getElementById('inqWidth').textContent = inquiry.width;
    document.getElementById('inqLength').textContent = inquiry.length;
    document.getElementById('inqQuantity').textContent = inquiry.quantity;
    document.getElementById('inqDelivery').textContent = inquiry.delivery;
    document.getElementById('inqNotes').textContent = inquiry.notes;

    // Update status color
    const statusElement = document.getElementById('inqStatus');
    statusElement.className = 'value';
    if (inquiry.status === '검토중') {
        statusElement.classList.add('status-review');
    }
}

// Production Search Functions
function searchProduction() {
    const grade = document.getElementById('searchGrade').value.toLowerCase();
    const thickness = document.getElementById('searchThickness').value;
    const width = document.getElementById('searchWidth').value;
    const dateFrom = document.getElementById('searchDateFrom').value;
    const dateTo = document.getElementById('searchDateTo').value;

    let filteredData = productionData.filter(item => {
        let match = true;
        if (grade && !item.grade.toLowerCase().includes(grade)) match = false;
        if (thickness && !item.thickness.includes(thickness)) match = false;
        if (width && !item.width.replace(',', '').includes(width)) match = false;
        if (dateFrom && item.date < dateFrom) match = false;
        if (dateTo && item.date > dateTo) match = false;
        return match;
    });

    renderProductionTable(filteredData);
    updateSearchSummary(filteredData);
}

function renderProductionTable(data) {
    const tbody = document.getElementById('productionTableBody');
    tbody.innerHTML = '';

    data.forEach(item => {
        const qualityClass = item.quality === 'good' ? 'quality-good' :
                            item.quality === 'warning' ? 'quality-warning' : 'quality-bad';
        const qualityText = item.quality === 'good' ? '양호' :
                           item.quality === 'warning' ? '보통' : '불량';

        const row = `
            <tr>
                <td>${item.date}</td>
                <td>${item.grade}</td>
                <td>${item.thickness}</td>
                <td>${item.width}</td>
                <td>${item.quantity}</td>
                <td><span class="${qualityClass}">${qualityText}</span></td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function updateSearchSummary(data) {
    document.getElementById('searchCount').textContent = data.length;

    const goodCount = data.filter(item => item.quality === 'good').length;
    const avgQuality = data.length > 0 ? ((goodCount / data.length) * 100).toFixed(1) : 0;
    document.getElementById('avgQuality').textContent = avgQuality + '%';
}

// Quality Prediction Functions
function updateQualityPrediction() {
    // Simulate different predictions based on inquiry
    const scores = [94.2, 91.8, 96.5];
    const randomScore = scores[Math.floor(Math.random() * scores.length)];

    document.getElementById('qualityScore').textContent = randomScore + '%';

    // Update gauge color based on score
    const gaugeValue = document.getElementById('qualityScore');
    if (randomScore >= 95) {
        gaugeValue.style.color = '#00c853';
    } else if (randomScore >= 90) {
        gaugeValue.style.color = '#ffab00';
    } else {
        gaugeValue.style.color = '#ff5252';
    }
}

// Optimization Tab Functions
function switchOptTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.add('hidden');
    });

    // Remove active from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName + 'Tab').classList.remove('hidden');

    // Set active button
    event.target.classList.add('active');
}

// Chat Functions
function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    addChatMessage(message, 'user');
    input.value = '';

    // Simulate AI response
    setTimeout(() => {
        const response = generateChatResponse(message);
        addChatMessage(response, 'bot');
    }, 500);
}

function sendQuickQuery(query) {
    document.getElementById('chatInput').value = query;
    sendChatMessage();
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function addChatMessage(content, type) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = formatChatContent(content);

    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function formatChatContent(content) {
    // Simple markdown-like formatting
    return content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>');
}

function generateChatResponse(query) {
    // Check for predefined responses
    for (const [key, response] of Object.entries(chatResponses)) {
        if (query.includes(key) || key.includes(query)) {
            return response;
        }
    }

    // Generic responses for common queries
    if (query.includes('납기') || query.includes('delivery')) {
        return `📅 **납기 분석 결과**

현재 Inquiry 납기요청일: 2026-03-15
예상 생산완료일: 2026-03-01
예상 출하가능일: 2026-03-05

✅ 납기 준수 가능 (여유일: 10일)`;
    }

    if (query.includes('가격') || query.includes('단가')) {
        return `💰 **가격 정보**

현재 기준 단가: ₩850,000/톤
예상 총 금액: ₩425,000,000

※ 최종 가격은 영업팀 확인 필요`;
    }

    if (query.includes('재고') || query.includes('stock')) {
        return `📦 **유사규격 재고 현황**

| 강종 | 두께 | 폭 | 재고량 |
|------|------|-----|--------|
| AH36 | 25.0 | 3,200 | 45톤 |
| AH36 | 24.0 | 3,200 | 120톤 |
| AH36 | 25.0 | 3,100 | 80톤 |

즉시 출하 가능량: 245톤`;
    }

    // Default response
    return `검색하신 "${query}"에 대한 정보입니다.

현재 선택된 Inquiry: INQ-2026-0001
고객: 삼성중공업
제품: AH36 후판 25.0mm × 3,200mm

더 자세한 정보가 필요하시면 구체적인 질문을 해주세요.
예: "납기 준수 가능여부", "동일규격 생산이력", "가격정보" 등`;
}

// Decision Functions
function makeDecision(decision) {
    const messages = {
        'approve': '수주 승인 처리하시겠습니까?',
        'review': '추가 검토 요청하시겠습니까?',
        'reject': '수주 불가 처리하시겠습니까?'
    };

    if (confirm(messages[decision])) {
        const statusMap = {
            'approve': '승인완료',
            'review': '추가검토',
            'reject': '수주불가'
        };

        const status = statusMap[decision];
        document.getElementById('inqStatus').textContent = status;
        document.getElementById('inqStatus').className = 'value';

        if (decision === 'approve') {
            document.getElementById('inqStatus').style.color = '#00c853';
        } else if (decision === 'review') {
            document.getElementById('inqStatus').style.color = '#ffab00';
        } else {
            document.getElementById('inqStatus').style.color = '#ff5252';
        }

        addChatMessage(`📢 시스템 알림: Inquiry ${document.getElementById('inqId').textContent}이(가) "${status}" 처리되었습니다.`, 'bot');
    }
}
