import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { Guest } from '../types';

const GuestManager = () => {
    const [guests, setGuests] = useState<Guest[]>([]);
    const [loading, setLoading] = useState(true);
    const [newGuestName, setNewGuestName] = useState('');
    const [newGuestPasses, setNewGuestPasses] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editName, setEditName] = useState('');
    const [editPasses, setEditPasses] = useState(1);

    // Auth state
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    useEffect(() => {
        const auth = sessionStorage.getItem('adminAuth');
        if (auth === 'true') {
            setIsAuthenticated(true);
            fetchGuests();
        } else {
            setLoading(false); // Stop loading if waiting for auth
        }
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'boda2026' || password === 'raque2026') { // Simple hardcoded check
            setIsAuthenticated(true);
            sessionStorage.setItem('adminAuth', 'true');
            fetchGuests();
        } else {
            alert('Error, contraseña invalida');
        }
    };

    const fetchGuests = async () => {
        setLoading(true);
        try {
            const querySnapshot = await getDocs(collection(db, "guests"));
            const guestsList: Guest[] = [];
            querySnapshot.forEach((doc) => {
                guestsList.push({ id: doc.id, ...doc.data() } as Guest);
            });
            setGuests(guestsList);
        } catch (error) {
            console.error("Error fetching guests: ", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddGuest = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addDoc(collection(db, "guests"), {
                name: newGuestName,
                passes: newGuestPasses,
                confirmed: false,
                extendDateToConfirm: true
            });
            setNewGuestName('');
            setNewGuestPasses(1);
            fetchGuests();
        } catch (error) {
            console.error("Error adding guest: ", error);
        }
    };

    const handleDeleteGuest = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this guest?')) {
            try {
                await deleteDoc(doc(db, "guests", id));
                fetchGuests();
            } catch (error) {
                console.error("Error deleting guest: ", error);
            }
        }
    };

    const startEditing = (guest: Guest) => {
        setEditingId(guest.id!);
        setEditName(guest.name);
        setEditPasses(guest.passes);
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditName('');
        setEditPasses(1);
    };

    const saveEdit = async () => {
        if (!editingId) return;
        try {
            const guestRef = doc(db, "guests", editingId);
            await updateDoc(guestRef, {
                name: editName,
                passes: editPasses
            });
            setEditingId(null);
            fetchGuests();
        } catch (error) {
            console.error("Error updating guest: ", error);
        }
    };

    const handleUpdateStatus = async (id: string, attending: boolean) => {
        try {
            const guestRef = doc(db, "guests", id);
            await updateDoc(guestRef, {
                confirmed: true,
                attending: attending
            });
            fetchGuests();
        } catch (error) {
            console.error("Error updating guest status: ", error);
        }
    };


    const [filterStatus, setFilterStatus] = useState<'all' | 'accepted' | 'pending' | 'cancelled'>('all');

    const filteredGuests = guests.filter(guest => {
        const matchesSearch = guest.name.toLowerCase().includes(searchTerm.toLowerCase());

        if (!matchesSearch) return false;

        switch (filterStatus) {
            case 'accepted':
                return guest.confirmed && guest.attending;
            case 'pending':
                return !guest.confirmed;
            case 'cancelled':
                return guest.confirmed && !guest.attending;
            default: // 'all'
                return true;
        }
    });

    const totalConfirmed = guests.filter(g => g.confirmed && g.attending).reduce((acc, curr) => acc + curr.passes, 0);
    const totalGuests = guests.reduce((acc, curr) => acc + curr.passes, 0);
    const totalPotentialGuests = guests
        .filter(g => !g.confirmed || g.attending)
        .reduce((acc, curr) => acc + curr.passes, 0);

    if (!isAuthenticated) {
        return (
            <div style={{
                height: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#f8f8f8',
                color: 'black'
            }}>
                <form onSubmit={handleLogin} style={{
                    padding: '2rem',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                }}>
                    <h2 style={{ margin: 0, textAlign: 'center' }}>Acceso Restringido</h2>
                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                    />
                    <button type="submit" style={{
                        padding: '0.5rem',
                        backgroundColor: 'var(--color-olive)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}>
                        Entrar
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div style={{ padding: '2rem', color: 'black', backgroundColor: 'white', minHeight: '100vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h1>Gestión de Invitados</h1>
                <button
                    onClick={() => {
                        sessionStorage.removeItem('adminAuth');
                        setIsAuthenticated(false);
                    }}
                    style={{
                        padding: '0.5rem 1rem',
                        backgroundColor: '#666',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Cerrar Sesión
                </button>
            </div>
            <div style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
                <h2>Estadísticas</h2>
                <p>Total Invitados: {totalGuests}</p>
                <p>Confirmados Asistiendo (Personas): {totalConfirmed}</p>
                <p>Potenciales Invitados (Personas): {totalPotentialGuests}</p>
                <p>Lugares disponibles: {150 - totalConfirmed}</p>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h2>Filtrar</h2>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                    <input
                        type="text"
                        placeholder="Buscar por nombre..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ padding: '0.5rem', width: '100%', maxWidth: '300px', border: '1px solid #ccc' }}
                    />
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value as any)}
                        style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                    >
                        <option value="all">Todos</option>
                        <option value="accepted">Confirmados (Sí)</option>
                        <option value="pending">Pendientes</option>
                        <option value="cancelled">Cancelados (No)</option>
                    </select>
                </div>
            </div>

            <div style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
                <h2>Agregar Nuevo Invitado</h2>
                <form onSubmit={handleAddGuest} style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <input
                        type="text"
                        placeholder="Nombre Completo"
                        value={newGuestName}
                        onChange={(e) => setNewGuestName(e.target.value)}
                        required
                        style={{ padding: '0.5rem', border: '1px solid #ccc' }}
                    />
                    <input
                        type="number"
                        placeholder="Pases"
                        value={newGuestPasses}
                        onChange={(e) => setNewGuestPasses(parseInt(e.target.value))}
                        min="1"
                        required
                        style={{ padding: '0.5rem', width: '80px', border: '1px solid #ccc' }}
                    />
                    <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--color-olive)', color: 'white', border: 'none', cursor: 'pointer' }}>
                        Agregar
                    </button>
                </form>
            </div>

            {loading ? (
                <p>Cargando...</p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #ddd' }}>
                                <th style={{ padding: '0.5rem' }}>ID</th>
                                <th style={{ padding: '0.5rem' }}>Nombre</th>
                                <th style={{ padding: '0.5rem' }}>Pases</th>
                                <th style={{ padding: '0.5rem' }}>Estado</th>
                                {/* <th style={{ padding: '0.5rem' }}>Mensaje</th> */}
                                <th style={{ padding: '0.5rem' }}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredGuests.map((guest) => (
                                <tr key={guest.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '0.5rem', fontSize: '0.8rem', color: '#666' }}>{guest.id}</td>
                                    <td style={{ padding: '0.5rem' }}>
                                        {editingId === guest.id ? (
                                            <input
                                                value={editName}
                                                onChange={(e) => setEditName(e.target.value)}
                                                style={{ padding: '0.2rem' }}
                                            />
                                        ) : (
                                            guest.name
                                        )}
                                    </td>
                                    <td style={{ padding: '0.5rem' }}>
                                        {editingId === guest.id ? (
                                            <input
                                                type="number"
                                                value={editPasses}
                                                onChange={(e) => setEditPasses(parseInt(e.target.value))}
                                                style={{ width: '50px', padding: '0.2rem' }}
                                            />
                                        ) : (
                                            guest.passes
                                        )}
                                    </td>
                                    <td style={{ padding: '0.5rem' }}>
                                        {guest.confirmed ? (
                                            guest.attending ? (
                                                <span style={{ color: 'green', fontWeight: 'bold' }}>Sí Asistirá</span>
                                            ) : (
                                                <span style={{ color: 'red' }}>No Asistirá</span>
                                            )
                                        ) : (
                                            <span style={{ color: 'gray' }}>Pendiente</span>
                                        )}
                                    </td>
                                    {/* <td style={{ padding: '0.5rem', fontStyle: 'italic', color: '#555' }}>
                                        {guest.comment || '-'}
                                    </td> */}
                                    <td style={{ padding: '0.5rem' }}>
                                        {editingId === guest.id ? (
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button onClick={saveEdit} style={{
                                                    backgroundColor: 'transparent',
                                                    color: 'var(--color-white)',
                                                    borderColor: 'var(--color-white)',
                                                    cursor: 'pointer'
                                                }}>Guardar</button>
                                                <button onClick={cancelEditing} style={{ color: 'gray', cursor: 'pointer' }}>Cancelar</button>
                                            </div>
                                        ) : (
                                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                                {!guest.confirmed && (
                                                    <>
                                                        <button
                                                            onClick={() => handleUpdateStatus(guest.id!, true)}
                                                            style={{
                                                                backgroundColor: '#51a979ff',
                                                                color: 'white',
                                                                border: 'none',
                                                                borderRadius: '5px',
                                                                padding: '0.5rem 1rem',
                                                                cursor: 'pointer',
                                                                fontSize: '0.8rem',
                                                                fontWeight: 'bold'
                                                            }}
                                                        >
                                                            Confirmar
                                                        </button>
                                                        <button
                                                            onClick={() => handleUpdateStatus(guest.id!, false)}
                                                            style={{
                                                                backgroundColor: '#b35a5aff',
                                                                color: 'white',
                                                                border: 'none',
                                                                borderRadius: '5px',
                                                                padding: '0.5rem 1rem',
                                                                cursor: 'pointer',
                                                                fontSize: '0.8rem',
                                                                fontWeight: 'bold'
                                                            }}
                                                        >
                                                            Cancelar
                                                        </button>
                                                    </>
                                                )}
                                                <button
                                                    onClick={() => {
                                                        const url = `https://boda-raquel-y-sergio.vercel.app/?id=${guest.id}`;
                                                        navigator.clipboard.writeText(url).then(() => alert('Enlace copiado'));
                                                    }}
                                                    style={{
                                                        backgroundColor: '#51a979ff',
                                                        color: 'var(--color-white)',
                                                        borderColor: 'var(--color-blue)',
                                                        cursor: 'pointer',
                                                        borderRadius: '5px',
                                                        padding: '0.5rem 1rem',
                                                        border: 'none',
                                                        fontSize: '0.8rem',
                                                        fontWeight: 'bold',
                                                    }}
                                                >
                                                    Copiar Link
                                                </button>
                                                <button onClick={() => startEditing(guest)} style={{
                                                    backgroundColor: '#6e93bbff',
                                                    color: 'var(--color-white)',
                                                    borderColor: 'var(--color-blue)',
                                                    cursor: 'pointer',
                                                    borderRadius: '5px',
                                                    padding: '0.5rem 1rem',
                                                    border: 'none',
                                                    fontSize: '0.8rem',
                                                    fontWeight: 'bold',
                                                }}>Editar</button>
                                                <button onClick={() => handleDeleteGuest(guest.id!)} style={{
                                                    backgroundColor: '#b35a5aff',
                                                    color: 'var(--color-white)',
                                                    borderColor: 'var(--color-blue)',
                                                    cursor: 'pointer',
                                                    borderRadius: '5px',
                                                    padding: '0.5rem 1rem',
                                                    border: 'none',
                                                    fontSize: '0.8rem',
                                                    fontWeight: 'bold',
                                                }}>Eliminar</button>
                                                <a href={`https://boda-raquel-y-sergio.vercel.app/?id=${guest.id}`} target="_blank" rel="noopener noreferrer" style={{
                                                    backgroundColor: '#c6a351ff',
                                                    color: 'var(--color-white)',
                                                    borderColor: 'var(--color-blue)',
                                                    cursor: 'pointer',
                                                    borderRadius: '5px',
                                                    padding: '0.5rem 1rem',
                                                    border: 'none',
                                                    fontSize: '0.8rem',
                                                    fontWeight: 'bold',
                                                }}>Ver Invitación</a>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table >
                </div >
            )
            }
        </div >
    );
};

export default GuestManager;
