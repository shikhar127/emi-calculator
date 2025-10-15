function calculateEMI() {
    // Get input values
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const annualRate = parseFloat(document.getElementById('interestRate').value);
    const loanTenureYears = parseFloat(document.getElementById('loanTenure').value);

    // Validate inputs
    if (!loanAmount || !annualRate || !loanTenureYears) {
        alert('Please fill in all fields with valid numbers');
        return;
    }

    if (loanAmount <= 0 || annualRate <= 0 || loanTenureYears <= 0) {
        alert('All values must be greater than 0');
        return;
    }

    // Calculate EMI using the formula:
    // EMI = [P x R x (1+R)^N] / [(1+R)^N-1]
    // Where:
    // P = Principal loan amount
    // R = Monthly interest rate (annual rate / 12 / 100)
    // N = Number of monthly installments (years * 12)

    const monthlyRate = annualRate / 12 / 100;
    const numberOfMonths = loanTenureYears * 12;

    let emi;
    if (monthlyRate === 0) {
        // If interest rate is 0, EMI is simply principal / number of months
        emi = loanAmount / numberOfMonths;
    } else {
        // EMI formula
        const powerTerm = Math.pow(1 + monthlyRate, numberOfMonths);
        emi = (loanAmount * monthlyRate * powerTerm) / (powerTerm - 1);
    }

    // Calculate total amount and interest
    const totalAmount = emi * numberOfMonths;
    const totalInterest = totalAmount - loanAmount;

    // Display results
    document.getElementById('emiAmount').textContent = formatCurrency(emi);
    document.getElementById('totalInterest').textContent = formatCurrency(totalInterest);
    document.getElementById('totalAmount').textContent = formatCurrency(totalAmount);

    // Calculate percentages for chart
    const principalPercent = (loanAmount / totalAmount) * 100;
    const interestPercent = (totalInterest / totalAmount) * 100;

    // Update chart
    document.getElementById('principalBar').style.width = principalPercent + '%';
    document.getElementById('interestBar').style.width = interestPercent + '%';
    document.getElementById('principalPercent').textContent = principalPercent.toFixed(1) + '%';
    document.getElementById('interestPercent').textContent = interestPercent.toFixed(1) + '%';

    // Show results
    document.getElementById('results').classList.remove('hidden');

    // Scroll to results
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function formatCurrency(amount) {
    return '₹' + amount.toLocaleString('en-IN', {
        maximumFractionDigits: 0,
        minimumFractionDigits: 0
    });
}

// Allow Enter key to trigger calculation
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                calculateEMI();
            }
        });
    });
});
