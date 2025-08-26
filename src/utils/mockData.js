// Mock data for hackathon demo
export const mockUser = {
    id: 'user-001',
    name: 'Raj Kumar',
    email: 'raj@example.com',
    phone: '+91 98765 43210',
    type: 'gig_worker',
    onboardedAt: '2024-01-15',
    profile: {
        age: 28,
        city: 'Mumbai',
        occupation: 'Delivery Partner',
        riskProfile: 'moderate',
    }
};

export const mockIncome = {
    monthly: {
        uber: 30000,
        swiggy: 20000,
        freelance: 15000,
        total: 65000,
    },
    lastSixMonths: [
        { month: 'Aug', amount: 65000 },
        { month: 'Jul', amount: 58000 },
        { month: 'Jun', amount: 71000 },
        { month: 'May', amount: 62000 },
        { month: 'Apr', amount: 55000 },
        { month: 'Mar', amount: 68000 },
    ],
    irregular: [
        { date: '2024-08-15', source: 'Bonus', amount: 5000 },
        { date: '2024-07-20', source: 'Referral', amount: 2000 },
    ]
};

export const mockDebts = [
    {
        id: 'debt-001',
        type: 'bnpl',
        provider: 'Amazon Pay Later',
        item: 'Laptop',
        principal: 45000,
        emi: 2500,
        remainingMonths: 18,
        startDate: '2024-01-01',
        status: 'active',
        interestRate: 0,
    },
    {
        id: 'debt-002',
        type: 'bnpl',
        provider: 'Flipkart Pay Later',
        item: 'Phone',
        principal: 25000,
        emi: 1500,
        remainingMonths: 10,
        startDate: '2024-03-01',
        status: 'active',
        interestRate: 0,
    },
    {
        id: 'debt-003',
        type: 'credit_card',
        provider: 'HDFC Credit Card',
        outstanding: 18000,
        minimumPayment: 3000,
        dueDate: '2024-09-05',
        status: 'active',
        interestRate: 3.5,
    },
    {
        id: 'debt-004',
        type: 'personal_loan',
        provider: 'Paytm Postpaid',
        outstanding: 5000,
        emi: 500,
        remainingMonths: 10,
        status: 'active',
        interestRate: 2,
    }
];

export const mockExpenses = {
    fixed: [
        { category: 'Rent', amount: 12000, day: 1 },
        { category: 'Internet', amount: 1200, day: 5 },
        { category: 'Phone', amount: 500, day: 10 },
        { category: 'Electricity', amount: 1500, day: 15 },
    ],
    variable: [
        { category: 'Food', avgMonthly: 8000 },
        { category: 'Transport/Fuel', avgMonthly: 3000 },
        { category: 'Entertainment', avgMonthly: 2000 },
        { category: 'Healthcare', avgMonthly: 1000 },
    ],
    recent: [
        { date: '2024-08-25', category: 'Food', amount: 350, vendor: 'Swiggy' },
        { date: '2024-08-24', category: 'Fuel', amount: 500, vendor: 'HP Petrol' },
        { date: '2024-08-23', category: 'Entertainment', amount: 1200, vendor: 'Netflix Yearly' },
    ]
};

export const mockTax = {
    currentYear: {
        estimatedIncome: 780000, // 65k * 12
        taxableIncome: 530000, // After standard deduction
        estimatedTax: 37500,
        tds: 0,
        advance: 9375, // Quarterly
    },
    deductions: {
        available: [
            { section: '80C', limit: 150000, claimed: 50000, items: ['PPF', 'Insurance'] },
            { section: '80D', limit: 25000, claimed: 15000, items: ['Health Insurance'] },
            { section: 'Standard', limit: 50000, claimed: 50000, items: ['Standard Deduction'] },
        ],
        suggested: [
            { item: 'Internet Bill', amount: 14400, category: 'Business Expense', savings: 4320 },
            { item: 'Phone Bill', amount: 6000, category: 'Business Expense', savings: 1800 },
            { item: 'Fuel', amount: 36000, category: 'Business Expense', savings: 10800 },
            { item: 'Vehicle Maintenance', amount: 12000, category: 'Business Expense', savings: 3600 },
        ]
    }
};

export const mockSavings = {
    emergency: {
        target: 195000, // 3 months expenses
        current: 5000,
        percentage: 2.6,
        monthlyTarget: 5000,
    },
    goals: [
        {
            name: 'New Bike',
            target: 80000,
            saved: 15000,
            deadline: '2025-03-01',
            monthlyRequired: 8125,
            priority: 'medium',
        },
        {
            name: 'Marriage Fund',
            target: 500000,
            saved: 25000,
            deadline: '2026-12-01',
            monthlyRequired: 17857,
            priority: 'low',
        },
    ],
    investments: [
        { type: 'PPF', amount: 50000, returns: 7.1 },
        { type: 'FD', amount: 20000, returns: 6.5 },
        { type: 'Mutual Funds', amount: 10000, returns: -2.3 }, // Current market value
    ]
};

export const mockHealthScore = {
    overall: 72,
    breakdown: {
        debtToIncome: { score: 65, status: 'warning', ratio: 0.35 },
        savings: { score: 45, status: 'danger', ratio: 0.02 },
        taxCompliance: { score: 85, status: 'safe', ratio: 0.95 },
        emergencyFund: { score: 25, status: 'danger', ratio: 0.026 },
        spending: { score: 70, status: 'warning', ratio: 0.68 },
    },
    trend: [
        { month: 'Mar', score: 68 },
        { month: 'Apr', score: 70 },
        { month: 'May', score: 65 },
        { month: 'Jun', score: 71 },
        { month: 'Jul', score: 74 },
        { month: 'Aug', score: 72 },
    ]
};

export const mockAlerts = [
    {
        id: 'alert-001',
        type: 'danger',
        title: 'High Debt Risk',
        message: 'Your debt-to-income ratio is 35%. Consider pausing new purchases.',
        timestamp: new Date().toISOString(),
        read: false,
    },
    {
        id: 'alert-002',
        type: 'warning',
        title: 'Tax Payment Due',
        message: 'Advance tax payment of ₹9,375 due by Sept 15',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        read: false,
    },
    {
        id: 'alert-003',
        type: 'info',
        title: 'Savings Milestone',
        message: 'You saved ₹2,000 this week! Keep it up!',
        timestamp: new Date(Date.now() - 172800000).toISOString(),
        read: true,
    },
];

// AI Chat responses (pre-defined for demo)
export const mockAIResponses = {
    'can i afford': {
        iphone: "❌ Not recommended. An iPhone EMI of ₹5,000 would push your debt-to-income ratio to 43%. Wait 3 months after clearing your Paytm loan.",
        bike: "⚠️ Risky. A bike loan of ₹3,000/month is possible, but you should first build your emergency fund to ₹20,000.",
        vacation: "✅ Yes! A ₹15,000 vacation is affordable if you save ₹5,000 for the next 3 months.",
    },
    'tax': {
        save: "You can save ₹20,520 in taxes by claiming: Internet (₹14,400), Phone (₹6,000), and Fuel (₹36,000) as business expenses.",
        deadline: "Next advance tax payment of ₹9,375 is due on September 15, 2024.",
        deduction: "You've used ₹50,000 of ₹1,50,000 limit in 80C. Consider ELSS funds for the remaining ₹1,00,000.",
    },
    'savings': {
        how: "Based on your spending, you can save ₹8,000/month by: Reducing entertainment by ₹1,000, Food delivery by ₹2,000, and setting auto-debit for ₹5,000.",
        emergency: "⚠️ Your emergency fund is only 2.6% of target. You need ₹1,90,000 more. Save ₹10,000/month to build it in 19 months.",
    },
    'debt': {
        reduce: "Pay ₹5,000 extra on your Credit Card (highest interest). This saves ₹3,200 in interest and clears debt 4 months faster.",
        consolidate: "Consider a personal loan at 12% to clear credit card debt at 42% APR. You'll save ₹8,500 in interest.",
    }
};

// Function to simulate real-time updates
export const getRealtimeData = () => ({
    ...mockHealthScore,
    overall: mockHealthScore.overall + Math.floor(Math.random() * 5) - 2,
    timestamp: new Date().toISOString(),
});

// Function to simulate adding a new loan
export const simulateNewLoan = (loanDetails) => {
    const { amount, emi, months } = loanDetails;
    const currentTotalEMI = mockDebts.reduce((sum, debt) => sum + (debt.emi || 0), 0);
    const newTotalEMI = currentTotalEMI + emi;
    const monthlyIncome = mockIncome.monthly.total;
    const newDebtRatio = newTotalEMI / monthlyIncome;

    return {
        approved: newDebtRatio < 0.4,
        newRatio: newDebtRatio,
        impact: {
            before: (currentTotalEMI / monthlyIncome * 100).toFixed(1),
            after: (newDebtRatio * 100).toFixed(1),
        },
        recommendation: newDebtRatio > 0.4
            ? "❌ High Risk: This loan would put you in the danger zone."
            : newDebtRatio > 0.3
                ? "⚠️ Proceed with Caution: You're approaching your debt limit."
                : "✅ Safe: You can afford this loan comfortably.",
        alternative: newDebtRatio > 0.4
            ? `Consider a smaller loan of ₹${Math.floor((0.35 * monthlyIncome - currentTotalEMI) * months)}`
            : null
    };
};
