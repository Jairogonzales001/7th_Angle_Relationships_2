// State Management
let currentPhase = 1;
let totalPhases = 5;
let guidedExercisesDone = 0;
let independentScore = 0;
let independentAnswered = 0;

// Independent Practice Answers
const independentAnswers = [50, 40, 10, 50, 27, 17, 10, 20, 21, 180];

let studentAnswers = {};

// Phase Navigation
function updateProgress() {
    const progress = ((currentPhase - 1) / (totalPhases - 1)) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = Math.round(progress) + '%';

    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index + 1 < currentPhase) {
            dot.classList.add('completed');
        } else if (index + 1 === currentPhase) {
            dot.classList.add('active');
        }
    });
}

function showPhase(phase) {
    document.querySelectorAll('.content-card').forEach(card => {
        card.classList.remove('active');
    });
    document.getElementById('phase' + phase).classList.add('active');
    currentPhase = phase;
    updateProgress();
}

function nextPhase() {
    if (currentPhase < totalPhases) {
        showPhase(currentPhase + 1);
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        showPhase(currentPhase - 1);
    }
}

// Exercise 1: Algebraic Supplementary (2x+15)+(3x-10)=180
function checkStep1Ex1() {
    const coef = document.getElementById('ex1-coef');
    const constant = document.getElementById('ex1-const');
    const result = document.getElementById('ex1-result1');

    if (parseInt(coef.value) === 5 && parseInt(constant.value) === 5) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex1-step1').classList.remove('active');
        document.getElementById('ex1-step1').classList.add('completed');
        document.getElementById('ex1-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (2x+3x=? and 15+(-10)=?)';
    }
}

function checkStep2Ex1() {
    const input = document.getElementById('ex1-x');
    const result = document.getElementById('ex1-result2');

    if (parseInt(input.value) === 35) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex1-step2').classList.remove('active');
        document.getElementById('ex1-step2').classList.add('completed');
        document.getElementById('ex1-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (5x=175, x=?)';
    }
}

function checkStep3Ex1() {
    const angle1 = document.getElementById('ex1-angle1');
    const angle2 = document.getElementById('ex1-angle2');
    const result = document.getElementById('ex1-result3');

    if (parseInt(angle1.value) === 85 && parseInt(angle2.value) === 95) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex1-step3').classList.remove('active');
        document.getElementById('ex1-step3').classList.add('completed');
        document.getElementById('ex1-step4').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! 2(35)+15=? and 3(35)-10=?';
    }
}

// Exercise 2: Algebraic Complementary (x+14)+(2x-5)=90
function checkStep1Ex2() {
    const coef = document.getElementById('ex2-coef');
    const constant = document.getElementById('ex2-const');
    const result = document.getElementById('ex2-result1');

    if (parseInt(coef.value) === 3 && parseInt(constant.value) === 9) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex2-step1').classList.remove('active');
        document.getElementById('ex2-step1').classList.add('completed');
        document.getElementById('ex2-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (x+2x=? and 14+(-5)=?)';
    }
}

function checkStep2Ex2() {
    const input = document.getElementById('ex2-x');
    const result = document.getElementById('ex2-result2');

    if (parseInt(input.value) === 27) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex2-step2').classList.remove('active');
        document.getElementById('ex2-step2').classList.add('completed');
        document.getElementById('ex2-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (3x=81, x=?)';
    }
}

function checkStep3Ex2() {
    const angle1 = document.getElementById('ex2-angle1');
    const angle2 = document.getElementById('ex2-angle2');
    const result = document.getElementById('ex2-result3');

    if (parseInt(angle1.value) === 41 && parseInt(angle2.value) === 49) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex2-step3').classList.remove('active');
        document.getElementById('ex2-step3').classList.add('completed');
        document.getElementById('ex2-step4').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! 27+14=? and 2(27)-5=?';
    }
}

// Exercise 3: Triangle x+(x+20)+(2x-8)=180
function checkStep1Ex3() {
    const coef = document.getElementById('ex3-coef');
    const constant = document.getElementById('ex3-const');
    const result = document.getElementById('ex3-result1');

    if (parseInt(coef.value) === 4 && parseInt(constant.value) === 12) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex3-step1').classList.remove('active');
        document.getElementById('ex3-step1').classList.add('completed');
        document.getElementById('ex3-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (x+x+2x=? and 20+(-8)=?)';
    }
}

function checkStep2Ex3() {
    const input = document.getElementById('ex3-x');
    const result = document.getElementById('ex3-result2');

    if (parseInt(input.value) === 42) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex3-step2').classList.remove('active');
        document.getElementById('ex3-step2').classList.add('completed');
        document.getElementById('ex3-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (4x=168, x=?)';
    }
}

function checkStep3Ex3() {
    const angle1 = document.getElementById('ex3-angle1');
    const angle2 = document.getElementById('ex3-angle2');
    const angle3 = document.getElementById('ex3-angle3');
    const result = document.getElementById('ex3-result3');

    if (parseInt(angle1.value) === 42 && parseInt(angle2.value) === 62 && parseInt(angle3.value) === 76) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex3-step3').classList.remove('active');
        document.getElementById('ex3-step3').classList.add('completed');
        document.getElementById('ex3-step4').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! x=42, x+20=?, 2(42)-8=?';
    }
}

// Exercise 4: Vertical Angles (4x-20)=(2x+10)
function checkStep1Ex4() {
    const coef = document.getElementById('ex4-coef');
    const result = document.getElementById('ex4-result1');

    if (parseInt(coef.value) === 2) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex4-step1').classList.remove('active');
        document.getElementById('ex4-step1').classList.add('completed');
        document.getElementById('ex4-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (4x-2x=?)';
    }
}

function checkStep2Ex4() {
    const input = document.getElementById('ex4-x');
    const result = document.getElementById('ex4-result2');

    if (parseInt(input.value) === 15) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex4-step2').classList.remove('active');
        document.getElementById('ex4-step2').classList.add('completed');
        document.getElementById('ex4-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (2x=30, x=?)';
    }
}

function checkStep3Ex4() {
    const angle = document.getElementById('ex4-angle');
    const result = document.getElementById('ex4-result3');

    if (parseInt(angle.value) === 40) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex4-step3').classList.remove('active');
        document.getElementById('ex4-step3').classList.add('completed');
        document.getElementById('ex4-step4').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! 4(15)-20=? or 2(15)+10=?';
    }
}

// Complete Exercise
function completeExercise(exerciseNum) {
    guidedExercisesDone++;

    if (exerciseNum < 4) {
        document.getElementById('exercise' + exerciseNum).style.display = 'none';
        document.getElementById('exercise' + (exerciseNum + 1)).style.display = 'block';
    }

    if (guidedExercisesDone >= 4) {
        document.getElementById('phase3Next').disabled = false;
    }
}

// Independent Practice
function checkIndependent(problem) {
    const input = document.getElementById(`ind${problem}-input`);
    const resultEl = document.getElementById(`ind${problem}-result`);
    const submitBtn = input.parentElement.querySelector('.submit-btn');

    if (resultEl.textContent !== '') return;

    const userAnswer = parseInt(input.value);
    const correctAnswer = independentAnswers[problem - 1];
    const isCorrect = userAnswer === correctAnswer;

    studentAnswers[problem] = {
        userAnswer: userAnswer,
        correctAnswer: correctAnswer,
        isCorrect: isCorrect
    };

    input.disabled = true;
    submitBtn.disabled = true;

    if (isCorrect) {
        resultEl.textContent = '✅';
        input.style.borderColor = '#10b981';
        input.style.backgroundColor = '#d1fae5';
        independentScore++;
    } else {
        resultEl.textContent = '❌';
        input.style.borderColor = '#ef4444';
        input.style.backgroundColor = '#fee2e2';
        const correctSpan = document.createElement('span');
        correctSpan.style.color = '#10b981';
        correctSpan.style.marginLeft = '10px';
        correctSpan.style.fontWeight = '600';
        correctSpan.textContent = `(Answer: ${correctAnswer})`;
        resultEl.parentElement.appendChild(correctSpan);
    }

    independentAnswered++;
    document.getElementById('independentScore').textContent = independentScore;

    if (independentAnswered >= 10) {
        document.getElementById('finalScore').style.display = 'block';
        document.getElementById('finalScoreNumber').textContent = independentScore + '/10';
        document.getElementById('phase4Next').disabled = false;
        document.getElementById('overallScore').textContent = (4 + independentScore) + '/14';
    }
}

// Print Results
function printResults() {
    const resultsContainer = document.getElementById('printIndependentResults');
    const problemTexts = [
        '(x+30)+(2x)=180',
        '(x-10)+(x+20)=90',
        '(3x+5)=(5x-15)',
        'x+x+(x+30)=180',
        '(4x-12)+(2x+30)=180',
        '(2x+5)+(3x)=90',
        '(6x-8)=(4x+12)',
        '(2x)+(3x)+(4x)=180',
        '(5x+10)+(3x+2)=180',
        'Verify: (2x+15)+(3x-10) when x=25'
    ];

    let resultsHTML = '';

    for (let i = 1; i <= 10; i++) {
        const answer = studentAnswers[i];
        const isCorrect = answer ? answer.isCorrect : false;
        const userAns = answer ? answer.userAnswer : 'N/A';
        const correctAns = independentAnswers[i - 1];

        resultsHTML += `
            <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                <span>${i}. ${problemTexts[i-1]}</span>
                <span>${userAns} ${isCorrect ? '✓' : '✗ (Answer: ' + correctAns + ')'}</span>
            </div>
        `;
    }

    resultsContainer.innerHTML = resultsHTML;

    const totalCorrect = 4 + independentScore;
    const percentage = Math.round((totalCorrect / 14) * 100);
    document.getElementById('printFinalScore').textContent = totalCorrect + '/14';
    document.getElementById('printPercentage').textContent = percentage + '%';

    window.print();
}

// Print Worksheet
function printWorksheet() {
    document.body.classList.add('printing-worksheet');
    window.print();
    setTimeout(() => {
        document.body.classList.remove('printing-worksheet');
    }, 100);
}

// Restart Lesson
function restartLesson() {
    currentPhase = 1;
    guidedExercisesDone = 0;
    independentScore = 0;
    independentAnswered = 0;
    studentAnswers = {};

    // Reset Exercise displays
    document.getElementById('exercise1').style.display = 'block';
    document.getElementById('exercise2').style.display = 'none';
    document.getElementById('exercise3').style.display = 'none';
    document.getElementById('exercise4').style.display = 'none';

    // Reset all steps
    for (let ex = 1; ex <= 4; ex++) {
        for (let step = 1; step <= 4; step++) {
            const stepEl = document.getElementById(`ex${ex}-step${step}`);
            if (stepEl) {
                stepEl.classList.remove('completed', 'visible', 'active');
                if (step === 1) {
                    stepEl.classList.add('visible', 'active');
                }
            }
        }
    }

    // Reset all inputs
    const inputIds = [
        'ex1-coef', 'ex1-const', 'ex1-x', 'ex1-angle1', 'ex1-angle2',
        'ex2-coef', 'ex2-const', 'ex2-x', 'ex2-angle1', 'ex2-angle2',
        'ex3-coef', 'ex3-const', 'ex3-x', 'ex3-angle1', 'ex3-angle2', 'ex3-angle3',
        'ex4-coef', 'ex4-x', 'ex4-angle'
    ];
    inputIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    // Reset result badges
    const resultIds = [
        'ex1-result1', 'ex1-result2', 'ex1-result3',
        'ex2-result1', 'ex2-result2', 'ex2-result3',
        'ex3-result1', 'ex3-result2', 'ex3-result3',
        'ex4-result1', 'ex4-result2', 'ex4-result3'
    ];
    resultIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.className = 'result-badge';
            el.textContent = '';
        }
    });

    // Reset independent practice
    for (let i = 1; i <= 10; i++) {
        const input = document.getElementById(`ind${i}-input`);
        const resultEl = document.getElementById(`ind${i}-result`);
        const submitBtn = input.parentElement.querySelector('.submit-btn');

        input.disabled = false;
        input.value = '';
        input.style.borderColor = '#e9ecef';
        input.style.backgroundColor = '#fff';
        submitBtn.disabled = false;
        resultEl.textContent = '';

        const container = resultEl.parentElement;
        const addedSpans = container.querySelectorAll('span[style*="color: rgb(16, 185, 129)"]');
        addedSpans.forEach(span => span.remove());
    }

    document.getElementById('independentScore').textContent = '0';
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase3Next').disabled = true;
    document.getElementById('phase4Next').disabled = true;

    showPhase(1);
}

// Enter key support
function setupEnterKeyListeners() {
    for (let i = 1; i <= 10; i++) {
        const input = document.getElementById(`ind${i}-input`);
        if (input) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    checkIndependent(i);
                }
            });
        }
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    setupEnterKeyListeners();

    document.querySelectorAll('.phase-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const phase = parseInt(dot.dataset.phase);
            if (phase <= currentPhase || dot.classList.contains('completed')) {
                showPhase(phase);
            }
        });
    });
});
