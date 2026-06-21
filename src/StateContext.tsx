import React, { createContext, useContext, useState, useEffect } from 'react';
import { Locker, User, Reservation, LockerLog, Notification, LockerStatus, LockerType, UserRole } from './types';
import { INITIAL_USERS, INITIAL_LOCKERS, INITIAL_LOGS } from './mockData';

interface StateContextType {
  users: User[];
  lockers: Locker[];
  logs: LockerLog[];
  notifications: Notification[];
  currentUser: User | null;
  activeReservation: Reservation | null;
  allReservations: Reservation[];
  
  // Methods for user actions
  login: (email: string, code: string) => boolean;
  registerUser: (name: string, code: string, email: string, role: UserRole, career?: string, autoLogin?: boolean) => User;
  logout: () => void;
  reserveLocker: (lockerId: string, durationMinutes: number, explicitUser?: User) => boolean;
  openLocker: (lockerId: string) => void;
  closeLocker: (lockerId: string) => void;
  releaseLocker: (lockerId: string) => void;
  
  // Panel Administrativo Methods
  addLocker: (number: string, building: string, floor: number, type: LockerType) => void;
  updateLockerStatus: (lockerId: string, status: LockerStatus) => void;
  deleteLocker: (lockerId: string) => void;
  addSystemNotification: (title: string, message: string, type: 'info' | 'success' | 'warning') => void;
  clearAllNotifications: () => void;
  resetToDefault: () => void;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

export const StateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial data from localStorage if exists, otherwise defaults
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('smartlocker_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [lockers, setLockers] = useState<Locker[]>(() => {
    const saved = localStorage.getItem('smartlocker_lockers');
    return saved ? JSON.parse(saved) : INITIAL_LOCKERS;
  });

  const [logs, setLogs] = useState<LockerLog[]>(() => {
    const saved = localStorage.getItem('smartlocker_logs');
    return saved ? JSON.parse(saved) : INITIAL_LOGS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('smartlocker_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Andrea Mendoza starts logged in for awesome immediate preview
  });

  const [allReservations, setAllReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('smartlocker_reservations');
    if (saved) return JSON.parse(saved);
    
    // Seed one starter active reservation for Andrea Mendoza BQ-202 to match initial states
    const oneHour = 60 * 60 * 1000;
    const starterRes: Reservation = {
      id: 'res_sample_1',
      lockerId: 'lock_arq_06',
      lockerNumber: 'BQ-202',
      building: 'Pabellón B (Arquitectura)',
      userId: 'user_3', // Elena Rossi
      userName: 'Dra. Elena Rossi',
      userCode: 'D-99827',
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + oneHour * 2).toISOString(),
      status: 'active',
      qrCodeValue: 'QR_RESLOCK_lock_arq_06_D-99827'
    };
    return [starterRes];
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('smartlocker_notifications');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'not_01',
        title: '¡Bienvenido a SmartLocker Go!',
        message: 'Reserva lockers adaptados a tu Facultad directamente desde tu celular.',
        type: 'info',
        timestamp: new Date().toISOString()
      },
      {
        id: 'not_02',
        title: 'Estadísticas del Campus',
        message: 'Recuerda devolver tus llaves digitales a tiempo para permitir el uso a otros alumnos.',
        type: 'success',
        timestamp: new Date().toISOString()
      }
    ];
  });

  // Derived state for current user's active reservation
  const activeReservation = currentUser
    ? allReservations.find(res => res.userId === currentUser.id && res.status === 'active') || null
    : null;

  // Persist state to localstorage
  useEffect(() => {
    localStorage.setItem('smartlocker_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('smartlocker_lockers', JSON.stringify(lockers));
  }, [lockers]);

  useEffect(() => {
    localStorage.setItem('smartlocker_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('smartlocker_current_user', currentUser ? JSON.stringify(currentUser) : '');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('smartlocker_reservations', JSON.stringify(allReservations));
  }, [allReservations]);

  useEffect(() => {
    localStorage.setItem('smartlocker_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // ACTIONS IMPLEMENTATION

  const addSystemNotification = (title: string, message: string, type: 'info' | 'success' | 'warning') => {
    const newNotif: Notification = {
      id: `not_${Date.now()}`,
      title,
      message,
      type,
      timestamp: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const login = (email: string, code: string): boolean => {
    const searchVal1 = email ? email.trim().toLowerCase() : '';
    const searchVal2 = code ? code.trim().toLowerCase() : '';
    const found = users.find(u => {
      const uEmail = u.email.toLowerCase();
      const uCode = u.code.toLowerCase();
      return uEmail === searchVal1 || uCode === searchVal1 || uEmail === searchVal2 || uCode === searchVal2;
    });
    if (found) {
      setCurrentUser(found);
      addSystemNotification(
        'Inicio de sesión exitoso',
        `Hola ${found.name}, ya puedes ingresar a la red de SmartLockers de la universidad.`,
        'success'
      );
      return true;
    }
    return false;
  };

  const registerUser = (name: string, code: string, email: string, role: UserRole, career?: string, autoLogin: boolean = true): User => {
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      code,
      email,
      role,
      career: career || (role === 'student' ? 'Carrera General' : 'Personal Académico'),
      avatarUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?auto=format&fit=crop&q=80&w=150`
    };

    setUsers(prev => [...prev, newUser]);
    if (autoLogin) {
      setCurrentUser(newUser);
      addSystemNotification(
        'Registro Exitoso',
        `Bienvenido ${name}, tu perfil inteligente universitario ha sido configurado.`,
        'success'
      );
    } else {
      addSystemNotification(
        'Usuario Registrado',
        `Se ha registrado a ${name} (${code}) en el sistema acadmico.`,
        'success'
      );
    }
    return newUser;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const reserveLocker = (lockerId: string, durationMinutes: number, explicitUser?: User): boolean => {
    const userToUse = explicitUser || currentUser;
    if (!userToUse) return false;

    // Check if user already has an active reservation
    const hasActive = allReservations.some(res => res.userId === userToUse.id && res.status === 'active');
    if (hasActive) {
      addSystemNotification(
        'Error de Reserva',
        'Ya cuentas con una reserva de locker activa. Termina tu turno antes de solicitar otra.',
        'warning'
      );
      return false;
    }

    // Check if locker is available
    const targetLocker = lockers.find(l => l.id === lockerId);
    if (!targetLocker || targetLocker.status !== 'available') {
      addSystemNotification(
        'Locker No Disponible',
        'El casillero seleccionado ha sido ocupado o está bajo mantenimiento.',
        'warning'
      );
      return false;
    }

    const resId = `res_${Date.now()}`;
    const startTimeStr = new Date().toISOString();
    const endTimeStr = new Date(Date.now() + durationMinutes * 60 * 1000).toISOString();
    const qrSecret = `QR_RESLOCK_${lockerId}_${userToUse.code}_${resId}`;

    const newReservation: Reservation = {
      id: resId,
      lockerId,
      lockerNumber: targetLocker.number,
      building: targetLocker.building,
      userId: userToUse.id,
      userName: userToUse.name,
      userCode: userToUse.code,
      startTime: startTimeStr,
      endTime: endTimeStr,
      status: 'active',
      qrCodeValue: qrSecret
    };

    // Update reservations
    setAllReservations(prev => [newReservation, ...prev]);

    // Update locker state
    setLockers(prev =>
      prev.map(l =>
        l.id === lockerId
          ? {
              ...l,
              status: 'reserved',
              assignedUserId: userToUse.id,
              assignedUserName: userToUse.name,
              currentReservationId: resId
            }
          : l
      )
    );

    // Track Security log
    const newLog: LockerLog = {
      id: `log_${Date.now()}`,
      timestamp: startTimeStr,
      lockerId,
      lockerNumber: targetLocker.number,
      building: targetLocker.building,
      userId: userToUse.id,
      userName: userToUse.name,
      userCode: userToUse.code,
      action: 'reserve',
      details: `Locker reservado por ${durationMinutes} minutos.`
    };
    setLogs(prev => [newLog, ...prev]);

    addSystemNotification(
      'Reserva Confirmada',
      `Casillero ${targetLocker.number} asignado. Tienes un código QR para apertura móvil.`,
      'success'
    );

    return true;
  };

  const openLocker = (lockerId: string) => {
    if (!currentUser) return;
    const targetLocker = lockers.find(l => l.id === lockerId);
    if (!targetLocker) return;

    // Change locker from reserved to occupied if it was just reserved
    setLockers(prev =>
      prev.map(l =>
        l.id === lockerId
          ? { ...l, status: 'occupied' }
          : l
      )
    );

    // Track security log
    const newLog: LockerLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString(),
      lockerId,
      lockerNumber: targetLocker.number,
      building: targetLocker.building,
      userId: currentUser.id,
      userName: currentUser.name,
      userCode: currentUser.code,
      action: 'open',
      details: 'Apertura de cerradura con código QR validado.'
    };
    setLogs(prev => [newLog, ...prev]);

    addSystemNotification(
      'Locker Abierto',
      `Cerradura del locker ${targetLocker.number} desactivada. Retira o ingresa tus pertenencias.`,
      'success'
    );
  };

  const closeLocker = (lockerId: string) => {
    if (!currentUser) return;
    const targetLocker = lockers.find(l => l.id === lockerId);
    if (!targetLocker) return;

    // Track security log
    const newLog: LockerLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString(),
      lockerId,
      lockerNumber: targetLocker.number,
      building: targetLocker.building,
      userId: currentUser.id,
      userName: currentUser.name,
      userCode: currentUser.code,
      action: 'close',
      details: 'Cierre hermético detectado. Seguro magnético activo.'
    };
    setLogs(prev => [newLog, ...prev]);

    addSystemNotification(
      'Locker Asegurado',
      `Puerta del Casillero ${targetLocker.number} asegurada correctamente.`,
      'info'
    );
  };

  const releaseLocker = (lockerId: string) => {
    if (!currentUser) return;

    const targetLocker = lockers.find(l => l.id === lockerId);
    if (!targetLocker) return;

    const resId = targetLocker.currentReservationId;

    // Set reservation to completed
    setAllReservations(prev =>
      prev.map(r => (r.id === resId || (r.lockerId === lockerId && r.userId === currentUser.id)) ? { ...r, status: 'completed' } : r)
    );

    // Make locker available again
    setLockers(prev =>
      prev.map(l =>
        l.id === lockerId
          ? {
              ...l,
              status: 'available',
              assignedUserId: undefined,
              assignedUserName: undefined,
              currentReservationId: undefined
            }
          : l
      )
    );

    // Track security event log
    const newLog: LockerLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString(),
      lockerId,
      lockerNumber: targetLocker.number,
      building: targetLocker.building,
      userId: currentUser.id,
      userName: currentUser.name,
      userCode: currentUser.code,
      action: 'release',
      details: 'Uso terminado. Llave digital revocada de forma segura.'
    };
    setLogs(prev => [newLog, ...prev]);

    addSystemNotification(
      'Locker Entregado',
      `Casillero ${targetLocker.number} liberado de tu perfil. ¡Gracias por usar SmartLocker Go!`,
      'success'
    );
  };

  // ADMIN METHODS

  const addLocker = (number: string, building: string, floor: number, type: LockerType) => {
    let sizeDescription = 'Standard: Mochilas y Laptops';
    if (type === 'large_architecture') {
      sizeDescription = 'X-Large: Especial para Maquetas, Planos A1 y Tableros';
    } else if (type === 'special_tools') {
      sizeDescription = 'Medium-Special: Soporte para herramientas y planos';
    }

    const newLocker: Locker = {
      id: `lock_${Date.now()}`,
      number,
      building,
      floor,
      status: 'available',
      type,
      sizeDescription
    };

    setLockers(prev => [...prev, newLocker]);
    addSystemNotification(
      'Nuevo Locker Registrado',
      `Administrador registró el casillero ${number} en ${building}.`,
      'info'
    );
  };

  const updateLockerStatus = (lockerId: string, status: LockerStatus) => {
    const target = lockers.find(l => l.id === lockerId);
    if (!target) return;

    setLockers(prev =>
      prev.map(l => {
        if (l.id === lockerId) {
          const updated = { ...l, status };
          // If setting to available or maintenance, clear reservation fields
          if (status === 'available' || status === 'maintenance') {
            updated.assignedUserId = undefined;
            updated.assignedUserName = undefined;
            updated.currentReservationId = undefined;
          }
          return updated;
        }
        return l;
      })
    );

    const isStart = status === 'maintenance';
    const action = isStart ? 'maintenance_start' : 'maintenance_end';

    // Track security log
    const newLog: LockerLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString(),
      lockerId,
      lockerNumber: target.number,
      building: target.building,
      userId: 'admin_sys',
      userName: 'Administración del Campus',
      userCode: 'CAMPUS-ADM',
      action: action as any,
      details: isStart
        ? 'Locker puesto fuera de servicio para mantenimiento de software/cerradura.'
        : 'Mantenimiento finalizado exitosamente. Locker retornado a disponibilidad pública.'
    };
    setLogs(prev => [newLog, ...prev]);

    addSystemNotification(
      'Estado de Locker Actualizado',
      `Locker ${target.number} actualizado a: ${status === 'maintenance' ? 'Fuera de Servicio' : 'Disponible'}`,
      status === 'maintenance' ? 'warning' : 'success'
    );
  };

  const deleteLocker = (lockerId: string) => {
    const target = lockers.find(l => l.id === lockerId);
    if (!target) return;

    setLockers(prev => prev.filter(l => l.id !== lockerId));
    addSystemNotification(
      'Infraestructura dada de Baja',
      `El administrador removió el locker ${target.number} permanentemente.`,
      'warning'
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const resetToDefault = () => {
    localStorage.removeItem('smartlocker_users');
    localStorage.removeItem('smartlocker_lockers');
    localStorage.removeItem('smartlocker_logs');
    localStorage.removeItem('smartlocker_current_user');
    localStorage.removeItem('smartlocker_reservations');
    localStorage.removeItem('smartlocker_notifications');
    
    setUsers(INITIAL_USERS);
    setLockers(INITIAL_LOCKERS);
    setLogs(INITIAL_LOGS);
    setCurrentUser(INITIAL_USERS[0]);
    
    const oneHour = 60 * 60 * 1000;
    setAllReservations([
      {
        id: 'res_sample_1',
        lockerId: 'lock_arq_06',
        lockerNumber: 'BQ-202',
        building: 'Pabellón B (Arquitectura)',
        userId: 'user_3',
        userName: 'Dra. Elena Rossi',
        userCode: 'D-99827',
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + oneHour * 2).toISOString(),
        status: 'active',
        qrCodeValue: 'QR_RESLOCK_lock_arq_06_D-99827'
      }
    ]);
    
    setNotifications([
      {
        id: 'not_01',
        title: 'Sistema Restablecido',
        message: 'La base de datos virtual de SmartLocker Go ha sido reinicializada.',
        type: 'info',
        timestamp: new Date().toISOString()
      }
    ]);
  };

  return (
    <StateContext.Provider
      value={{
        users,
        lockers,
        logs,
        notifications,
        currentUser,
        activeReservation,
        allReservations,
        login,
        registerUser,
        logout,
        reserveLocker,
        openLocker,
        closeLocker,
        releaseLocker,
        addLocker,
        updateLockerStatus,
        deleteLocker,
        addSystemNotification,
        clearAllNotifications,
        resetToDefault
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error('useAppState must be used within a StateProvider');
  }
  return context;
};
