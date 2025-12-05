export class UpdateOrderStatusUseCase {
    constructor(orderRepository) {
        this.orderRepository = orderRepository;
    }

    async execute(orderId, status) {
        return this.orderRepository.updateStatus(orderId, status);
    }
}
