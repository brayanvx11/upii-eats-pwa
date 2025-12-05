import { Order } from '../entities/Order';

export class CreateOrderUseCase {
    constructor(orderRepository) {
        this.orderRepository = orderRepository;
    }

    async execute(userId, items, total) {
        const order = new Order(null, userId, items, total);
        return this.orderRepository.create(order);
    }
}
