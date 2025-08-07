"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
;
let listProducts = [
    {
        id: "A1",
        name: "Áo sơ mi",
        price: 300,
        category: {
            id: "B1",
            name: "Thời trang nam"
        },
        discount: 60
    },
    {
        id: "A2",
        name: "Giày thể thao",
        price: 500,
        category: {
            id: "C1",
            name: "Giày dép"
        },
        discount: 50
    },
    {
        id: "A3",
        name: "Váy",
        price: 200,
        category: {
            id: "B2",
            name: "Thời trang nữ"
        }
    }
];
const getFinalPrice = (product) => {
    if (product.discount) {
        return product.price - product.discount;
    }
    return product.price;
};
function printProductInfo(product) {
    console.log(`Tên: ${product.name}\nGiá gốc: ${product.price.toFixed(3)}\nGiá sau giảm: ${getFinalPrice(product).toFixed(3)} VNĐ \nDanh mục: ${product.category.name}\n`);
}
if (listProducts[0])
    printProductInfo(listProducts[0]);
if (listProducts[1])
    printProductInfo(listProducts[1]);
if (listProducts[2])
    printProductInfo(listProducts[2]);
//# sourceMappingURL=bai6.js.map