import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { FirebaseOrderRepository } from '../../infrastructure/repositories/FirebaseOrderRepository';
import { GetUserOrdersUseCase } from '../../core/usecases/GetUserOrdersUseCase';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, ChefHat, Package, MapPin } from 'lucide-react';

export default function OrdersPage() {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;

        const repo = new FirebaseOrderRepository();
        const useCase = new GetUserOrdersUseCase(repo);

        const unsubscribe = useCase.execute(user.id, (userOrders) => {
            setOrders(userOrders);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'preparing': return 'bg-blue-100 text-blue-800';
            case 'ready': return 'bg-green-100 text-green-800';
            case 'completed': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending': return <Clock size={16} />;
            case 'preparing': return <ChefHat size={16} />;
            case 'ready': return <CheckCircle size={16} />;
            case 'completed': return <Package size={16} />;
            default: return <Clock size={16} />;
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'pending': return 'Pendiente';
            case 'preparing': return 'Preparando';
            case 'ready': return 'Listo para recoger';
            case 'completed': return 'Entregado';
            default: return status;
        }
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Cargando pedidos...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
                    <Link to="/" className="text-gray-600 hover:text-gray-900 mr-4">
                        <ArrowLeft size={24} />
                    </Link>
                    <h1 className="text-xl font-bold text-gray-900">Mis Pedidos</h1>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {orders.length === 0 ? (
                    <div className="text-center py-12">
                        <Package size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No tienes pedidos aún</h3>
                        <p className="text-gray-500 mb-6">¡Ordena algo delicioso del menú!</p>
                        <Link to="/menu" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                            Ir al Menú
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                                <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                                    <div>
                                        <span className="text-xs font-bold text-gray-500">#{order.id.slice(-6)}</span>
                                        <p className="text-xs text-gray-400">{order.createdAt.toLocaleString()}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1 ${getStatusColor(order.status)}`}>
                                        {getStatusIcon(order.status)}
                                        {getStatusText(order.status)}
                                    </span>
                                </div>

                                <div className="p-4">
                                    {order.type === 'delivery' && (
                                        <div className="mb-3 flex items-center gap-2 text-sm text-blue-700 bg-blue-50 p-2 rounded">
                                            <MapPin size={16} />
                                            <span>Entrega en: <strong>{order.classroom}</strong></span>
                                        </div>
                                    )}

                                    <ul className="space-y-2">
                                        {order.items.map((item, idx) => (
                                            <li key={idx} className="flex justify-between text-sm">
                                                <span className="text-gray-800"><span className="font-bold">{item.quantity}x</span> {item.name}</span>
                                                <span className="text-gray-600">${item.price * item.quantity}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
                                        <span className="font-medium text-gray-900">Total</span>
                                        <span className="text-xl font-bold text-blue-600">${order.total}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
