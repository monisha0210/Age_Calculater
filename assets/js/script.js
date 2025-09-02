function calculateAge() {
    let day = parseInt(document.getElementById('day').value);
    let month = parseInt(document.getElementById('month').value);
    let year = parseInt(document.getElementById('year').value);
    let result = document.getElementById('result');

    // Input Validation
    if (!day || !month || !year || month > 12 || day > 31 || year > new Date().getFullYear()) {
        result.innerHTML = "Please enter a valid Date of Birth.";
        result.style.color = "red";
        return;
    }

    let today = new Date();
    let birthDate = new Date(year, month - 1, day);

    if (birthDate > today) {
        result.innerHTML = "Date of Birth cannot be in the future.";
        result.style.color = "red";
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerHTML = `You are ${years} years, ${months} months, and ${days} days old.`;
    result.style.color = "#333";
}