import { useState, useEffect } from 'react';
import { FirebaseOrderRepository } from '../../infrastructure/repositories/FirebaseOrderRepository';
import { GetActiveOrdersUseCase } from '../../core/usecases/GetActiveOrdersUseCase';
import { BarChart, DollarSign, ShoppingBag, TrendingUp, Clock, CheckCircle } from 'lucide-react';

export default function KitchenStats() {
    const [stats, setStats] = useState({
        totalOrders: 0,
        totalRevenue: 0,
        pending: 0,
        completed: 0
    });

    useEffect(() => {
        // In a real app, we would have a dedicated use case for stats
        // For now, we'll calculate from active orders + a mock historical fetch
        const repo = new FirebaseOrderRepository();
        const useCase = new GetActiveOrdersUseCase(repo);

        const unsubscribe = useCase.execute((orders) => {
            const total = orders.reduce((sum, order) => sum + order.total, 0);
            setStats({
                totalOrders: orders.length, // Just active ones for now
                totalRevenue: total,
                pending: orders.filter(o => o.status === 'pending').length,
                completed: orders.filter(o => o.status === 'ready').length // Using ready as proxy for completed in this view
            });
        });

        return () => unsubscribe();
    }, []);

    const StatCard = ({ title, value, icon: Icon, color }) => (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
                <div className={`p-2 rounded-lg ${color} bg-opacity-10`}>
                    <Icon size={20} className={color.replace('bg-', 'text-')} />
                </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
    );

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Panel de Control - Cocina</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Órdenes Activas"
                    value={stats.totalOrders}
                    icon={ShoppingBag}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Ingresos (Activos)"
                    value={`$${stats.totalRevenue}`}
                    icon={DollarSign}
                    color="bg-green-500"
                />
                <StatCard
                    title="Pendientes"
                    value={stats.pending}
                    icon={Clock}
                    color="bg-yellow-500"
                />
                <StatCard
                    title="Listos para Entrega"
                    value={stats.completed}
                    icon={CheckCircle}
                    color="bg-purple-500"
                />
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <TrendingUp size={20} className="text-blue-600" />
                    Rendimiento
                </h2>
                <div className="h-64 flex items-center justify-center text-gray-400 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                    Gráfica de Ventas (Próximamente)
                </div>
            </div>
        </div>
    );
}

