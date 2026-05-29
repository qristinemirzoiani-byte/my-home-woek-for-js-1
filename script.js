const inputField = document.getElementById('scoreInput');
const btn = document.getElementById('checkBtn');
const message = document.getElementById('resultMessage');


function isValidScore(score) {
    if (score !== 0 && !score) {
        console.warn("Warning: no score provided.");
        return false;
    }
    if (typeof score === 'number' && score >= 0 && score <= 100) {
        return true;
    }
    return false;
}

function getLetterGrade(score, passingScore = 50) {
    if (!isValidScore(score)) return "Invalid";

    if (score >= 90) return "A";
    if (score >= 75) return "B";
    if (score >= 60) return "C";
    return score >= passingScore ? "D" : "F";
}


btn.addEventListener('click', function() {
    const rawValue = inputField.value.trim(); 
    let finalScore;
    if (rawValue === "") {
        finalScore = ""; 
    } else {
        finalScore = Number(rawValue);
    }

    const isCorrect = isValidScore(finalScore);

    if (isCorrect) {
        const grade = getLetterGrade(finalScore);
        message.textContent = `✅ The letter grade is: ${grade}`;
        message.style.color = 'green';
    } else {
        message.textContent = "❌ Invalid score. Please enter a number between 0 and 100.";
        message.style.color = 'red';
    }
});

// part 2

const calculateAverage = (s1, s2, s3, s4 = 0, count = 3) => {
    return (s1 + s2 + s3 + s4) / count;
}
console.log(calculateAverage(80, 90, 70)); // 80
console.log(calculateAverage(80, 90, 70, 85)); // 81.25
console.log(calculateAverage(80, 90, 70, 85, 4)); // 81.25

const calculateWeightedScore = (exam, homework, bonus = 0) => {
    const finalScore = (exam * 0.6) + (homework * 0.4) + bonus;
    return finalScore.toFixed(2);
}
console.log(calculateWeightedScore(85, 90)); // 87.00
console.log(calculateWeightedScore(85, 90, 5)); // 92.00
console.log(calculateWeightedScore(85, 90, 5)); // 92.00

const isEligibleForRetake = (score, attendance) => {
    return score < 60 && attendance >= 75;
};
console.log(isEligibleForRetake(55, 80)); // true
console.log(isEligibleForRetake(55, 70)); // false
console.log(isEligibleForRetake(65, 80)); // false

// part 3
const processScore = function(score, callback) {
    if (!isValidScore(score)) {
    console.log("Error: invalid score.");
    return null; 
    }
    return callback(score);
}
console.log(processScore(78, getLetterGrade)); // "C"
console.log(processScore(78, score => score >= 60 ? "Pass" : "Fail")); // "Pass"
console.log(processScore(150, getLetterGrade)); // null (invalid score)

function applyToAll(s1, s2, s3, callback) {
    console.log("Score " + s1 + ": " + processScore(s1, callback));
    console.log("Score " + s2 + ": " + processScore(s2, callback));
    console.log("Score " + s3 + ": " + processScore(s3, callback));
}
applyToAll(55, 72, 91, getLetterGrade);
applyToAll(55, 72, 91, score => score >= 60 ? "Pass" : "Fail");

// part 4
function createTracker(subjectName, passingScore = 60) {
    let count   = 0;
    let total   = 0;
    let highest = 0;
    let lowest  = 100;

    return function(score) {
        if (!isValidScore(score)) {
        console.log(`[${subjectName}]  Error: invalid score, not recorded.`);
        return; 
    }
        count++;
        total += score;
        if (score > highest) highest = score;
        if (score < lowest) lowest = score;
        let avg = (total / count).toFixed(2);
        let status = score >= passingScore ? "Pass" : "Fail";
        console.log(`[${subjectName}]  #${count}   score: ${score}   avg: ${avg}   high: ${highest}   low: ${lowest}   → ${status}`);
    };

}
console.log("\n--- Part 4 Tests ---");
const mathTracker = createTracker("Math");
mathTracker(85);
mathTracker(92);
mathTracker(78);
mathTracker(101);
const englishTracker = createTracker("English", 55);
englishTracker(70);
englishTracker(50);
englishTracker(60);
englishTracker(-5);
// part 5
function printStudentReport(name, exam, homework, attendance, bonus = 0) {
    let finalScoreString = calculateWeightedScore(exam, homework, bonus);
    let finalScoreNumber = Number(finalScoreString); 
    if (!isValidScore(finalScoreNumber)) {
    console.log(`Error: Invalid final score calculated for ${name}.`);
    return;
    }
    let grade = getLetterGrade(finalScoreNumber);
    let retakeStatus = isEligibleForRetake(finalScoreNumber, attendance) ? "Yes" : "No";
    console.log(`
====================================
Student:   ${name}
------------------------------------
Exam:       ${exam}    (weight: 60%)
Homework:   ${homework}    (weight: 40%)
Bonus:       ${bonus}    pts
Final score: ${finalScoreString}
Grade:       ${grade}
Attendance:  ${attendance}%
Retake:      ${retakeStatus}
====================================
`);
}

printStudentReport("Petra Novak", 74, 88, 82, 3);
// == ამოწმებს მხოლოდ მნიშვნელობას, ხოლო === ამოწმებს მნიშვნელობასაც და ტიპსაც. 
// თუ მნიშვნელობა და ტიპი ერთნაირია, მაშინ true დააბრუნებს, წინააღმდეგ შემთხვევაში false.
printStudentReport("Luka Horvat", 59, 65, 78);
printStudentReport("Ana Kovač", 45, 55, 80, 5);
printStudentReport("Marko Jurić", 85, 90, 95, 10);
