import { useState, useEffect } from 'react';
import { FirebaseOrderRepository } from '../../infrastructure/repositories/FirebaseOrderRepository';
import { GetActiveOrdersUseCase } from '../../core/usecases/GetActiveOrdersUseCase';
import { GetDailyOrdersUseCase } from '../../core/usecases/GetDailyOrdersUseCase';
import { UpdateOrderStatusUseCase } from '../../core/usecases/UpdateOrderStatusUseCase';
import { Clock, CheckCircle, ChefHat, Crown, Truck, ShoppingBag, DollarSign } from 'lucide-react';

export default function KitchenPage() {
    const [orders, setOrders] = useState([]);
    const [dailyOrders, setDailyOrders] = useState([]);

    useEffect(() => {
        const repo = new FirebaseOrderRepository();
        const activeUseCase = new GetActiveOrdersUseCase(repo);
        const dailyUseCase = new GetDailyOrdersUseCase(repo);

        // Subscribe to active orders (Board)
        const unsubscribeActive = activeUseCase.execute((activeOrders) => {
            setOrders(activeOrders);
        });

        // Subscribe to daily orders (Stats)
        const unsubscribeDaily = dailyUseCase.execute((daily) => {
            setDailyOrders(daily);
        });

        return () => {
            unsubscribeActive();
            unsubscribeDaily();
        };
    }, []);

    const handleStatusUpdate = async (orderId, newStatus) => {
        const repo = new FirebaseOrderRepository();
        const useCase = new UpdateOrderStatusUseCase(repo);
        await useCase.execute(orderId, newStatus);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'preparing': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'ready': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const OrderCard = ({ order }) => (
        <div className={`bg-white rounded-lg shadow-md p-4 border-l-4 ${order.status === 'pending' ? 'border-yellow-500' :
            order.status === 'preparing' ? 'border-blue-500' : 'border-green-500'
            } ${order.isPremium ? 'ring-2 ring-yellow-400' : ''}`}>

            {order.isPremium && (
                <div className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded-full w-fit mb-2 flex items-center gap-1">
                    <Crown size={12} /> PREMIUM
                </div>
            )}

            <div className="flex justify-between items-start mb-3">
                <div>
                    <span className="text-xs font-bold text-gray-500">#{order.id.slice(-6)}</span>
                    <p className="text-sm text-gray-500">{order.createdAt.toLocaleTimeString()}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(order.status)}`}>
                    {order.status}
                </span>
            </div>

            {order.type === 'delivery' && (
                <div className="bg-blue-50 text-blue-800 text-sm p-2 rounded mb-3 flex items-center gap-2">
                    <Truck size={16} />
                    <span className="font-bold">Salón: {order.classroom}</span>
                </div>
            )}

            <div className="space-y-2 mb-4">
                {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                        <span className="font-bold text-gray-800">{item.quantity}x {item.name}</span>
                    </div>
                ))}
            </div>

            <div className="flex gap-2 mt-4">
                {order.status === 'pending' && (
                    <button
                        onClick={() => handleStatusUpdate(order.id, 'preparing')}
                        className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2"
                    >
                        <ChefHat size={16} /> Preparar
                    </button>
                )}
                {order.status === 'preparing' && (
                    <button
                        onClick={() => handleStatusUpdate(order.id, 'ready')}
                        className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 flex items-center justify-center gap-2"
                    >
                        <CheckCircle size={16} /> Listo
                    </button>
                )}
                {order.status === 'ready' && (
                    <button
                        onClick={() => handleStatusUpdate(order.id, 'completed')}
                        className="flex-1 bg-gray-800 text-white py-2 rounded hover:bg-gray-900 flex items-center justify-center gap-2"
                    >
                        Entregar
                    </button>
                )}
            </div>
        </div>
    );

    const StatsSummary = () => {
        const totalDailyOrders = dailyOrders.length;
        const totalRevenue = dailyOrders.reduce((sum, o) => sum + o.total, 0);

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <div className="text-gray-500 text-xs font-bold uppercase mb-1">Total Órdenes (Hoy)</div>
                        <div className="text-3xl font-bold text-gray-900">{totalDailyOrders}</div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-full">
                        <ShoppingBag className="text-blue-600" size={24} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <div className="text-gray-500 text-xs font-bold uppercase mb-1">Ventas (Hoy)</div>
                        <div className="text-3xl font-bold text-green-600">${totalRevenue}</div>
                    </div>
                    <div className="p-3 bg-green-50 rounded-full">
                        <DollarSign className="text-green-600" size={24} />
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                    <ChefHat className="text-blue-600" />
                    Tablero de Cocina
                </h1>
                <div className="text-sm text-gray-500">
                    Actualización en tiempo real <span className="inline-block w-2 h-2 bg-green-500 rounded-full ml-1 animate-pulse"></span>
                </div>
            </div>

            <StatsSummary />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Pending Column */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 h-fit">
                    <h2 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
                        <Clock className="text-yellow-500" /> Pendientes ({orders.filter(o => o.status === 'pending').length})
                    </h2>
                    <div className="space-y-4">
                        {orders.filter(o => o.status === 'pending').map(order => (
                            <OrderCard key={order.id} order={order} />
                        ))}
                    </div>
                </div>

                {/* Preparing Column */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 h-fit">
                    <h2 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
                        <ChefHat className="text-blue-500" /> Preparando ({orders.filter(o => o.status === 'preparing').length})
                    </h2>
                    <div className="space-y-4">
                        {orders.filter(o => o.status === 'preparing').map(order => (
                            <OrderCard key={order.id} order={order} />
                        ))}
                    </div>
                </div>

                {/* Ready Column */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 h-fit">
                    <h2 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
                        <CheckCircle className="text-green-500" /> Listos ({orders.filter(o => o.status === 'ready').length})
                    </h2>
                    <div className="space-y-4">
                        {orders.filter(o => o.status === 'ready').map(order => (
                            <OrderCard key={order.id} order={order} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
