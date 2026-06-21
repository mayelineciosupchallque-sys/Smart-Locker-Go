import React, { useState, useEffect, useRef } from 'react';
import { useAppState } from '../StateContext';
import { QRCode } from './QRCode';
import { CampusMap } from './CampusMap';
import { Locker } from '../types';
import { BUILDINGS } from '../mockData';
import {
  Lock,
  Unlock,
  Key,
  QrCode,
  MapPin,
  Clock,
  User,
  Bell,
  LogOut,
  ChevronRight,
  SlidersHorizontal,
  Smartphone,
  Wifi,
  Battery,
  Shield,
  Briefcase,
  Layers,
  Send,
  Sparkles,
  Search,
  BookOpen,
  UserCheck
} from 'lucide-react';

export const MobileView: React.FC = () => {
  const {
    lockers,
    currentUser,
    activeReservation,
    allReservations,
    notifications,
    login,
    registerUser,
    logout,
    reserveLocker,
    openLocker,
    closeLocker,
    releaseLocker,
    users
  } = useAppState();

  // Navigation tab inside the phone simulator
  const [activeScreen, setActiveScreen] = useState<'home' | 'map' | 'history' | 'profile'>('home');
  const [showNotifications, setShowNotifications] = useState(false);
  
  // Login & Register Form Inputs
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginCode, setLoginCode] = useState('');
  const [regName, setRegName] = useState('');
  const [regCode, setRegCode] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regRole, setRegRole] = useState<'student' | 'teacher' | 'staff'>('student');
  const [regCareer, setRegCareer] = useState('Arquitectura y Urbanismo');

  // Booking parameters
  const [selectedLockerToReserve, setSelectedLockerToReserve] = useState<Locker | null>(null);
  const [reservationDuration, setReservationDuration] = useState<number>(120); // default 2 hours (120 mins)
  const [showLockerModal, setShowLockerModal] = useState(false);

  // Filters for home screen
  const [selectedBuildingFilter, setSelectedBuildingFilter] = useState<string>('');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');

  // Mock Scanning UI HUD
  const [isScanning, setIsScanning] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);

  // Mock status of locker дверь (door state)
  const [doorOpen, setDoorOpen] = useState(false);

  // Real clock time for phone header status bar
  const [phoneTime, setPhoneTime] = useState('12:47');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setPhoneTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() && !loginCode.trim()) return;
    const success = login(loginEmail, loginCode);
    if (!success) {
      alert('Error de autenticación. Intenta con un código o correo registrado (Ej: mneciosup@ucv.vallejo o 77349390).');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regCode.trim() || !regEmail.trim()) {
      alert('Por favor completa todos los datos obligatorios.');
      return;
    }
    registerUser(regName, regCode, regEmail, regRole, regCareer);
  };

  const handleReserveClick = (locker: Locker) => {
    setSelectedLockerToReserve(locker);
    setShowLockerModal(true);
  };

  const confirmReservation = () => {
    if (!selectedLockerToReserve) return;

    let userToUse = currentUser;

    if (!currentUser) {
      if (isRegisterMode) {
        if (!regName.trim() || !regCode.trim() || !regEmail.trim()) {
          alert('Por favor complete todos los datos correspondientes para el registro de tu usuario.');
          return;
        }
        // Register the student on-the-fly
        userToUse = registerUser(regName, regCode, regEmail, regRole, regCareer, true);
      } else {
        if (!loginEmail.trim()) {
          alert('Por favor ingrese su código o correo institucional.');
          return;
        }
        // Attempt login
        const found = users.find(
          u => u.email.toLowerCase() === loginEmail.toLowerCase() || u.code === loginEmail || u.email.toLowerCase().split('@')[0] === loginEmail.toLowerCase()
        );
        if (found) {
          login(found.email, found.code);
          userToUse = found;
        } else {
          // Setup a new account automatically so they get registered on physical action
          const cleanEmail = loginEmail.includes('@') ? loginEmail : `${loginEmail}@universidad.edu.pe`;
          const cleanName = loginEmail.split('@')[0].split('.').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ');
          const cleanCode = loginEmail.match(/^\d+$/) ? loginEmail : `2025${Math.floor(1000 + Math.random() * 9000)}`;
          
          userToUse = registerUser(cleanName || 'Usuario SmartLocker', cleanCode, cleanEmail, 'student', 'Arquitectura y Urbanismo', true);
        }
      }
    }

    if (!userToUse) return;

    const ok = reserveLocker(selectedLockerToReserve.id, reservationDuration, userToUse);
    if (ok) {
      setShowLockerModal(false);
      setSelectedLockerToReserve(null);
    }
  };

  // Simulate scanning the QR code of the locker to trigger physically open
  const simulateQRScan = () => {
    if (!activeReservation) return;
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanSuccess(true);
      openLocker(activeReservation.lockerId);
      setDoorOpen(true);
      setTimeout(() => {
        setScanSuccess(false);
      }, 3000);
    }, 1500);
  };

  const simulateLockAction = () => {
    if (!activeReservation) return;
    if (doorOpen) {
      // Close door
      setDoorOpen(false);
      closeLocker(activeReservation.lockerId);
    } else {
      // Re-open door
      setDoorOpen(true);
      openLocker(activeReservation.lockerId);
    }
  };

  const handleEndReservation = () => {
    if (!activeReservation) return;
    if (window.confirm('¿Deseas liberar y entregar tu casillero? Asegura tus pertenencias y cierra adecuadamente la puerta.')) {
      setDoorOpen(false);
      releaseLocker(activeReservation.lockerId);
    }
  };

  // Suggested Building based on current logged user career/role
  const suggestedBuilding = currentUser?.career?.toLowerCase().includes('arq')
    ? 'Pabellón B (Arquitectura)'
    : currentUser?.career?.toLowerCase().includes('sistemas') || currentUser?.career?.toLowerCase().includes('ing')
    ? 'Pabellón A (Ingeniería)'
    : 'Biblioteca Central';

  // Filters calculation
  const filteredLockers = lockers.filter(l => {
    const matchesBuilding = !selectedBuildingFilter || l.building === selectedBuildingFilter;
    const matchesType = selectedTypeFilter === 'all' || l.type === selectedTypeFilter;
    return matchesBuilding && matchesType;
  });

  // Calculate active reservation user histories
  const userReservations = allReservations.filter(res => res.userId === currentUser?.id);

  return (
    <div className="flex justify-center items-center p-2">
      
      {/* Smartphone Outer Housing Frame */}
      <div className="relative w-full max-w-[375px] h-[780px] bg-[#1C1917] rounded-[48px] border-[12px] border-[#1C1917] shadow-[0_25px_60px_-15px_rgba(28,25,23,0.35)] overflow-hidden flex flex-col ring-4 ring-stone-900/10">
        
        {/* Notch / Speaker Sensor Bar */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-[22px] bg-stone-900 rounded-b-2xl z-50 flex items-center justify-center gap-1.5">
          <span className="w-10 h-1 bg-stone-950 rounded-full"></span>
          <span className="w-2.5 h-2.5 bg-stone-950 rounded-full border border-stone-800"></span>
        </div>

        {/* Dynamic Mobile OS top status bar */}
        <div className="bg-[#FAF9F5] text-[#1C1917] text-[10px] font-mono px-6 pt-6 pb-2.5 flex items-center justify-between pointer-events-none select-none shrink-0 z-40 border-b border-[#E7E5E4]">
          <div className="font-semibold">{phoneTime}</div>
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3 h-3 text-[#78350F]" />
            <span className="text-[9px] font-bold">4G</span>
            <Battery className="w-3.5 h-3.5 text-stone-600" />
          </div>
        </div>

        {/* ==================================== */}
        {/* SCREEN CANVAS AREA */}
        {/* ==================================== */}
        <div className="flex-1 bg-white text-[#1C1917] overflow-y-auto relative flex flex-col pt-1">
          
          {/* USER OUT OF APP OR LOGGED OUT STATUS */}
          {/* APP ACTIVE SCREEN WRAPPER FOR LOGGED IN AND GUEST USERS */}
          <div className="flex-1 flex flex-col relative bg-[#FCFBF9]">
            
            {/* VIRTUAL PHONE NAV HEADER */}
            <div className="p-4 flex items-center justify-between border-b border-[#E7E5E4] bg-[#FAF9F5]/90 backdrop-blur sticky top-0 shrink-0 z-30 shadow-xs">
              {currentUser ? (
                <div className="flex items-center gap-2">
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full border border-stone-300 object-cover"
                  />
                  <div className="leading-tight">
                    <span className="block font-serif font-bold text-xs max-w-[120px] truncate text-[#1C1917]">{currentUser.name}</span>
                    <span className="text-[9px] font-mono text-[#78350F] font-bold">ID: {currentUser.code}</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-stone-300 bg-stone-100 flex items-center justify-center font-bold text-[10px] text-stone-500">
                    G
                  </div>
                  <div className="leading-tight">
                    <span className="block font-serif font-bold text-xs text-[#1C1917]">Invitado General</span>
                    <span className="text-[9px] font-mono text-stone-500">Selecciona tu casillero</span>
                  </div>
                </div>
              )}

              {/* Micro Action Buttons */}
              <div className="flex items-center gap-1.5 relative">
                {currentUser ? (
                  <>
                    {/* Notifications Alert Bell */}
                    <button
                      onClick={() => setShowNotifications(!showNotifications)}
                      className="p-1.5 relative hover:bg-stone-200 text-stone-600 rounded transition-colors cursor-pointer"
                    >
                      <Bell className="w-4 h-4 text-stone-800" />
                      {notifications.length > 0 && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#78350F] rounded-full animate-pulse"></span>
                      )}
                    </button>

                    {/* Sign Out */}
                    <button
                      onClick={logout}
                      className="p-1.5 hover:bg-rose-50 text-rose-800 rounded transition-colors cursor-pointer"
                      title="Cerrar Sesión"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => { setIsRegisterMode(true); setActiveScreen('profile'); }}
                    className="bg-[#1C1917] text-white hover:bg-stone-900 border border-stone-850 font-mono text-[9px] px-2 py-1 flex items-center gap-1 cursor-pointer transition-all uppercase"
                  >
                    REGISTRARSE
                  </button>
                )}
              </div>
            </div>

              {/* VIRTUAL PUSH NOTIFICATION OVERLAY PANEL */}
              {showNotifications && (
                <div className="absolute top-[55px] right-2 left-2 max-h-[350px] bg-white rounded-none border-2 border-[#1C1917] shadow-xl z-50 p-3.5 flex flex-col font-sans animate-fadeIn">
                  <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-stone-200">
                    <span className="text-xs font-mono text-[#78350F] font-bold">HISTORIAL DE NOTIFICACIONES</span>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-[10px] font-mono text-stone-500 hover:text-stone-900"
                    >
                      [X] Cerrar
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-2 max-h-[250px] pr-1">
                    {notifications.length === 0 ? (
                      <p className="text-stone-400 font-serif text-[11px] text-center py-4 italic">
                        Sin notificaciones escritas.
                      </p>
                    ) : (
                      notifications.map(notif => (
                        <div key={notif.id} className="p-2.5 bg-[#FAF9F5] text-[11px] border border-stone-200">
                          <div className="flex justify-between items-start mb-0.5">
                            <span className="font-serif font-bold text-[#1c1917]">{notif.title}</span>
                            <span className="text-[8px] font-mono text-stone-500">
                              {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-stone-600 text-[10px] leading-relaxed font-sans">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* ==================================== */}
              {/* MAIN APP SHELL CONTENT ROUTER */}
              {/* ==================================== */}
              <div className="flex-1 p-4 mb-20">
                
                {/* 1. APP HOME ROUTE */}
                {activeScreen === 'home' && (
                  <div className="space-y-4 animate-fadeIn">
                    
                    {/* Welcome banner suggested */}
                    <div className="bg-[#FAF9F5] p-4 rounded-none border border-stone-200/80 shadow-xs space-y-2">
                      <span className="text-[9px] font-mono text-[#78350F] uppercase tracking-wider block font-bold">INFORMACIÓN DE ACCESO</span>
                      <h3 className="text-base font-serif font-bold text-[#1C1917]">Bienvenido, {currentUser.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-stone-700 font-sans leading-relaxed">
                        <Sparkles className="w-3.5 h-3.5 text-[#78350F] shrink-0" />
                        <span>Facultad: <strong className="text-stone-900">{currentUser.career}</strong></span>
                      </div>
                      <p className="text-[11px] text-[#57534E] font-serif italic mt-1 leading-normal border-t border-stone-200/60 pt-2">
                        Pabellón sugerido hoy según tus asignaturas registradas: <br />
                        <strong className="text-stone-900 not-italic font-sans text-xs underline decoration-stone-400">{suggestedBuilding}</strong>
                      </p>
                    </div>

                    {/* ==================== ACTIVE USER TURNS / ACTIVE BOOKING DECK ==================== */}
                    {activeReservation ? (
                      /* ACTIVE RESERVATION CONTROLS */
                      <div className="bg-white border-2 border-[#1C1917] p-5 rounded-none space-y-3.5 shadow-md">
                        
                        {/* Countdown Header */}
                        <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                          <span className="flex items-center gap-1.5 text-xs text-[#78350F] font-serif font-bold uppercase tracking-wider">
                            <Clock className="w-4 h-4 animate-pulse text-[#78350F]" />
                            RESERVA ACTIVA
                          </span>
                          <span className="bg-[#FAF9F5] text-stone-850 px-2.5 py-0.5 text-[10px] font-mono border border-stone-300">
                             Locker {activeReservation.lockerNumber}
                          </span>
                        </div>

                        {/* Locker location details */}
                        <p className="text-[11px] text-stone-700 font-serif flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-stone-600" />
                          <span>Módulo: <strong>{activeReservation.building}</strong></span>
                        </p>

                        {/* Interactive Hardware Controller Simulator */}
                        <div className="bg-[#FAF9F5] p-3 border border-stone-200 space-y-2.5">
                          <div className="flex justify-between items-center text-[10px] font-mono text-stone-600">
                            <span>Estado de Compuerta:</span>
                            <span className={`font-bold uppercase ${doorOpen ? 'text-[#15803D]' : 'text-stone-505'}`}>
                              {doorOpen ? '● Puerta ABIERTA' : '○ Cerrado (Bloqueado)'}
                            </span>
                          </div>

                          <div className="flex gap-2 pt-1">
                            {/* Toggle lock door */}
                            <button
                              onClick={simulateLockAction}
                              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 font-mono text-[10px] font-bold uppercase transition-all cursor-pointer border ${
                                doorOpen 
                                  ? 'bg-stone-200 hover:bg-stone-300 text-stone-800 border-stone-300' 
                                  : 'bg-[#1C1917] text-white hover:bg-[#2E2A24] border-[#1C1917]'
                              }`}
                            >
                              {doorOpen ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                              {doorOpen ? 'Bloquear puerta' : 'Destrabar imán'}
                            </button>
                            
                            {/* Release Booking */}
                            <button
                              onClick={handleEndReservation}
                              className="bg-white hover:bg-rose-50 text-rose-800 border border-[#D6D3D1] flex items-center justify-center gap-1 py-1.5 px-2 font-sans font-bold text-[10px] uppercase transition-all cursor-pointer"
                            >
                              Entregar
                            </button>
                          </div>
                        </div>

                        {/* QR Code generator graphic display area */}
                        <div className="flex flex-col items-center justify-center text-center pt-3 border-t border-stone-100">
                          <QRCode value={activeReservation.qrCodeValue} size={150} />
                          <p className="text-[10px] text-stone-500 mt-2.5 font-serif italic max-w-[210px] leading-relaxed">
                            Aproxima el lector óptico del módulo {activeReservation.lockerNumber} a esta pantalla.
                          </p>

                          {/* Quick Simulate Scanner Trigger */}
                          <button
                            onClick={simulateQRScan}
                            disabled={isScanning}
                            className="mt-3.5 bg-[#FAF9F5] text-[#1C1917] hover:bg-stone-200 border border-stone-300 text-[10px] font-mono font-bold py-2 px-3 rounded-none flex items-center gap-1.5 transition-all w-full justify-center cursor-pointer"
                          >
                            <QrCode className="w-3.5 h-3.5 text-[#1C1917]" />
                            {isScanning ? 'Transmitiendo fotones...' : 'Simular Lectura QR Física'}
                          </button>

                          {scanSuccess && (
                            <span className="text-[10.5px] text-emerald-700 font-mono mt-1.5 font-bold block animate-pulse">
                              ✔ Cerradura desmontada con éxito.
                            </span>
                          )}
                        </div>

                      </div>
                    ) : (
                      /* CATALOG TO BOOK LOCKERS */
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-stone-200 pb-1.5">
                          <h4 className="text-xs font-serif font-bold tracking-widest text-[#1C1917] uppercase">
                            Catálogo de Casilleros
                          </h4>
                          <span className="text-[10px] bg-[#F5F4F0] px-2 py-0.5 border border-stone-200 text-[#57534E] font-mono font-bold">
                            {filteredLockers.filter(l => l.status === 'available').length} LIBRES DE {filteredLockers.length}
                          </span>
                        </div>

                        {/* Filters Panel inside Mobile App */}
                        <div className="bg-[#FAF9F5] p-3 rounded-none border border-stone-200 space-y-2.5 shadow-2xs">
                          
                          {/* Building select */}
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-stone-700 flex items-center gap-1.5 font-serif font-bold">
                              <MapPin className="w-3.5 h-3.5 text-[#1C1917]" /> Filtrar Pabellón:
                            </span>
                            <select
                              value={selectedBuildingFilter}
                              onChange={e => setSelectedBuildingFilter(e.target.value)}
                              className="bg-white border border-stone-300 text-[10px] text-stone-850 px-2.5 py-1 rounded-none outline-none font-serif"
                            >
                              <option value="">Todos los Pabellones</option>
                              {BUILDINGS.map(b => (
                                <option key={b.id} value={b.name}>{b.name.replace('Pabellón ', 'Pab. ')}</option>
                              ))}
                            </select>
                          </div>

                          {/* Size/Type filter buttons */}
                          <div className="flex gap-1.5 pt-1">
                            <button
                              onClick={() => setSelectedTypeFilter('all')}
                              className={`flex-1 text-[9px] font-mono font-bold py-1.5 border transition-all cursor-pointer ${
                                selectedTypeFilter === 'all'
                                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                                  : 'bg-white text-stone-600 border-stone-200 hover:text-stone-900 hover:border-stone-400'
                              }`}
                            >
                              TODOS
                            </button>
                            <button
                              onClick={() => setSelectedTypeFilter('large_architecture')}
                              className={`flex-1 text-[9px] font-mono font-bold py-1.5 border transition-all cursor-pointer ${
                                selectedTypeFilter === 'large_architecture'
                                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                                  : 'bg-white text-stone-600 border-stone-200 hover:text-stone-900 hover:border-stone-400'
                              }`}
                              title="Maquetas y Planos"
                            >
                              ARQ (XL)
                            </button>
                            <button
                              onClick={() => setSelectedTypeFilter('standard')}
                              className={`flex-1 text-[9px] font-mono font-bold py-1.5 border transition-all cursor-pointer ${
                                selectedTypeFilter === 'standard'
                                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                                  : 'bg-white text-stone-600 border-stone-200 hover:text-stone-900 hover:border-stone-400'
                              }`}
                            >
                              ESTÁNDAR
                            </button>
                          </div>

                        </div>

                        {/* Lockers Grid view inside phone representation */}
                        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                          {filteredLockers.map(locker => {
                            const isAvailable = locker.status === 'available';
                            return (
                              <div
                                key={locker.id}
                                className={`p-3 rounded-none border transition-all flex items-center justify-between ${
                                  isAvailable
                                    ? 'bg-white border-stone-200 hover:border-stone-400 shadow-2xs'
                                    : 'bg-[#FAF9F5] border-stone-200 opacity-60'
                                }`}
                              >
                                <div className="min-w-0 pr-2">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-serif font-extrabold text-xs text-[#1C1917]">Locker {locker.number}</span>
                                    <span className={`w-2 h-2 rounded-full ${
                                      isAvailable 
                                        ? 'bg-[#15803D]' 
                                        : locker.status === 'maintenance' 
                                        ? 'bg-rose-700' 
                                        : 'bg-amber-600'
                                    }`}></span>
                                  </div>
                                  <p className="text-[10px] text-stone-500 font-serif mt-0.5 truncate">
                                    {locker.building.replace('Pabellón ', 'Pab. ')} • Piso {locker.floor}
                                  </p>
                                  <p className="text-[10px] text-stone-700 font-mono mt-0.5">
                                    {locker.type === 'large_architecture' ? '📐 Maquetas y Planos A1' :
                                     locker.type === 'special_tools' ? '🛠 Herramientas' : '🎒 Estándar'}
                                  </p>
                                </div>

                                <div className="shrink-0">
                                  {isAvailable ? (
                                    <button
                                      onClick={() => handleReserveClick(locker)}
                                      className="bg-[#1C1917] hover:bg-[#2E2A24] text-white font-serif font-bold text-[9px] tracking-wider py-1.5 px-3.5 rounded-none transition-all cursor-pointer uppercase border border-[#1C1917]"
                                    >
                                      RESERVAR
                                    </button>
                                  ) : (
                                    <span className="text-[8.5px] font-mono text-stone-500 uppercase font-black tracking-wide">
                                      {locker.status === 'maintenance' ? 'FueradeServ.' : 'En reserva'}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                      </div>
                    )}

                  </div>
                )}

                {/* 2. CAMPUS MAP ROUTE */}
                {activeScreen === 'map' && (
                  <div className="space-y-4 animate-fadeIn">
                    <h3 className="text-xs font-serif font-extrabold tracking-widest text-[#1C1917] uppercase mb-1">
                      LOCALIZACIÓN DE SISTEMAS
                    </h3>
                    <p className="text-stone-600 text-[11px] leading-relaxed font-serif italic">
                      Ubicación de módulos equipados con cerraduras biomédico-ópticas de soporte digital.
                    </p>
                    
                    <CampusMap
                      onSelectBuilding={(bName) => setSelectedBuildingFilter(bName)}
                      selectedBuilding={selectedBuildingFilter}
                    />

                    <button
                      onClick={() => { setActiveScreen('home'); }}
                      className="w-full bg-white border border-stone-350 hover:bg-stone-50 text-stone-800 font-serif text-xs py-2 px-4 rounded-none transition-all"
                    >
                      Volver y Ver Casilleros
                    </button>
                  </div>
                )}

                {/* 3. HISTORIAL DE RESERVAS ROUTE */}
                {activeScreen === 'history' && (
                  <div className="space-y-4 animate-fadeIn">
                    <h3 className="text-xs font-serif font-extrabold tracking-widest text-[#1C1917] uppercase border-b border-stone-200 pb-1">
                      Mi Historial Académico
                    </h3>

                    <div className="space-y-2.5">
                      {userReservations.length === 0 ? (
                        <p className="text-stone-500 font-serif text-[11px] text-center bg-white p-6 border border-stone-250 italic">
                          No registras reservas anteriores todavía.
                        </p>
                      ) : (
                        userReservations.map((res, idx) => (
                          <div key={idx} className="bg-white border border-stone-200 p-3.5 space-y-1.5 text-xs shadow-2xs">
                            <div className="flex justify-between items-center border-b border-stone-105 pb-1">
                              <span className="font-serif font-bold text-stone-900">Casillero {res.lockerNumber}</span>
                              <span className={`px-2 py-0.5 text-[8px] font-mono font-bold uppercase ${
                              res.status === 'active' ? 'bg-[#FAF9F5] text-[#78350F] border border-stone-300' : 'bg-stone-100 text-stone-500'
                            }`}>
                                {res.status === 'active' ? 'En Curso' : 'Completado'}
                              </span>
                            </div>
                            <p className="text-[10px] text-stone-602 font-mono truncate">{res.building}</p>
                            <p className="text-[9px] text-stone-500 font-mono">
                              Asignación: {new Date(res.startTime).toLocaleString()}
                            </p>
                            {res.status === 'completed' && (
                              <p className="text-[10px] text-emerald-800 font-serif italic mt-1 font-medium">
                                ✔ Devolución registrada correctamente.
                              </p>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* 4. PROFILE ROUTE */}
                {activeScreen === 'profile' && (
                  <div className="space-y-4 animate-fadeIn">
                    <h3 className="text-xs font-serif font-extrabold tracking-widest text-[#1C1917] uppercase border-b border-stone-200 pb-1">
                      {currentUser ? 'Mi Perfil de Campus' : 'Identificación de Campus'}
                    </h3>

                    {currentUser ? (
                      <div className="space-y-4">
                        <div className="bg-white p-4 border border-stone-200 text-center flex flex-col items-center shadow-2xs">
                          <img
                            src={currentUser.avatarUrl}
                            alt="Profile avatar"
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-full border-2 border-[#1C1917] shadow-sm object-cover"
                          />
                          <h4 className="text-stone-900 font-serif font-bold text-sm mt-3">{currentUser.name}</h4>
                          <p className="text-[#78350F] font-mono font-bold text-xs mt-0.5">{currentUser.email}</p>
                          <hr className="w-full border-stone-200 my-3" />
                          
                          <div className="w-full text-left space-y-2.5 text-xs">
                            <div className="flex justify-between py-1 border-b border-stone-100">
                              <span className="text-stone-500 font-serif">Matrícula Universitaria:</span>
                              <span className="text-stone-900 font-mono font-bold">{currentUser.code}</span>
                            </div>
                            <div className="flex justify-between py-1 border-b border-stone-100">
                              <span className="text-stone-500 font-serif">Grado / Rol:</span>
                              <span className="text-stone-900 font-bold capitalize">{currentUser.role === 'student' ? 'Estudiante' : 'Docente'}</span>
                            </div>
                            <div className="flex justify-between py-1">
                              <span className="text-stone-500 font-serif">Facultad / Carrera:</span>
                              <span className="text-stone-900 font-bold">{currentUser.career}</span>
                            </div>
                          </div>
                        </div>

                        {/* Account registration switcher option */}
                        <div className="bg-white p-4 border border-stone-200 space-y-2">
                          <h4 className="text-[10px] font-mono font-bold text-[#78350F] uppercase">Multiusuarios SmartLocker Go</h4>
                          <p className="text-[10px] text-stone-500 font-serif italic">
                            Puedes registrar otros nombres/usuarios en la app para simular interacciones multiusuario.
                          </p>
                          <button
                            onClick={() => {
                              logout();
                              setIsRegisterMode(true);
                              setActiveScreen('profile');
                            }}
                            className="w-full text-center bg-[#1C1917] hover:bg-stone-900 text-[#FAF9F5] font-mono font-bold text-[10px] py-1.5 px-3 block transition-colors cursor-pointer"
                          >
                            REGISTRAR NUEVA CUENTA
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* LOGIN OR REGISTRATION FORM COMPACT */
                      <div className="bg-white border-2 border-[#1C1917] p-5 shadow-xs my-1 text-left">
                        {isRegisterMode ? (
                          /* REGISTER ACCOUNT */
                          <form onSubmit={handleRegisterSubmit} className="space-y-3.5 animate-fadeIn">
                            <h3 className="text-xs font-serif font-bold text-[#1C1917] uppercase tracking-wider mb-2 border-b border-stone-200 pb-1.5 flex items-center gap-1.5">
                              <UserCheck className="w-4 h-4 text-[#78350F]" />
                              Registrar Nombre y Usuario
                            </h3>
                            <div>
                              <label className="block text-[9px] text-[#57534E] font-mono uppercase mb-0.5 font-bold">Nombre Completo</label>
                              <input
                                type="text"
                                required
                                placeholder="Ej: Andrea Mendoza"
                                value={regName}
                                onChange={e => setRegName(e.target.value)}
                                className="w-full bg-white border border-stone-300 px-3 py-1.5 text-xs text-[#1C1917] focus:border-[#1C1917] outline-none transition-all placeholder:text-stone-400"
                              />
                            </div>

                            <div>
                              <label className="block text-[9px] text-[#57534E] font-mono uppercase mb-0.5 font-bold">Código Universitario (Usuario)</label>
                              <input
                                type="text"
                                required
                                placeholder="Ej: 20231452"
                                value={regCode}
                                onChange={e => setRegCode(e.target.value)}
                                className="w-full bg-white border border-stone-300 px-3 py-1.5 text-xs text-[#1C1917] focus:border-[#1C1917] outline-none font-mono transition-all placeholder:text-stone-400"
                              />
                            </div>

                            <div>
                              <label className="block text-[9px] text-[#57534E] font-mono uppercase mb-0.5 font-bold">Correo Institucional (.pe)</label>
                              <input
                                type="email"
                                required
                                placeholder="Ej: andrea@universidad.edu.pe"
                                value={regEmail}
                                onChange={e => setRegEmail(e.target.value)}
                                className="w-full bg-white border border-stone-300 px-3 py-1.5 text-xs text-[#1C1917] focus:border-[#1C1917] outline-none transition-all font-mono placeholder:text-stone-400"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[9px] text-[#57534E] font-mono uppercase mb-0.5 font-bold">Grado</label>
                                <select
                                  value={regRole}
                                  onChange={e => setRegRole(e.target.value as any)}
                                  className="w-full bg-white border border-stone-300 px-1 py-1.5 text-xs text-[#1C1917] outline-none"
                                >
                                  <option value="student">Estudiante</option>
                                  <option value="teacher">Docente</option>
                                  <option value="staff">Personal</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-[9px] text-[#57534E] font-mono uppercase mb-0.5 font-bold">Especialidad</label>
                                <select
                                  value={regCareer}
                                  onChange={e => setRegCareer(e.target.value)}
                                  className="w-full bg-white border border-stone-300 px-1 py-1.5 text-xs text-[#1C1917] outline-none"
                                >
                                  <option value="Arquitectura y Urbanismo">Arquitectura</option>
                                  <option value="Diseño Industrial">Diseño Industrial</option>
                                  <option value="Ingeniería de Sistemas">Sistemas</option>
                                  <option value="Ingeniería Mecánica">Mecánica</option>
                                  <option value="Docencia General">Docente</option>
                                </select>
                              </div>
                            </div>

                            <button
                              type="submit"
                              className="w-full mt-3 bg-[#1C1917] hover:bg-stone-900 text-white font-serif font-bold text-xs py-2 px-4 transition-all cursor-pointer border"
                            >
                              REGISTRAR Y INGRESAR
                            </button>
                          </form>
                        ) : (
                          /* LOGIN ACC */
                          <form onSubmit={handleLoginSubmit} className="space-y-4 animate-fadeIn">
                            <h3 className="text-xs font-serif font-bold text-[#1C1917] uppercase tracking-wider mb-2 border-b border-stone-200 pb-1.5">Ingresar con Credenciales</h3>
                            <div>
                              <label className="block text-[9px] text-[#57534E] font-mono uppercase mb-1 font-bold">Código o Correo</label>
                              <input
                                type="text"
                                required
                                placeholder="Ej: 20231452 o andrea@universidad.edu.pe"
                                value={loginEmail}
                                onChange={e => setLoginEmail(e.target.value)}
                                className="w-full bg-white border border-stone-300 px-3 py-2 text-xs text-[#1C1917] focus:border-[#1C1917] outline-none transition-all placeholder:text-stone-400"
                              />
                            </div>

                            <div className="bg-[#FAF9F5] p-2.5 border border-stone-200 text-[10px] text-stone-750 font-mono leading-relaxed">
                              • Cuenta UCV: <span className="font-bold border-b border-[#1C1917]">77349390</span> o <span className="font-bold border-b border-[#1C1917]">mneciosup@ucv.vallejo</span><br />
                              • Estudiante: <span className="font-bold border-b border-[#1C1917]">20231452</span><br />
                              • Docente: <span className="font-bold border-b border-[#1C1917]">elena.rossi@universidad.edu.pe</span>
                            </div>

                            <button
                              type="submit"
                              className="w-full bg-[#1C1917] hover:bg-stone-900 text-white font-serif font-bold text-xs py-2.5 px-4 transition-all cursor-pointer"
                            >
                              INGRESAR
                            </button>
                          </form>
                        )}

                        <button
                          type="button"
                          onClick={() => setIsRegisterMode(!isRegisterMode)}
                          className="w-full text-center mt-3.5 text-[11px] text-[#57534E] hover:text-[#1C1917] underline font-sans font-medium"
                        >
                          {isRegisterMode ? '¿Ya tienes una cuenta? Inicia Sesión' : '¿Eres un alumno nuevo? Regístrate aquí'}
                        </button>
                      </div>
                    )}

                    <div className="bg-[#FAF9F5] p-3 text-[10px] text-stone-600 flex items-start gap-2 border border-stone-200 text-left">
                      <Shield className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                      <p className="leading-relaxed font-serif italic">
                        La credencial móvil es intransferible y posee firmas digitales RSA-512 de revocación automática tras expiración.
                      </p>
                    </div>
                  </div>
                )}

              </div>

              {/* LOCKER RESERVATION TIMEOUT SELECTOR MODAL (Inside Phone Simulation) */}
              {showLockerModal && selectedLockerToReserve && (
                <div className="absolute inset-0 bg-[#FCFBF9]/98 z-50 p-4 flex flex-col justify-start overflow-y-auto animate-fadeIn pb-20">
                  <div className="bg-white p-5 border-2 border-[#1C1917] space-y-4 shadow-2xl my-2">
                    <h4 className="text-sm font-serif font-bold text-[#1C1917] flex items-center gap-1.5 uppercase tracking-wider pb-1.5 border-b border-stone-200">
                      <Sparkles className="w-4 h-4 text-[#78350F]" />
                      Configurar Reserva
                    </h4>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[9px] text-stone-500 font-mono block uppercase font-bold">Casillero:</span>
                        <strong className="text-[#1C1917] font-serif font-black">Locker {selectedLockerToReserve.number}</strong>
                        <p className="text-[10px] text-stone-600 font-serif truncate">{selectedLockerToReserve.building.replace('Pabellón ', 'Pab. ')}</p>
                      </div>
                      <div>
                        <span className="text-[9px] text-stone-500 font-mono block uppercase font-bold">Tipo:</span>
                        <span className="text-[10px] text-stone-800 font-mono bg-[#FAF9F5] px-1.5 py-0.5 border border-stone-200 block truncate mt-0.5" title={selectedLockerToReserve.sizeDescription}>
                          {selectedLockerToReserve.sizeDescription}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] text-stone-500 font-mono uppercase mb-1 font-bold">Duración útil del turno:</label>
                      <div className="flex items-center justify-between text-xs font-mono text-[#78350F] bg-[#FAF9F5] p-1.5 border border-stone-200">
                        <span>Horas estimadas:</span>
                        <strong className="text-[#1C1917] text-xs">{(reservationDuration / 60).toFixed(1)} Horas</strong>
                      </div>
                      <input
                        type="range"
                        min="30"
                        max="480"
                        step="30"
                        value={reservationDuration}
                        onChange={e => setReservationDuration(Number(e.target.value))}
                        className="w-full accent-[#1C1917] cursor-pointer mt-2"
                      />
                      <div className="flex justify-between text-[8px] text-stone-500 font-mono mt-0.5">
                        <span>30 m</span>
                        <span>8 Horas (Máx)</span>
                      </div>
                    </div>

                    {/* IDENTIFY GUEST VISITOR BEFORE BOOKING */}
                    {!currentUser && (
                      <div className="border border-[#1C1917] bg-[#FAF9F5] p-3 space-y-3">
                        <div className="flex items-center justify-between border-b border-stone-200 pb-1.5">
                          <span className="text-[9px] font-bold text-[#1C1917] font-mono uppercase">
                            {isRegisterMode ? 'Datos del Usuario' : 'Ingresar código'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsRegisterMode(!isRegisterMode)}
                            className="text-[9px] text-[#78350F] font-mono underline font-bold uppercase hover:text-stone-900 cursor-pointer"
                          >
                            {isRegisterMode ? 'Tengo Cuenta' : 'Nueva Cuenta'}
                          </button>
                        </div>

                        {isRegisterMode ? (
                          <div className="space-y-2">
                            <div>
                              <label className="block text-[8px] text-stone-500 font-mono uppercase font-black">Nombre Completo</label>
                              <input
                                type="text"
                                placeholder="Ej: Andrea Mendoza"
                                value={regName}
                                onChange={e => setRegName(e.target.value)}
                                className="w-full bg-white border border-stone-300 px-2 py-1 text-[11px] outline-none font-serif text-[#1C1917]"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-1.5">
                              <div>
                                <label className="block text-[8px] text-stone-500 font-mono uppercase font-black">Código</label>
                                <input
                                  type="text"
                                  placeholder="Ej: 20231452"
                                  value={regCode}
                                  onChange={e => setRegCode(e.target.value)}
                                  className="w-full bg-white border border-stone-300 px-2 py-1 text-[11px] outline-none font-mono text-[#1C1917]"
                                />
                              </div>
                              <div>
                                <label className="block text-[8px] text-stone-500 font-mono uppercase font-black">Correo</label>
                                <input
                                  type="email"
                                  placeholder="andrea@univ.pe"
                                  value={regEmail}
                                  onChange={e => setRegEmail(e.target.value)}
                                  className="w-full bg-white border border-stone-300 px-2 py-1 text-[11px] outline-none font-mono text-[#1C1917]"
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5">
                              <div>
                                <select
                                  value={regRole}
                                  onChange={e => setRegRole(e.target.value as any)}
                                  className="w-full bg-white border border-stone-300 px-1 py-1 text-[10px] outline-none text-[#1C1917]"
                                >
                                  <option value="student">Estudiante</option>
                                  <option value="teacher">Docente</option>
                                  <option value="staff">Personal</option>
                                </select>
                              </div>
                              <div>
                                <select
                                  value={regCareer}
                                  onChange={e => setRegCareer(e.target.value)}
                                  className="w-full bg-white border border-stone-300 px-1 py-1 text-[10px] outline-none text-[#1C1917]"
                                >
                                  <option value="Arquitectura y Urbanismo">Arquitectura</option>
                                  <option value="Diseño Industrial">Diseño Ind.</option>
                                  <option value="Ingeniería de Sistemas">Sistemas</option>
                                  <option value="Docencia General">Docente</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            <div>
                              <label className="block text-[8px] text-stone-500 font-mono uppercase font-black">Código / Correo Registrado</label>
                              <input
                                type="text"
                                placeholder="Ej: 20231452 o tu correo.pe"
                                value={loginEmail}
                                onChange={e => setLoginEmail(e.target.value)}
                                className="w-full bg-white border border-stone-300 px-2 py-1 text-[11px] outline-none font-mono text-[#1C1917]"
                              />
                            </div>
                            <span className="text-[8px] font-mono text-[#78350F] block">
                              💡 Si ingresas un código nuevo, se registrará una cuenta al instante.
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex gap-2 pt-1 border-t border-stone-100">
                      <button
                        onClick={() => { setShowLockerModal(false); setSelectedLockerToReserve(null); }}
                        className="flex-1 bg-white hover:bg-stone-50 text-stone-600 hover:text-stone-900 py-1.5 px-3 font-serif text-[10px] font-bold tracking-wide uppercase transition-colors border border-stone-300 cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={confirmReservation}
                        className="flex-1 bg-[#1C1917] hover:bg-[#2E2A24] text-white font-serif font-bold py-1.5 px-3 text-[10px] tracking-wide uppercase transition-colors cursor-pointer"
                      >
                        Confirmar y Entrar
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SMARTPHONE BOTTOM NAV TILES BAR */}
              <div className="absolute bottom-0 left-0 right-0 h-[64px] bg-[#FAF9F5] border-t border-stone-200 flex items-center justify-around px-4 z-40">
                <button
                  onClick={() => { setActiveScreen('home'); setShowNotifications(false); }}
                  className={`flex flex-col items-center justify-center transition-colors cursor-pointer ${
                    activeScreen === 'home' ? 'text-[#1C1917] font-bold scale-105' : 'text-stone-400 hover:text-stone-800'
                  }`}
                >
                  <Key className="w-4.5 h-4.5 mb-0.5" />
                  <span className="text-[9px] font-mono uppercase font-bold">Lockers</span>
                </button>

                <button
                  onClick={() => { setActiveScreen('map'); setShowNotifications(false); }}
                  className={`flex flex-col items-center justify-center transition-colors cursor-pointer ${
                    activeScreen === 'map' ? 'text-[#1C1917] font-bold scale-105' : 'text-stone-400 hover:text-stone-800'
                  }`}
                >
                  <MapPin className="w-4.5 h-4.5 mb-0.5" />
                  <span className="text-[9px] font-mono uppercase font-bold">Mapa</span>
                </button>

                <button
                  onClick={() => { setActiveScreen('history'); setShowNotifications(false); }}
                  className={`flex flex-col items-center justify-center transition-colors cursor-pointer ${
                    activeScreen === 'history' ? 'text-[#1C1917] font-bold scale-105' : 'text-stone-400 hover:text-stone-800'
                  }`}
                >
                  <Clock className="w-4.5 h-4.5 mb-0.5" />
                  <span className="text-[9px] font-mono uppercase font-bold">Historial</span>
                </button>

                <button
                  onClick={() => { setActiveScreen('profile'); setShowNotifications(false); }}
                  className={`flex flex-col items-center justify-center transition-colors cursor-pointer ${
                    activeScreen === 'profile' ? 'text-[#1C1917] font-bold scale-105' : 'text-stone-400 hover:text-stone-800'
                  }`}
                >
                  <User className="w-4.5 h-4.5 mb-0.5" />
                  <span className="text-[9px] font-mono uppercase font-bold">Perfil</span>
                </button>
              </div>

            </div>

        </div>

        {/* Secure Software Indicator LED at the bottom of the phone */}
        <div className="absolute bottom-[4px] left-1/2 transform -translate-x-1/2 w-28 h-1 bg-stone-900 rounded-full z-50"></div>

       </div>

     </div>
   );


};
