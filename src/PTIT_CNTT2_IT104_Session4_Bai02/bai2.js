"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let scores = [8.5, 7.2, 9.0, 6.8, 8.0, 7.5, 9.5, 6.9, 8.3, 7.8];
let total = 0;
scores.forEach(score => {
    total += score;
});
let average = total / scores.length;
console.log(`Điểm trung bình: ${average}`);
//# sourceMappingURL=bai2.js.map