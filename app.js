function calculatePerformance() {
    // 1. Retrieve inputs (FIXED: Get .value first; Name is a string, not a float)
    const name = document.getElementById('studentName').value.trim();
    const g1 = document.getElementById('grade1').value;
    const g2 = document.getElementById('grade2').value;
    const g3 = document.getElementById('grade3').value;
    const outputDiv = document.getElementById('resultsOutput');

    // Simple validation check for missing data
    // (Note: This is technically redundant now that we use isNaN check below, but useful for user experience)
    if (name === "" || g1 === "" || g2 === "" || g3 === "") {
        outputDiv.textContent = "Please ensure the name and all three grades are entered.";
        outputDiv.className = 'fail';
        return;
    }

    // 2. Convert grades to numbers (using parseFloat is safer for input fields)
    // We apply parseFloat here, AFTER retrieving the string value.
    const grade1 = parseFloat(g1);
    const grade2 = parseFloat(g2);
    const grade3 = parseFloat(g3);

    // Basic numerical validation check (Checks for NaNs, negatives, and non-numeric characters)
    if (isNaN(grade1) || isNaN(grade2) || isNaN(grade3) || grade1 < 0 || grade2 < 0 || grade3 < 0) {
        outputDiv.textContent = "Please enter valid, non-negative numbers (0-100) for all grades.";
        outputDiv.className = 'fail';
        return;
    }

    // 3. Calculate the average
    const total = grade1 + grade2 + grade3;
    const average = total / 3;

    // 4. Conditional Output Check
    let message = "";
    
    // Check if average is 70 or higher
    if (average >= 70) {
        message = `Congratulations ${name}, you passed! (Average: ${average.toFixed(1)})`;
        outputDiv.className = 'resultsOutput pass'; // Apply pass styling
    } else {
        message = `Keep practicing ${name}. (Average: ${average.toFixed(1)})`;
        outputDiv.className = 'resultsOutput fail'; // Apply fail styling
    }

    // 5. Display the result
    outputDiv.textContent = message;
}