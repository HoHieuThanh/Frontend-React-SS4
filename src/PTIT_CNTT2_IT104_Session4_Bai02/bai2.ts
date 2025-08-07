let scores: number[] = [8.5, 7.2, 9.0, 6.8, 8.0, 7.5, 9.5, 6.9, 8.3, 7.8];
let total: number = 0;
scores.forEach(score => {
    total += score;
});
let average: number = total / scores.length;
console.log(`Điểm trung bình: ${average}`);