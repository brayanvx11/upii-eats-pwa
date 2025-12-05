import { useAuth } from '../context/AuthContext';
import { User, Crown, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProfilePage() {
    const { user, updateUserProfile } = useAuth();

    const handleUpgrade = async () => {
        // Confirm dialog removed for testing purposes
        await updateUserProfile({ isPremium: true });
        alert('¡Bienvenido a Premium! Ahora tienes envíos al salón y prioridad.');
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="bg-blue-600 h-32"></div>
                <div className="px-6 pb-6">
                    <div className="relative -top-12 mb-[-3rem]">
                        <div className="w-24 h-24 bg-white rounded-full p-1 shadow-lg">
                            <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-gray-500">
                                <User size={40} />
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 text-center">
                        <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                        <p className="text-gray-500">{user.email}</p>

                        {user.isPremium ? (
                            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full font-bold">
                                <Crown size={20} className="fill-yellow-500" />
                                Miembro Premium
                            </div>
                        ) : (
                            <div className="mt-4">
                                <p className="text-sm text-gray-600 mb-4">
                                    Obtén envíos al salón y prioridad en tus pedidos.
                                </p>
                                <button
                                    onClick={handleUpgrade}
                                    className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all"
                                >
                                    Mejorar a Premium ($99/mes)
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="mt-8 border-t pt-6">
                        <h2 className="font-bold text-gray-900 mb-4">Tus Estadísticas</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-4 rounded-lg text-center">
                                <span className="block text-2xl font-bold text-blue-600">0</span>
                                <span className="text-xs text-gray-500">Pedidos</span>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg text-center">
                                <span className="block text-2xl font-bold text-green-600">$0</span>
                                <span className="text-xs text-gray-500">Ahorrado</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6">
                        <Link to="/" className="block w-full text-center text-gray-600 hover:text-gray-900 py-2">
                            Volver al Inicio
                        </Link>
                    </div>

                    {/* Developer Tools */}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Herramientas de Desarrollo</h3>
                        <div className="flex gap-2">
                            <button
                                onClick={() => updateUserProfile({ role: 'student' })}
                                className={`flex-1 py-2 text-xs font-bold rounded ${user.role === 'student' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}
                            >
                                Rol: Estudiante
                            </button>
                            <button
                                onClick={() => updateUserProfile({ role: 'kitchen' })}
                                className={`flex-1 py-2 text-xs font-bold rounded ${user.role === 'kitchen' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}
                            >
                                Rol: Cocina
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
