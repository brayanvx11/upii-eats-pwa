import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus, Truck, Store } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { FirebaseOrderRepository } from '../../infrastructure/repositories/FirebaseOrderRepository';
import { CreateOrderUseCase } from '../../core/usecases/CreateOrderUseCase';
import { useState } from 'react';

export default function CartPage() {
    const { cartItems, total, updateQuantity, removeFromCart, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [deliveryType, setDeliveryType] = useState('pickup'); // 'pickup' or 'delivery'
    const [classroom, setClassroom] = useState('');

    const handleCheckout = async () => {
        if (!user) return;
        if (deliveryType === 'delivery' && !classroom.trim()) {
            alert('Por favor ingresa tu salón para el envío.');
            return;
        }

        setIsProcessing(true);
        try {
            const repo = new FirebaseOrderRepository();
            const useCase = new CreateOrderUseCase(repo);

            const orderData = {
                userId: user.id,
                items: cartItems,
                total: total,
                status: 'pending',
                createdAt: new Date(),
                type: deliveryType,
                classroom: deliveryType === 'delivery' ? classroom : null,
                isPremium: user.isPremium || false
            };

            // Directly calling repo create for custom data structure
            // Ideally we should update the UseCase signature, but for speed we construct here
            await repo.create(orderData);

            clearCart();
            alert('¡Pedido realizado con éxito!');
            navigate('/');
        } catch (error) {
            console.error(error);
            alert('Hubo un error al procesar tu pedido.');
        } finally {
            setIsProcessing(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Tu carrito está vacío</h2>
                <Link to="/menu" className="text-blue-600 hover:underline flex items-center gap-2">
                    <ArrowLeft size={20} />
                    Volver al menú
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
                    <Link to="/menu" className="text-gray-600 hover:text-gray-900 mr-4">
                        <ArrowLeft size={24} />
                    </Link>
                    <h1 className="text-xl font-bold text-gray-900">Tu Pedido</h1>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
                    <ul className="divide-y divide-gray-200">
                        {cartItems.map((item) => (
                            <li key={item.id} className="p-4 flex items-center gap-4">
                                <img
                                    src={item.imageUrl}
                                    alt={item.name}
                                    className="w-20 h-20 object-cover rounded-lg bg-gray-100"
                                />
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                                    <p className="text-blue-600 font-medium">${item.price}</p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="p-1 rounded-full hover:bg-gray-100 text-gray-600"
                                    >
                                        <Minus size={20} />
                                    </button>
                                    <span className="font-bold w-6 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="p-1 rounded-full hover:bg-gray-100 text-gray-600"
                                    >
                                        <Plus size={20} />
                                    </button>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-2 text-red-500 hover:bg-red-50 rounded-full ml-2"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Delivery Options */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Método de Entrega</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={() => setDeliveryType('pickup')}
                            className={`p-4 rounded-lg border-2 flex flex-col items-center gap-2 ${deliveryType === 'pickup' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600'
                                }`}
                        >
                            <Store size={24} />
                            <span className="font-bold">Recoger</span>
                        </button>

                        <button
                            onClick={() => {
                                if (user?.isPremium) setDeliveryType('delivery');
                                else alert('El envío al salón es exclusivo para miembros Premium.');
                            }}
                            className={`p-4 rounded-lg border-2 flex flex-col items-center gap-2 ${deliveryType === 'delivery'
                                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                                    : user?.isPremium ? 'border-gray-200 text-gray-600' : 'border-gray-100 text-gray-400 bg-gray-50'
                                }`}
                        >
                            <Truck size={24} />
                            <span className="font-bold">Envío al Salón</span>
                            {!user?.isPremium && <span className="text-xs text-yellow-600 font-bold">Solo Premium</span>}
                        </button>
                    </div>

                    {deliveryType === 'delivery' && (
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Salón / Ubicación</label>
                            <input
                                type="text"
                                placeholder="Ej. Edificio A, Salón 101"
                                value={classroom}
                                onChange={(e) => setClassroom(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                    )}
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-lg text-gray-600">Total</span>
                        <span className="text-3xl font-bold text-gray-900">${total}</span>
                    </div>

                    <button
                        onClick={handleCheckout}
                        disabled={isProcessing}
                        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-transform active:scale-95 ${isProcessing
                            ? 'bg-gray-400 cursor-wait'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                    >
                        {isProcessing ? 'Procesando...' : 'Confirmar Pedido'}
                    </button>
                </div>
            </div>
        </div>
    );
}
