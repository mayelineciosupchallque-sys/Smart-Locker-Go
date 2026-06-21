import React, { useState, useMemo } from 'react';
import { useAppState } from '../StateContext';
import { LockerType, LockerStatus, Locker } from '../types';
import { BUILDINGS } from '../mockData';
import {
  ShieldAlert,
  PlusCircle,
  Database,
  Trash2,
  Sliders,
  Users,
  HardDrive,
  RefreshCw,
  Search,
  CheckCircle,
  AlertTriangle,
  History,
  Activity,
  UserCheck,
  Building,
  Wrench,
  Wifi
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

export const AdminPanel: React.FC = () => {
  const {
    lockers,
    logs,
    users,
    addLocker,
    updateLockerStatus,
    deleteLocker,
    resetToDefault,
    allReservations,
    registerUser
  } = useAppState();

  // Search and tabs states
  const [activeTab, setActiveTab] = useState<'overview' | 'lockers' | 'users' | 'security'>('overview');
  const [lockersFilterBuilding, setLockersFilterBuilding] = useState<string>('all');
  const [lockersSearch, setLockersSearch] = useState<string>('');
  const [logsSearch, setLogsSearch] = useState<string>('');

  // New user form states
  const [newUserName, setNewUserName] = useState('');
  const [newUserCode, setNewUserCode] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<'student' | 'teacher' | 'staff'>('student');
  const [newUserCareer, setNewUserCareer] = useState('Arquitectura y Urbanismo');
  const [userFormOpen, setUserFormOpen] = useState(false);

  // New locker form states
  const [newNumber, setNewNumber] = useState('');
  const [newBuilding, setNewBuilding] = useState(BUILDINGS[0].name);
  const [newFloor, setNewFloor] = useState(1);
  const [newType, setNewType] = useState<LockerType>('standard');
  const [newFormOpen, setNewFormOpen] = useState(false);

  // Statistics calculation
  const totalLockers = lockers.length;
  const occupiedCounter = lockers.filter(l => l.status === 'occupied').length;
  const reservedCounter = lockers.filter(l => l.status === 'reserved').length;
  const maintenanceCounter = lockers.filter(l => l.status === 'maintenance').length;
  const availableCounter = lockers.filter(l => l.status === 'available').length;
  const occupancyPercentage = totalLockers ? Math.round(((occupiedCounter + reservedCounter) / totalLockers) * 100) : 0;

  // Chart 1: Lockers status breakdown
  const statusData = [
    { name: 'Disponibles', value: availableCounter, color: '#10b981' }, // Emerald
    { name: 'Reservados', value: reservedCounter, color: '#06b6d4' },  // Cyan
    { name: 'Ocupados', value: occupiedCounter, color: '#f59e0b' },    // Amber
    { name: 'Mantenimiento', value: maintenanceCounter, color: '#ef4444' } // Rose
  ];

  // Chart 2: Lockers per Building distribution
  const buildingChartData = useMemo(() => {
    return BUILDINGS.map(b => {
      const bLockers = lockers.filter(l => l.building === b.name);
      const busy = bLockers.filter(l => l.status === 'occupied' || l.status === 'reserved').length;
      return {
        name: b.name.replace('Pabellón ', 'Pab. ').replace('Complejo ', ''),
        total: bLockers.length,
        ocupado: busy,
        disponible: bLockers.filter(l => l.status === 'available').length,
        mantenimiento: bLockers.filter(l => l.status === 'maintenance').length
      };
    });
  }, [lockers]);

  // Chart 3: Users roles breakdown
  const userRoleData = useMemo(() => {
    const students = users.filter(u => u.role === 'student').length;
    const teachers = users.filter(u => u.role === 'teacher').length;
    const staff = users.filter(u => u.role === 'staff').length;
    return [
      { name: 'Estudiantes', value: students, color: '#22d3ee' },
      { name: 'Docentes', value: teachers, color: '#a78bfa' },
      { name: 'Soporte / Staff', value: staff, color: '#fb7185' }
    ];
  }, [users]);

  // Filtered lockers lists
  const filteredLockers = useMemo(() => {
    return lockers.filter(l => {
      const matchesBuilding = lockersFilterBuilding === 'all' || l.building === lockersFilterBuilding;
      const matchesSearch =
        l.number.toLowerCase().includes(lockersSearch.toLowerCase()) ||
        (l.assignedUserName && l.assignedUserName.toLowerCase().includes(lockersSearch.toLowerCase())) ||
        l.sizeDescription.toLowerCase().includes(lockersSearch.toLowerCase());
      return matchesBuilding && matchesSearch;
    });
  }, [lockers, lockersFilterBuilding, lockersSearch]);

  // Filtered Logs
  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      return (
        log.lockerNumber.toLowerCase().includes(logsSearch.toLowerCase()) ||
        log.userName.toLowerCase().includes(logsSearch.toLowerCase()) ||
        log.userCode.toLowerCase().includes(logsSearch.toLowerCase()) ||
        log.action.toLowerCase().includes(logsSearch.toLowerCase()) ||
        log.details.toLowerCase().includes(logsSearch.toLowerCase())
      );
    });
  }, [logs, logsSearch]);

  const handleCreateLocker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNumber.trim()) return;
    addLocker(newNumber.toUpperCase(), newBuilding, newFloor, newType);
    setNewNumber('');
    setNewFormOpen(false);
  };
  // Define editorial high-contrast palette
  const COLOR_AVAILABLE = '#455E4F';      // Deep organic forest sage
  const COLOR_RESERVED = '#9B744A';       // Soft mustard / warm sand
  const COLOR_OCCUPIED = '#1C1917';       // Solid graphite charcoal
  const COLOR_MAINTENANCE = '#8E4A4A';    // Muted crimson terracotta

  // Adjust chart elements dynamically
  const statusDataLocal = [
    { name: 'Disponibles', value: availableCounter, color: COLOR_AVAILABLE },
    { name: 'Reservados', value: reservedCounter, color: COLOR_RESERVED },
    { name: 'Ocupados', value: occupiedCounter, color: COLOR_OCCUPIED },
    { name: 'Mantenimiento', value: maintenanceCounter, color: COLOR_MAINTENANCE }
  ];

  return (
    <div className="bg-white border-2 border-[#1C1917] p-6 shadow-sm h-full flex flex-col font-sans text-[#1C1917]">
      {/* Admin Panel Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#78350F] uppercase">
              UNIVERSIDAD PORTAL DE CONTROL DOCENTE Y SOPORTE
            </span>
            <div className="bg-[#FAF9F5] px-2.5 py-0.5 border border-stone-250 text-[9.5px] font-mono text-[#57534E] flex items-center gap-1 font-bold">
              ADMINISTRACIÓN ACTIVA
            </div>
          </div>
          <h2 className="text-2xl font-serif font-black tracking-tight text-[#1C1917] mt-1.5">
            SmartLocker <span className="font-serif italic font-normal text-[#78350F]">Go</span> Dashboard
          </h2>
          <p className="text-xs text-stone-500 mt-1 font-serif italic leading-relaxed">
            Mantenimiento técnico de cerraduras electromagnéticas, supervisión analítica de reservas y bitácora del campus universitario.
          </p>
        </div>

        {/* Database & Reset utilities */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              if (window.confirm('¿Seguro que deseas reiniciar toda la base de datos de casilleros? Se borrarán las reservas personalizadas.')) {
                resetToDefault();
              }
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-stone-50 text-stone-800 font-mono text-xs border border-stone-300 transition-all cursor-pointer font-bold"
          >
            <RefreshCw className="w-3.5 h-3.5 text-stone-550" />
            Reiniciar Base
          </button>
          
          <button
            onClick={() => setNewFormOpen(!newFormOpen)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#1C1917] hover:bg-[#2E2A24] text-white font-serif font-black text-xs transition-all cursor-pointer border border-[#1C1917] uppercase tracking-wider"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            Registrar Locker
          </button>
        </div>
      </div>

      {/* Register Locker Modal/Expansion */}
      {newFormOpen && (
        <form onSubmit={handleCreateLocker} className="bg-[#FAF9F5] border-2 border-[#1C1917] p-5 mt-4 animate-fadeIn">
          <h4 className="text-xs font-serif font-extrabold text-[#1C1917] uppercase tracking-wider mb-3.5 pb-2 border-b border-stone-200 flex items-center gap-1.5">
            <PlusCircle className="w-4 h-4 text-[#78350F]" />
            REGISTRO DE NUEVA UNIDAD EN EL CAMPUS
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
            <div>
              <label className="block text-[9px] text-stone-605 font-mono uppercase mb-1 font-bold">Código Identificador</label>
              <input
                type="text"
                required
                placeholder="ING-303"
                value={newNumber}
                onChange={e => setNewNumber(e.target.value)}
                className="w-full bg-white border border-stone-300 px-3 py-1.5 text-xs text-[#1C1917] uppercase rounded-none focus:border-[#1C1917] outline-none"
              />
            </div>
            <div>
              <label className="block text-[9px] text-stone-605 font-mono uppercase mb-1 font-bold font-serif">Ubicación / Pabellón</label>
              <select
                value={newBuilding}
                onChange={e => setNewBuilding(e.target.value)}
                className="w-full bg-white border border-stone-300 px-2.5 py-1.5 text-xs text-[#1C1917] rounded-none outline-none focus:border-[#1C1917]"
              >
                {BUILDINGS.map(b => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[9px] text-stone-605 font-mono uppercase mb-1 font-bold">Nivel / Piso</label>
              <select
                value={newFloor}
                onChange={e => setNewFloor(Number(e.target.value))}
                className="w-full bg-white border border-stone-300 px-2.5 py-1.5 text-xs text-[#1C1917] rounded-none outline-none"
              >
                <option value={1}>Piso 1</option>
                <option value={2}>Piso 2</option>
                <option value={3}>Piso 3</option>
              </select>
            </div>
            <div>
              <label className="block text-[9px] text-stone-605 font-mono uppercase mb-1 font-bold">Tipo de Locker</label>
              <select
                value={newType}
                onChange={e => setNewType(e.target.value as LockerType)}
                className="w-full bg-white border border-stone-300 px-2.5 py-1.5 text-xs text-[#1C1917] rounded-none outline-none"
              >
                <option value="standard">Estándar (Mochilas/Estuche)</option>
                <option value="large_architecture">Arquitectura (Planos/Cartulinas)</option>
                <option value="special_tools">Especial (Herramientas/Hardware)</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2.5 mt-4 pt-3.5 border-t border-stone-200">
            <button
              type="button"
              onClick={() => setNewFormOpen(false)}
              className="px-3 py-1 text-stone-500 hover:text-stone-900 text-xs font-mono"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-[#1C1917] hover:bg-[#2E2A24] text-white font-serif font-bold text-xs px-4 py-1.5 border border-[#1C1917] uppercase tracking-wider"
            >
              Guardar Nodo
            </button>
          </div>
        </form>
      )}

      {/* Control Navigation tabs */}
      <div className="flex flex-wrap border-b border-stone-300 gap-1 mt-4">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-3 text-xs font-mono font-bold tracking-wider relative transition-all cursor-pointer uppercase ${
            activeTab === 'overview' ? 'text-[#1C1917] border-b-2 border-[#1C1917] bg-[#FCFBF9]' : 'text-stone-400 hover:text-stone-850'
          }`}
        >
          <span className="flex items-center gap-1.5 font-serif">
            <Sliders className="w-3.5 h-3.5 text-stone-605" /> Métricas Operativas
          </span>
        </button>
        <button
          onClick={() => setActiveTab('lockers')}
          className={`px-4 py-3 text-xs font-mono font-bold tracking-wider relative transition-all cursor-pointer uppercase ${
            activeTab === 'lockers' ? 'text-[#1C1917] border-b-2 border-[#1C1917] bg-[#FCFBF9]' : 'text-stone-400 hover:text-stone-850'
          }`}
        >
          <span className="flex items-center gap-1.5 font-serif">
            <HardDrive className="w-3.5 h-3.5 text-stone-605" /> Gestionar Casilleros ({totalLockers})
          </span>
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-3 text-xs font-mono font-bold tracking-wider relative transition-all cursor-pointer uppercase ${
            activeTab === 'users' ? 'text-[#1C1917] border-b-2 border-[#1C1917] bg-[#FCFBF9]' : 'text-stone-400 hover:text-stone-850'
          }`}
        >
          <span className="flex items-center gap-1.5 font-serif">
            <Users className="w-3.5 h-3.5 text-stone-605" /> Alumnos Matriculados ({users.length})
          </span>
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`px-4 py-3 text-xs font-mono font-bold tracking-wider relative transition-all cursor-pointer uppercase ${
            activeTab === 'security' ? 'text-[#1C1917] border-b-2 border-[#1C1917] bg-[#FCFBF9]' : 'text-stone-400 hover:text-stone-850'
          }`}
        >
          <span className="flex items-center gap-1.5 font-serif">
            <ShieldAlert className="w-3.5 h-3.5 text-stone-605" /> Seguridad Bitácora
          </span>
        </button>
      </div>

      {/* TAB CONTENT PANEL */}
      <div className="flex-1 overflow-y-auto mt-4 pr-1 min-h-[350px]">
        
        {/* OVERVIEW METRICS TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Bento Grid Analytics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-[#FAF9F5] p-4 border border-stone-200">
                <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase font-black">Tasa de Ocupación</span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-2xl font-serif font-black text-[#1C1917]">{occupancyPercentage}%</span>
                  <span className="text-[10px] text-stone-500 font-serif italic">en uso</span>
                </div>
                <div className="w-full bg-stone-200 h-1 mt-2.5">
                  <div className="bg-[#1C1917] h-1" style={{ width: `${occupancyPercentage}%` }}></div>
                </div>
              </div>
 
              <div className="bg-[#FAF9F5] p-4 border border-stone-200">
                <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase font-black">Nodos Libres</span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-2xl font-serif font-black text-[#455E4F]">{availableCounter}</span>
                  <span className="text-xs text-stone-500">lockers</span>
                </div>
                <p className="text-[10px] text-stone-500 font-serif italic mt-1.5">Disposición libre de alumnos</p>
              </div>

              <div className="bg-[#FAF9F5] p-4 border border-stone-200">
                <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase font-black font-bold">Rendimiento</span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-2xl font-serif font-black text-stone-800">{reservedCounter + occupiedCounter}</span>
                  <span className="text-xs text-stone-500">turnos</span>
                </div>
                <p className="text-[10px] text-stone-500 font-serif italic mt-1.5 font-sans">Reservados o cargados hoy</p>
              </div>

              <div className="bg-[#FAF9F5] p-4 border border-stone-200">
                <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase font-black">En Mantenimiento</span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-2xl font-serif font-black text-stone-605">{maintenanceCounter}</span>
                  <span className="text-xs text-stone-500">unidades</span>
                </div>
                <p className="text-[10px] text-stone-500 font-serif italic mt-1.5">Requiere revisión eléctrica</p>
              </div>
            </div>

            {/* Recharts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Chart: Buildings Comparison bar chart */}
              <div className="bg-white p-5 border border-stone-200">
                <div className="flex items-center justify-between mb-4 border-b border-stone-200 pb-2">
                  <h4 className="font-serif font-extrabold text-[#1C1917] text-sm flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-stone-705" />
                    Asignación Logística por Pabellón
                  </h4>
                  <span className="text-[10px] font-mono text-stone-400">Total en tiempo real</span>
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={buildingChartData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                      <XAxis dataKey="name" tick={{ fill: '#44403C', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} />
                      <YAxis tick={{ fill: '#44403C', fontSize: 10 }} axisLine={false} />
                      <RechartsTooltip contentStyle={{ backgroundColor: '#FCFBF9', borderColor: '#1C1917', color: '#1C1917', fontSize: '11px', borderRadius: '0px' }} />
                      <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                      <Bar dataKey="disponible" name="Libre / Abierto" fill={COLOR_AVAILABLE} radius={[0, 0, 0, 0]} />
                      <Bar dataKey="ocupado" name="Reservado / Ocupado" fill={COLOR_OCCUPIED} radius={[0, 0, 0, 0]} />
                      <Bar dataKey="mantenimiento" name="Revisión Sensor" fill={COLOR_MAINTENANCE} radius={[0, 0, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart: Role Pie Chart */}
              <div className="bg-white p-5 border border-stone-200">
                <div className="flex items-center justify-between mb-4 border-b border-stone-200 pb-2">
                  <h4 className="font-serif font-extrabold text-[#1C1917] text-sm flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-stone-705" />
                    Carga Demográfica de Cuentas
                  </h4>
                  <span className="text-[10px] font-mono text-stone-400">Total: {users.length} alumnos</span>
                </div>
                <div className="h-60 flex flex-col sm:flex-row items-center justify-around">
                  <div className="w-[185px] h-[185px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={userRoleData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {userRoleData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip contentStyle={{ backgroundColor: '#FCFBF9', borderColor: '#1C1917', fontSize: '11px', borderRadius: '0px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-2 text-xs">
                    {userRoleData.map((r, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 inline-block" style={{ backgroundColor: r.color }}></span>
                        <span className="text-stone-500 font-serif italic text-[11px]">{r.name}:</span>
                        <span className="font-mono font-bold text-stone-900">{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Quick action: status alert timeline info */}
            <div className="bg-[#FAF9F5] border-l-4 border-[#78350F] p-4 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#78350F] shrink-0 mt-0.5" />
              <div>
                <h5 className="font-serif font-bold text-xs text-[#1C1917] uppercase tracking-wider">TECNOLOGÍA DE ENLACE SEGURO</h5>
                <p className="text-stone-605 text-xs mt-1 leading-relaxed font-sans">
                  Todos los nodos de lockers están vinculados al servidor central por protocolos de señal segura. Al presentarse la credencial universitaria, el interruptor automático de solenoide libera el perno de seguridad mecánico en menos de 0.2 segundos. Los logboards monitorean las devoluciones de manera autoritativa para el control institucional.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* LOCKERS GESTION TAB */}
        {activeTab === 'lockers' && (
          <div className="space-y-4">
            
            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#FAF9F5] p-3 border border-stone-200">
              <div className="flex items-center bg-white border border-stone-300 px-2.5 py-1.5 max-w-xs w-full">
                <Search className="w-3.5 h-3.5 text-stone-405 mr-1.5" />
                <input
                  type="text"
                  placeholder="Buscar por código, alumno asignado..."
                  value={lockersSearch}
                  onChange={e => setLockersSearch(e.target.value)}
                  className="bg-transparent border-none text-xs text-[#1C1917] focus:outline-none w-full outline-none placeholder:text-stone-400 font-serif"
                />
              </div>

              {/* Building filter Select */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-stone-500 uppercase font-bold">Pabellón de Facultad:</span>
                <select
                  value={lockersFilterBuilding}
                  onChange={e => setLockersFilterBuilding(e.target.value)}
                  className="bg-white border border-stone-300 text-xs text-[#1C1917] px-2.5 py-1.5 rounded-none outline-none focus:border-[#1C1917]"
                >
                  <option value="all">Sistemas Completos</option>
                  {BUILDINGS.map(b => (
                    <option key={b.id} value={b.name}>{b.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Lockers Table */}
            <div className="overflow-x-auto border border-stone-200 bg-white shadow-xs">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FAF9F5] border-b-2 border-stone-350 text-stone-850 font-serif font-black text-[10px] uppercase tracking-wide">
                    <th className="p-3">ID Módulo</th>
                    <th className="p-3">Pabellón / Facultad</th>
                    <th className="p-3">Tipo / Dimensiones</th>
                    <th className="p-3">Estado Óptico</th>
                    <th className="p-3">Alumno Asignado</th>
                    <th className="p-3 text-right">Mantenimiento de Nodo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {filteredLockers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-stone-500 font-serif italic">
                        No se encontraron nodos correspondientes a los filtros de la facultad.
                      </td>
                    </tr>
                  ) : (
                    filteredLockers.map(locker => (
                      <tr key={locker.id} className="hover:bg-stone-50 transition-colors">
                        <td className="p-3 font-mono font-bold text-[#1C1917]">
                          <span className="bg-[#FAF9F5] px-2.5 py-1 rounded-none border border-stone-200 flex items-center gap-1.5 w-fit">
                            <span className={`w-2 h-2 rounded-full ${
                              locker.status === 'available' ? 'bg-[#455E4F]' :
                              locker.status === 'reserved' ? 'bg-[#9B744A]' :
                              locker.status === 'occupied' ? 'bg-[#1C1917]' : 'bg-[#8E4A4A] animate-pulse'
                            }`}></span>
                            {locker.number}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="block text-[#1C1917] font-serif font-bold">{locker.building}</span>
                          <span className="text-[10px] text-stone-500 font-mono">Piso {locker.floor}</span>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 text-[10px] font-mono font-bold leading-none ${
                            locker.type === 'large_architecture' ? 'bg-[#1C1917] text-white' : 'bg-[#FAF9F5] text-stone-705 border border-stone-250'
                          }`}>
                            {locker.type === 'large_architecture' ? 'Maquetas A1' :
                             locker.type === 'special_tools' ? 'Herramientas' : 'Mochilas'}
                          </span>
                          <p className="text-[10px] text-stone-500 font-serif italic mt-0.5 truncate max-w-[200px]" title={locker.sizeDescription}>
                            {locker.sizeDescription}
                          </p>
                        </td>
                        <td className="p-3">
                          <span className={`px-2.5 py-0.5 rounded-none text-[9.5px] font-mono font-bold uppercase inline-block border ${
                            locker.status === 'available' ? 'bg-[#FAF9F5] text-emerald-800 border-stone-300' :
                            locker.status === 'reserved' ? 'bg-[#FAF9F5] text-[#9B744A] border-stone-300' :
                            locker.status === 'occupied' ? 'bg-[#1C1917] text-white border-stone-900' :
                            'bg-rose-50 text-rose-800 border-rose-200'
                          }`}>
                            {locker.status === 'available' ? 'LIBRE' :
                             locker.status === 'reserved' ? 'RESERVADO' :
                             locker.status === 'occupied' ? 'OCUPADO' : 'MANTENIMIENTO'}
                          </span>
                        </td>
                        <td className="p-3">
                          {locker.assignedUserName ? (
                            <div className="flex flex-col">
                              <span className="text-stone-900 font-serif font-bold flex items-center gap-1">
                                {locker.assignedUserName}
                              </span>
                              <span className="text-[10px] text-[#78350F] font-mono">
                                Código: {locker.assignedUserId}
                              </span>
                            </div>
                          ) : (
                            <span className="text-stone-400 font-mono">—</span>
                          )}
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            
                            {/* Toggle Maintenance Button */}
                            {locker.status === 'maintenance' ? (
                              <button
                                onClick={() => updateLockerStatus(locker.id, 'available')}
                                className="p-1 bg-white hover:bg-stone-100 text-emerald-800 hover:text-emerald-900 rounded-none transition-colors border border-stone-300 flex items-center gap-1 font-mono text-[9px] px-2 py-1 cursor-pointer"
                                title="Finalizar Mantenimiento"
                              >
                                <CheckCircle className="w-3 h-3" />
                                Habilitar
                              </button>
                            ) : (
                              <button
                                onClick={() => updateLockerStatus(locker.id, 'maintenance')}
                                className="p-1 bg-white hover:bg-rose-50 text-[#8E4A4A] hover:text-rose-900 rounded-none transition-colors border border-stone-300 flex items-center gap-1 font-mono text-[9px] px-2 py-1 cursor-pointer"
                                title="Mandar a Mantenimiento"
                              >
                                <Wrench className="w-3 h-3" />
                                Serv. Técnico
                              </button>
                            )}

                            {/* Trash Icon */}
                            <button
                              onClick={() => {
                                if (window.confirm(`¿De verdad deseas remover permanentemente el locker ${locker.number}?`)) {
                                  deleteLocker(locker.id);
                                }
                              }}
                              className="p-1.5 text-[#8E4A4A] hover:text-rose-800 hover:bg-rose-50 transition-all border border-stone-200"
                              title="Dar de baja locker"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* USERS MONITOR TAB */}
        {activeTab === 'users' && (
          <div className="space-y-4 font-serif animate-fadeIn">
            {/* Header with quick creation toggle */}
            <div className="bg-[#FAF9F5] p-4 border border-stone-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h4 className="font-serif font-black text-sm text-[#1C1917] mb-2 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#78350F]" />
                  Matrícula de Usuarios Habilitados para SmartLocker Go
                </h4>
                <p className="text-xs text-stone-600 font-serif italic leading-relaxed">
                  El consejo de facultad controla estrictamente las identidades académicas mediante el código institucional único para evitar suplantaciones o acaparamiento de los casilleros de entrega libre.
                </p>
              </div>
              <button
                onClick={() => setUserFormOpen(!userFormOpen)}
                className="bg-[#1C1917] text-white hover:bg-[#2E2A24] font-mono hover:text-stone-100 font-bold text-xs py-2 px-3 flex items-center gap-1.5 shrink-0 self-start md:self-center transition-all cursor-pointer border border-[#1C1917]"
              >
                <PlusCircle className="w-4 h-4" />
                {userFormOpen ? 'Ocultar Formulario' : 'Agregar Usuario'}
              </button>
            </div>

            {/* userFormOpen registration card */}
            {userFormOpen && (
              <form onSubmit={(e) => {
                e.preventDefault();
                if (!newUserName.trim() || !newUserCode.trim() || !newUserEmail.trim()) {
                  alert('Por favor complete todos los datos requeridos.');
                  return;
                }
                registerUser(newUserName, newUserCode, newUserEmail, newUserRole, newUserCareer, false);
                setNewUserName('');
                setNewUserCode('');
                setNewUserEmail('');
                setUserFormOpen(false);
              }} className="bg-white p-5 border-2 border-[#1C1917] space-y-4 animate-fadeIn">
                <h4 className="font-serif font-bold text-xs text-[#1C1917] uppercase tracking-wider pb-1.5 border-b border-stone-200 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-[#78350F]" />
                  Registrar Nombre y Usuario en el Sistema Académico
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] text-[#57534E] font-mono uppercase font-bold mb-1">Nombre Completo</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Pedro Infante"
                      value={newUserName}
                      onChange={e => setNewUserName(e.target.value)}
                      className="w-full bg-[#FCFBF9] border border-stone-300 px-3 py-1.5 text-xs text-[#1C1917] outline-none font-serif focus:border-[#1C1917]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-[#57534E] font-mono uppercase font-bold mb-1">Código Único (Usuario)</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: 20248811"
                      value={newUserCode}
                      onChange={e => setNewUserCode(e.target.value)}
                      className="w-full bg-[#FCFBF9] border border-stone-300 px-3 py-1.5 text-xs text-[#1C1917] outline-none font-mono focus:border-[#1C1917]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-[#57534E] font-mono uppercase font-bold mb-1">Correo Electrónico</label>
                    <input
                      type="email"
                      required
                      placeholder="Ej: pedro@universidad.edu.pe"
                      value={newUserEmail}
                      onChange={e => setNewUserEmail(e.target.value)}
                      className="w-full bg-[#FCFBF9] border border-stone-300 px-3 py-1.5 text-xs text-[#1C1917] outline-none font-mono focus:border-[#1C1917]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-[#57534E] font-mono uppercase font-bold mb-1">Rol Tecnológico</label>
                    <select
                      value={newUserRole}
                      onChange={e => setNewUserRole(e.target.value as any)}
                      className="w-full bg-white border border-stone-300 px-3 py-1.5 text-xs text-[#1C1917] outline-none"
                    >
                      <option value="student">Estudiante</option>
                      <option value="teacher">Docente</option>
                      <option value="staff">Soporte técnico / Administrativo</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-[#57534E] font-mono uppercase font-bold mb-1">Facultad / Especialidad</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Ingeniería de Sistemas"
                      value={newUserCareer}
                      onChange={e => setNewUserCareer(e.target.value)}
                      className="w-full bg-[#FCFBF9] border border-stone-300 px-3 py-1.5 text-xs text-[#1C1917] outline-none font-serif focus:border-[#1C1917]"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setUserFormOpen(false)}
                    className="bg-white hover:bg-stone-50 text-stone-600 px-4 py-2 font-mono text-xs border border-stone-300 hover:text-[#1C1917] cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="bg-[#1C1917] text-white hover:bg-[#2E2A24] px-4 py-2 font-mono text-xs font-bold font-serif cursor-pointer"
                  >
                    Registrar en Base de Datos Académica
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {users.map(user => {
                const hasAssigned = lockers.find(l => l.assignedUserId === user.id);
                return (
                  <div key={user.id} className="bg-white p-4 border border-stone-200 flex items-start gap-4 hover:border-stone-400 transition-colors">
                    {/* User avatar */}
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border border-stone-300 bg-[#FAF9F5]"
                    />
                    <div className="flex-1 font-sans">
                      <div className="flex items-center justify-between">
                        <span className="font-serif font-bold text-[#1C1917] text-sm">{user.name}</span>
                        <span className="px-2 py-0.5 rounded-none text-[9px] font-mono leading-none bg-[#FAF9F5] text-stone-800 border border-stone-200">
                          {user.role === 'student' ? 'Estudiante' :
                           user.role === 'teacher' ? 'Docente' : 'Soporte / Staff'}
                        </span>
                      </div>
                      <p className="text-[#78350F] text-xs mt-0.5 font-mono font-bold">Código: {user.code}</p>
                      <p className="text-stone-500 text-[11.5px] mt-0.5 font-serif">{user.email}</p>
                      {user.career && (
                        <p className="text-stone-500 text-[10px] mt-1 italic font-serif">
                          {user.career}
                        </p>
                      )}

                      {/* Active Locker info link */}
                      {hasAssigned ? (
                        <div className="flex items-center gap-1.5 w-fit bg-[#FAF9F5] text-stone-900 border border-stone-300 text-[10px] font-mono px-2 py-0.5 mt-2.5">
                          <CheckCircle className="w-3.5 h-3.5 text-[#455E4F]" />
                          Locker {hasAssigned.number} en {hasAssigned.building.replace('Pabellón ', 'Pab. ')}
                        </div>
                      ) : (
                        <div className="text-[10px] font-mono text-stone-400 mt-2.5 italic">
                          Sin casilleros asignados en este momento
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SECURITY LOG timeline / scan simulator */}
        {activeTab === 'security' && (
          <div className="space-y-4">
            
            <div className="bg-[#FAF9F5] p-4 border border-stone-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="font-serif font-black text-sm text-[#1C1917] flex items-center gap-1.5">
                    <History className="w-4 h-4 text-[#78350F]" />
                    Bitácora Resguardada del Campus
                  </h4>
                  <p className="text-xs text-stone-550 mt-0.5 font-serif italic">
                    Seguimiento cronológico instantáneo de cierres, asignaciones, y lecturas seguras de cripto-códigos QR.
                  </p>
                </div>
                
                <div className="flex items-center bg-white border border-stone-300 px-2 py-1 max-w-xs w-full self-end sm:self-center">
                  <Search className="w-3.5 h-3.5 text-stone-500 mr-1.5" />
                  <input
                    type="text"
                    placeholder="Filtrar bitácora..."
                    value={logsSearch}
                    onChange={e => setLogsSearch(e.target.value)}
                    className="bg-transparent border-none text-xs text-[#1C1917] focus:outline-none w-full outline-none font-serif"
                  />
                </div>
              </div>
            </div>

            {/* Logs List render */}
            <div className="space-y-2 max-h-[380px] overflow-y-auto bg-[#FAF9F5] p-3 border border-stone-200">
              {filteredLogs.length === 0 ? (
                <div className="p-8 text-center text-stone-500 font-serif italic text-xs">
                  Sin registros que coincidan con la búsqueda.
                </div>
              ) : (
                filteredLogs.map(log => (
                  <div key={log.id} className="bg-white p-3 border border-stone-205 flex items-start gap-4 text-[11.5px] hover:border-stone-350 transition-colors rounded-none">
                    
                    {/* Icon status based on action */}
                    <div className="mt-0.5 shrink-0">
                      {log.action === 'reserve' && <CheckCircle className="w-4 h-4 text-[#9B744A]" />}
                      {log.action === 'open' && <Activity className="w-4 h-4 text-[#455E4F]" />}
                      {log.action === 'close' && <AlertTriangle className="w-4 h-4 text-stone-600" />}
                      {log.action === 'release' && <CheckCircle className="w-4 h-4 text-[#455E4F]" />}
                      {log.action.includes('maintenance') && <Wrench className="w-4 h-4 text-[#8E4A4A]" />}
                    </div>

                    <div className="flex-1 min-w-0 font-sans">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-stone-100 pb-1 mb-1.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <strong className="text-[#1C1917] uppercase text-[10px] tracking-wider font-mono">LOG: {log.action.replace('_', ' ')}</strong>
                          <span className="font-mono bg-[#FAF9F5] px-1.5 py-0.5 rounded-none text-[9.5px] text-[#78350F] font-bold border border-stone-200">
                             Locker {log.lockerNumber}
                          </span>
                          <span className="text-stone-500 text-[10px] truncate">({log.building.replace('Pabellón ', 'Pab. ')})</span>
                        </div>
                        <span className="text-[10px] font-mono text-stone-500 shrink-0">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      
                      <p className="text-stone-705 text-xs font-serif italic leading-relaxed">
                        {log.details}
                      </p>

                      <p className="text-[10px] text-stone-500 mt-1 font-mono">
                        Operatividad: <span className="text-stone-700 font-bold">{log.userName}</span> (ID: {log.userCode})
                      </p>
                    </div>

                  </div>
                ))
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
