import { Locker, BuildingInfo, LockerLog, User } from './types';

export const BUILDINGS: BuildingInfo[] = [
  { id: 'pab_arquitectura', name: 'Pabellón B (Arquitectura)', description: 'Espacios optimizados para maquetas, tableros y planos de gran formato.', icon: 'drafting-compass', totalLockers: 18 },
  { id: 'pab_ingenieria', name: 'Pabellón A (Ingeniería)', description: 'Equipados con conexiones secundarias para guardar laptops y herramientas de laboratorio.', icon: 'cpu', totalLockers: 15 },
  { id: 'biblioteca', name: 'Biblioteca Central', description: 'Lockers estándar para mochilas y material de estudio general.', icon: 'book-open', totalLockers: 12 },
  { id: 'polideportivo', name: 'Complejo Polideportivo', description: 'Lockers con ventilación para implementos deportivos y aseo.', icon: 'trophy', totalLockers: 8 }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'user_mneciosup',
    name: 'Mayeli Neciosup',
    code: '77349390',
    email: 'mneciosup@ucv.vallejo',
    role: 'student',
    career: 'Ingeniería de Sistemas',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_1',
    name: 'Andrea Mendoza',
    code: '20231452',
    email: 'andrea.mendoza@universidad.edu.pe',
    role: 'student',
    career: 'Arquitectura y Urbanismo',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_2',
    name: 'Mateo Quispe',
    code: '20220811',
    email: 'mateo.quispe@universidad.edu.pe',
    role: 'student',
    career: 'Ingeniería de Sistemas',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_3',
    name: 'Dra. Elena Rossi',
    code: 'D-99827',
    email: 'elena.rossi@universidad.edu.pe',
    role: 'teacher',
    career: 'Diseño Industrial',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_4',
    name: 'Juan Carlos Díaz',
    code: 'S-10492',
    email: 'juan.diaz@universidad.edu.pe',
    role: 'staff',
    career: 'Coordinador de Laboratorio S1',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_5',
    name: 'Lucía Quispe Flores',
    code: '71234901',
    email: 'lquispe@ucvvirtual.edu.pe',
    role: 'student',
    career: 'Ingeniería Civil',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_6',
    name: 'Diego Flores Ramos',
    code: '74829302',
    email: 'dfloresr@ucvvirtual.edu.pe',
    role: 'student',
    career: 'Ingeniería de Sistemas',
    avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_7',
    name: 'Carlos Arana Benites',
    code: '73849103',
    email: 'caranab@ucvvirtual.edu.pe',
    role: 'student',
    career: 'Ingeniería Industrial',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_8',
    name: 'Milagros Ramos Torres',
    code: '76295019',
    email: 'mramost@ucvvirtual.edu.pe',
    role: 'student',
    career: 'Arquitectura y Urbanismo',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_9',
    name: 'Rodrigo Torres Astocondor',
    code: '75930214',
    email: 'rtorresa@ucvvirtual.edu.pe',
    role: 'student',
    career: 'Derecho y Ciencias Políticas',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_10',
    name: 'Camila Benites Salcedo',
    code: '74910543',
    email: 'cbenitess@ucvvirtual.edu.pe',
    role: 'student',
    career: 'Diseño Industrial',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_11',
    name: 'Jhon Astocondor Farfán',
    code: '73920148',
    email: 'jastocondorf@ucvvirtual.edu.pe',
    role: 'student',
    career: 'Ingeniería de Sistemas',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_12',
    name: 'Valeria Salcedo Vílchez',
    code: '72491028',
    email: 'vsalcedov@ucvvirtual.edu.pe',
    role: 'student',
    career: 'Psicología',
    avatarUrl: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_13',
    name: 'Dr. Marcos Farfán Vílchez',
    code: 'D-88219',
    email: 'mfarfanv@ucvvirtual.edu.pe',
    role: 'teacher',
    career: 'Docencia General',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'user_14',
    name: 'Fiorella Vílchez Castro',
    code: 'S-20512',
    email: 'fvilchezc@ucvvirtual.edu.pe',
    role: 'staff',
    career: 'Soporte Administrativo',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150'
  }
];

export const INITIAL_LOCKERS: Locker[] = [
  // Pabellón Arquitectura (18 Lockers)
  { id: 'lock_arq_01', number: 'BQ-101', building: 'Pabellón B (Arquitectura)', floor: 1, status: 'available', type: 'large_architecture', sizeDescription: 'X-Large: Especial para Maquetas, Planos A1 y Tableros' },
  { id: 'lock_arq_02', number: 'BQ-102', building: 'Pabellón B (Arquitectura)', floor: 1, status: 'occupied', type: 'large_architecture', sizeDescription: 'X-Large: Especial para Maquetas, Planos A1 y Tableros', assignedUserId: 'user_1', assignedUserName: 'Andrea Mendoza' },
  { id: 'lock_arq_03', number: 'BQ-103', building: 'Pabellón B (Arquitectura)', floor: 1, status: 'available', type: 'large_architecture', sizeDescription: 'X-Large: Especial para Maquetas, Planos A1 y Tableros' },
  { id: 'lock_arq_04', number: 'BQ-104', building: 'Pabellón B (Arquitectura)', floor: 1, status: 'maintenance', type: 'standard', sizeDescription: 'Standard: Mochilas, Cascos, Portaplanos Mediano' },
  { id: 'lock_arq_05', number: 'BQ-105', building: 'Pabellón B (Arquitectura)', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_arq_06', number: 'BQ-106', building: 'Pabellón B (Arquitectura)', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_arq_07', number: 'BQ-107', building: 'Pabellón B (Arquitectura)', floor: 1, status: 'available', type: 'large_architecture', sizeDescription: 'X-Large: Especial para Maquetas, Planos A1 y Tableros' },
  { id: 'lock_arq_08', number: 'BQ-108', building: 'Pabellón B (Arquitectura)', floor: 1, status: 'available', type: 'special_tools', sizeDescription: 'Medium-Special: Soporte para herramientas y planos' },
  { id: 'lock_arq_09', number: 'BQ-109', building: 'Pabellón B (Arquitectura)', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_arq_10', number: 'BQ-201', building: 'Pabellón B (Arquitectura)', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_arq_11', number: 'BQ-202', building: 'Pabellón B (Arquitectura)', floor: 2, status: 'reserved', type: 'large_architecture', sizeDescription: 'X-Large: Especial para Maquetas, Planos A1 y Tableros', assignedUserId: 'user_3', assignedUserName: 'Dra. Elena Rossi', currentReservationId: 'res_sample_1' },
  { id: 'lock_arq_12', number: 'BQ-203', building: 'Pabellón B (Arquitectura)', floor: 2, status: 'available', type: 'special_tools', sizeDescription: 'Medium-Special: Soporte para herramientas y planos' },
  { id: 'lock_arq_13', number: 'BQ-204', building: 'Pabellón B (Arquitectura)', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_arq_14', number: 'BQ-205', building: 'Pabellón B (Arquitectura)', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_arq_15', number: 'BQ-206', building: 'Pabellón B (Arquitectura)', floor: 2, status: 'available', type: 'large_architecture', sizeDescription: 'X-Large: Especial para Maquetas y Tableros' },
  { id: 'lock_arq_16', number: 'BQ-207', building: 'Pabellón B (Arquitectura)', floor: 2, status: 'maintenance', type: 'large_architecture', sizeDescription: 'X-Large: Especial para Maquetas y Tableros' },
  { id: 'lock_arq_17', number: 'BQ-208', building: 'Pabellón B (Arquitectura)', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_arq_18', number: 'BQ-209', building: 'Pabellón B (Arquitectura)', floor: 2, status: 'available', type: 'special_tools', sizeDescription: 'Medium-Special: Soporte para herramientas y planos' },

  // Pabellón Ingeniería (15 Lockers)
  { id: 'lock_ing_01', number: 'ING-101', building: 'Pabellón A (Ingeniería)', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_ing_02', number: 'ING-102', building: 'Pabellón A (Ingeniería)', floor: 1, status: 'occupied', type: 'special_tools', sizeDescription: 'Medium-Special: Herramientas, Multímetros y Ordenadores portátiles', assignedUserId: 'user_2', assignedUserName: 'Mateo Quispe' },
  { id: 'lock_ing_03', number: 'ING-103', building: 'Pabellón A (Ingeniería)', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_ing_04', number: 'ING-104', building: 'Pabellón A (Ingeniería)', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_ing_05', number: 'ING-105', building: 'Pabellón A (Ingeniería)', floor: 1, status: 'available', type: 'special_tools', sizeDescription: 'Medium-Special: Herramientas y Protoboards' },
  { id: 'lock_ing_06', number: 'ING-106', building: 'Pabellón A (Ingeniería)', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_ing_07', number: 'ING-107', building: 'Pabellón A (Ingeniería)', floor: 1, status: 'available', type: 'special_tools', sizeDescription: 'Medium-Special: Herramientas y Computadores portátiles' },
  { id: 'lock_ing_08', number: 'ING-201', building: 'Pabellón A (Ingeniería)', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_ing_09', number: 'ING-202', building: 'Pabellón A (Ingeniería)', floor: 2, status: 'maintenance', type: 'special_tools', sizeDescription: 'Medium-Special: Multímetro, herramientas y protoboards integrados' },
  { id: 'lock_ing_10', number: 'ING-203', building: 'Pabellón A (Ingeniería)', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_ing_11', number: 'ING-204', building: 'Pabellón A (Ingeniería)', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_ing_12', number: 'ING-205', building: 'Pabellón A (Ingeniería)', floor: 2, status: 'available', type: 'special_tools', sizeDescription: 'Medium-Special: Herramientas, Computadores portátiles' },
  { id: 'lock_ing_13', number: 'ING-206', building: 'Pabellón A (Ingeniería)', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_ing_14', number: 'ING-207', building: 'Pabellón A (Ingeniería)', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_ing_15', number: 'ING-208', building: 'Pabellón A (Ingeniería)', floor: 2, status: 'available', type: 'special_tools', sizeDescription: 'Medium-Special: Soporte para Equipos Electrónicos' },

  // Biblioteca Central (12 Lockers)
  { id: 'lock_bib_01', number: 'BIB-101', building: 'Biblioteca Central', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_bib_02', number: 'BIB-102', building: 'Biblioteca Central', floor: 1, status: 'occupied', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops', assignedUserId: 'user_4', assignedUserName: 'Juan Carlos Díaz' },
  { id: 'lock_bib_03', number: 'BIB-103', building: 'Biblioteca Central', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_bib_04', number: 'BIB-104', building: 'Biblioteca Central', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_bib_05', number: 'BIB-105', building: 'Biblioteca Central', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_bib_06', number: 'BIB-106', building: 'Biblioteca Central', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_bib_07', number: 'BIB-201', building: 'Biblioteca Central', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_bib_08', number: 'BIB-202', building: 'Biblioteca Central', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_bib_09', number: 'BIB-203', building: 'Biblioteca Central', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_bib_10', number: 'BIB-204', building: 'Biblioteca Central', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_bib_11', number: 'BIB-205', building: 'Biblioteca Central', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },
  { id: 'lock_bib_12', number: 'BIB-206', building: 'Biblioteca Central', floor: 2, status: 'available', type: 'standard', sizeDescription: 'Standard: Mochilas y Laptops' },

  // Polideportivo (8 Lockers)
  { id: 'lock_dep_01', number: 'DEP-101', building: 'Complejo Polideportivo', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Ropa deportiva e implementos' },
  { id: 'lock_dep_02', number: 'DEP-102', building: 'Complejo Polideportivo', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Ropa deportiva e implementos' },
  { id: 'lock_dep_03', number: 'DEP-103', building: 'Complejo Polideportivo', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Ropa deportiva e implementos' },
  { id: 'lock_dep_04', number: 'DEP-104', building: 'Complejo Polideportivo', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Ropa deportiva e implementos' },
  { id: 'lock_dep_05', number: 'DEP-105', building: 'Complejo Polideportivo', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Ropa deportiva e implementos' },
  { id: 'lock_dep_06', number: 'DEP-106', building: 'Complejo Polideportivo', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Ropa deportiva e implementos' },
  { id: 'lock_dep_07', number: 'DEP-107', building: 'Complejo Polideportivo', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Ropa deportiva e implementos' },
  { id: 'lock_dep_08', number: 'DEP-108', building: 'Complejo Polideportivo', floor: 1, status: 'available', type: 'standard', sizeDescription: 'Standard: Ropa deportiva e implementos' }
];

export const INITIAL_LOGS: LockerLog[] = [
  {
    id: 'log_01',
    timestamp: new Date(Date.now() - 3600000 * 4).toISOString(), // 4h ago
    lockerId: 'lock_arq_02',
    lockerNumber: 'BQ-102',
    building: 'Pabellón B (Arquitectura)',
    userId: 'user_1',
    userName: 'Andrea Mendoza',
    userCode: '20231452',
    action: 'reserve',
    details: 'Reserva creada exitosamente vía SmartLocker Go.'
  },
  {
    id: 'log_02',
    timestamp: new Date(Date.now() - 3600000 * 3.5).toISOString(), // 3.5h ago
    lockerId: 'lock_arq_02',
    lockerNumber: 'BQ-102',
    building: 'Pabellón B (Arquitectura)',
    userId: 'user_1',
    userName: 'Andrea Mendoza',
    userCode: '20231452',
    action: 'open',
    details: 'Apertura de puerta con código QR del usuario.'
  },
  {
    id: 'log_03',
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), // 2h ago
    lockerId: 'lock_ing_02',
    lockerNumber: 'ING-102',
    building: 'Pabellón A (Ingeniería)',
    userId: 'user_2',
    userName: 'Mateo Quispe',
    userCode: '20220811',
    action: 'reserve',
    details: 'Reserva de locker para herramientas de microelectrónica.'
  },
  {
    id: 'log_04',
    timestamp: new Date(Date.now() - 3600000 * 1.8).toISOString(), // 1.8h ago
    lockerId: 'lock_ing_02',
    lockerNumber: 'ING-102',
    building: 'Pabellón A (Ingeniería)',
    userId: 'user_2',
    userName: 'Mateo Quispe',
    userCode: '20220811',
    action: 'open',
    details: 'Sincronizado QR de ingreso. Locker Abierto.'
  },
  {
    id: 'log_05',
    timestamp: new Date(Date.now() - 3600000 * 1.2).toISOString(), // 1.2h ago
    lockerId: 'lock_ing_02',
    lockerNumber: 'ING-102',
    building: 'Pabellón A (Ingeniería)',
    userId: 'user_2',
    userName: 'Mateo Quispe',
    userCode: '20220811',
    action: 'close',
    details: 'Cerradura magnética acoplada correctamente. Locker Cerrado.'
  },
  {
    id: 'log_06',
    timestamp: new Date(Date.now() - 1800000).toISOString(), // 30m ago
    lockerId: 'lock_arq_06',
    lockerNumber: 'BQ-202',
    building: 'Pabellón B (Arquitectura)',
    userId: 'user_3',
    userName: 'Dra. Elena Rossi',
    userCode: 'D-99827',
    action: 'reserve',
    details: 'Reserva temporal para entrega de tableros de dibujo.'
  }
];
