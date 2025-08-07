type Product = {
    readonly id: string;
    name: string;
    price: number;
}
type OrderItem = {
    product: Product;
    quantity: number;
}
type Order = {
    orderId: string;
    customerName: string;
    items: OrderItem[];
    note?: string;
}

function calculateOrderTotal(order: Order): number {
    return order.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
}
function printOrderSummary(order: Order): void {
    const total = calculateOrderTotal(order);
    console.log(`Đơn hàng: ${order.orderId}`);
    console.log(`Khách hàng: ${order.customerName}`);
    console.log(`Sản phẩm:`);
    order.items.forEach(item => {
        console.log(`- ${item.product.name} x ${item.quantity} : ${(item.product.price*item.quantity).toFixed(3)} VNĐ`);
    });
    console.log(`Tổng cộng: ${total.toFixed(3)} VNĐ`);
    if (order.note) {
        console.log(`Ghi chú: ${order.note}`);
    }
}
const order: Order = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        { product: { id: "P001", name: "Áo sơ mi 1", price: 100 }, quantity: 2 },
        { product: { id: "P002", name: "Quần tây 2", price: 200 }, quantity: 1 }
    ],
    note: "Giao hàng sau 18h"
};
printOrderSummary(order);

