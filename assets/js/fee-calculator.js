/**
 * Fee Calculator
 * Calculate examination fees based on selected subjects
 */

class FeeCalculator {
    constructor() {
        this.theoryFee = 500;
        this.practicalFee = 300;
        this.theoryCount = 0;
        this.practicalCount = 0;
        this.totalFee = 0;
    }
    
    // Calculate fee based on subject counts
    calculate(theoryCount, practicalCount) {
        this.theoryCount = theoryCount;
        this.practicalCount = practicalCount;
        this.totalFee = (theoryCount * this.theoryFee) + (practicalCount * this.practicalFee);
        return this.totalFee;
    }
    
    // Get breakdown
    getBreakdown() {
        return {
            theoryCount: this.theoryCount,
            practicalCount: this.practicalCount,
            theoryFee: this.theoryCount * this.theoryFee,
            practicalFee: this.practicalCount * this.practicalFee,
            totalFee: this.totalFee
        };
    }
    
    // Format currency
    formatCurrency(amount) {
        return '₹' + amount.toLocaleString('en-IN');
    }
}

// Create global instance
const feeCalculator = new FeeCalculator();

// Update fee display
function updateFeeDisplay() {
    const theoryCheckboxes = document.querySelectorAll('.theory-checkbox:checked');
    const practicalCheckboxes = document.querySelectorAll('.practical-checkbox:checked');
    
    const theoryCount = theoryCheckboxes.length;
    const practicalCount = practicalCheckboxes.length;
    
    feeCalculator.calculate(theoryCount, practicalCount);
    const breakdown = feeCalculator.getBreakdown();
    
    // Update display elements
    document.getElementById('theoryCount').textContent = breakdown.theoryCount;
    document.getElementById('practicalCount').textContent = breakdown.practicalCount;
    document.getElementById('theoryFee').textContent = breakdown.theoryFee;
    document.getElementById('practicalFee').textContent = breakdown.practicalFee;
    document.getElementById('totalFee').textContent = breakdown.totalFee;
}
