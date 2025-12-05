import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, User, Clock } from 'lucide-react';

export default function Dashboard() {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Hola, {user.name}</h1>
                    <button
                        onClick={logout}
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                    >
                        Cerrar Sesión
                    </button>
                </div>
                <p className="text-gray-600">Bienvenido a UPII-Eats. Tu rol es: <span className="font-semibold">{user.role}</span></p>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Link to="/menu" className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                                <UtensilsCrossed size={24} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">Ir al Menú</h2>
                                <p className="text-gray-500">Ordena tu comida favorita</p>
                            </div>
                        </div>
                    </Link>

                    <Link to="/orders" className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="bg-green-100 p-3 rounded-full text-green-600">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">Mis Pedidos</h2>
                                <p className="text-gray-500">Ver historial y estado</p>
                            </div>
                        </div>
                    </Link>

                    <Link to="/profile" className="block p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="bg-purple-100 p-3 rounded-full text-purple-600">
                                <User size={24} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">Mi Perfil</h2>
                                <p className="text-gray-500">Gestiona tu suscripción</p>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
