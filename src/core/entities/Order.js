export class Order {
    constructor(id, userId, items, total, status = 'pending', createdAt = new Date(), type = 'pickup') {
        this.id = id;
        this.userId = userId;
        this.items = items; // Array of { productId, quantity, price }
        this.total = total;
        this.status = status; // 'pending', 'preparing', 'ready', 'completed', 'cancelled'
        this.createdAt = createdAt;
        this.type = type; // 'pickup', 'delivery'
    }
}
