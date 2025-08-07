"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function processInput(input) {
    if (typeof input === 'string') {
        if (!isNaN(Number(input))) {
            const numberValue = Number(input);
            console.log(`Bình phương của ${numberValue} là ${numberValue ** 2}`);
        }
        else {
            const length = input.length;
            let count = 0;
            for (let i = 0; i < length; i++) {
                if (isNaN(Number(input[i])) && String(input[i]).toLowerCase() !== String(input[i]).toUpperCase())
                    count++;
            }
            console.log(count, `ký tự chữ cái`);
        }
    }
    else if (typeof input === 'number') {
        if (input <= 1)
            console.log("Không phải số nguyên tố");
        else {
            let isPrime = true;
            for (let i = 2; i <= Math.sqrt(input); i++) {
                if (input % i === 0) {
                    isPrime = false;
                    break;
                }
            }
            console.log(isPrime ? "Là số nguyên tố" : "Không phải số nguyên tố");
        }
    }
    else if (typeof input === 'boolean') {
        console.log(input ? "Giá trị là true - tiến hành xử lý" : "Giá trị là false - dừng xử lý");
    }
}
processInput("123");
processInput("123abc!");
processInput(7);
processInput(10);
processInput(true);
processInput(false);
//# sourceMappingURL=bai7.js.map