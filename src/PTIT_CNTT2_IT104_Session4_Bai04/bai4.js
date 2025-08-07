"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function handleUnionType(value) {
    if (typeof value === 'string') {
        console.log(`Chuỗi có ${value.length} ký tự`);
    }
    else {
        if (value % 2 === 0) {
            console.log(`Số chẵn`);
        }
        else {
            console.log(`Số lẻ`);
        }
    }
}
handleUnionType("Hello");
handleUnionType(2);
handleUnionType(3);
//# sourceMappingURL=bai4.js.map