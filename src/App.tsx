import React, { useState } from 'react';
import { StateProvider, useAppState } from './StateContext';
import { MobileView } from './components/MobileView';
import { AdminPanel } from './components/AdminPanel';
import {
  ShieldCheck,
  BookOpen,
  Sparkles,
  Smartphone,
  Building,
  Grid,
  Info,
  Layers,
  ArrowRight,
  Monitor,
  Volume2,
  Download,
  X,
  FileCode,
  Github,
  Terminal,
  CheckCircle2
} from 'lucide-react';

function DashboardGrid() {
  const { currentUser } = useAppState();
  const [activePaneMode, setActivePaneMode] = useState<'both' | 'student' | 'admin'>('both');
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  const downloadInstructions = () => {
    const text = `===========================================================
INSTRUCCIONES DE DESCARGA E INSTALACIÓN - SMARTLOCKER GO
===========================================================

¡Hola, Mayeli! Aquí tienes el manual paso a paso para descargar 
y ejecutar esta aplicación completa en tu dispositivo o pc local.

-----------------------------------------------------------
MÉTODO 1: DESCARGAR CÓDIGO COMPLETAMENTE DESDE GOOGLE AI STUDIO
-----------------------------------------------------------
1. Dirígete a la parte superior derecha de la interfaz de Google AI Studio.
2. Haz clic en el botón de "Settings" (Configuración / Icono de Engranaje ⚙️ o menú de opciones).
3. Selecciona la opción "Export to ZIP" para descargar el código fuente.
4. O si prefieres, selecciona "Export to GitHub" para subirlo directamente a tu cuenta.

-----------------------------------------------------------
MÉTODO 2: EJECUTAR LA APP EN TU COMPUTADORA LOCAL
-----------------------------------------------------------
Si ya descargaste el archivo ZIP:
1. Descomprime el archivo en tu computadora.
2. Abre tu terminal de comandos (cmd / terminal) en esa carpeta.
3. Asegúrate de tener instalado Node.js (https://nodejs.org).
4. Ejecuta el comando:
   npm install
5. Iniciará la instalación de dependencias, luego ejecuta:
   npm run dev
6. Abre tu navegador en la dirección indicada (usualmente http://localhost:3000) ¡y listo!

-----------------------------------------------------------
MÉTODO 3: PROBAR COMO PWA (MOBILE WEB APP) EN TU CELULAR
-----------------------------------------------------------
Puedes usar la URL compartida de esta app en tu celular:
URL de Vista Compartida:
https://ais-pre-6tfxrurkl6isgstnp7ngcw-363963471017.us-east5.run.app

1. Abre ese enlace en el navegador de tu celular (Safari en iOS o Chrome/Edge en Android).
2. Toca el botón de Compartir (iOS) o los tres puntos de opciones (Android).
3. Selecciona "Agregar a la pantalla de inicio" o "Instalar Aplicación".
4. La app se guardará con el icono nativo de SmartLocker Go y abrirá en pantalla completa sin barras de navegador.

===========================================================
¡Gracias por usar SmartLocker Go! Diseñado con cariño para Mayeli.
===========================================================`;

    const element = document.createElement("a");
    const file = new Blob([text], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "SmartLockerGo_Instrucciones_Descarga.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-[#1C1917] flex flex-col font-sans selection:bg-[#E7E5E4] selection:text-[#1C1917]">
      
      {/* Editorial Header Panel */}
      <div className="bg-[#FAF9F5] border-b-2 border-[#1C1917] px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-[#1C1917] text-[#FAF9F5] rounded font-serif italic text-base tracking-tight font-semibold flex items-center gap-1.5 shadow-md">
            <ShieldCheck className="w-5 h-5 text-[#FAF9F5]" />
            SmartLocker Go
          </div>
          <div className="border-l border-[#D6D3D1] pl-4">
            <h1 className="text-lg font-serif font-bold tracking-tight text-[#1C1917] flex items-center gap-2">
              SmartLocker Go <span className="text-xs font-mono px-2 py-0.5 bg-[#FAF9F5] text-[#1C1917] rounded border-2 border-[#1C1917] font-semibold">V2.4 PORTAL ACADÉMICO</span>
            </h1>
            <p className="text-[11px] text-[#57534E] font-serif italic mt-0.5">
              Servicio de casilleros inteligentes para el almacenamiento de maquetas, planos y pertenencias personales.
            </p>
          </div>
        </div>

        {/* Real-time Interaction Guide Banner */}
        <div className="hidden xl:flex items-center gap-2 bg-[#F5F4F0] border border-[#E7E5E4] px-4 py-2 rounded text-[11px] text-[#44403C] font-serif italic">
          <Sparkles className="w-4 h-4 text-[#78350F] shrink-0" />
          <span>Sincronización académica instantánea. Desbloquea cabinas y el registro del campus se actualizará en tiempo real.</span>
        </div>

        {/* Descargar App Button */}
        <button
          onClick={() => setShowDownloadModal(true)}
          className="flex items-center gap-1.5 bg-[#78350F] hover:bg-[#5C290B] text-white px-3.5 py-1.5 border border-[#78350F] text-[10px] font-mono font-bold tracking-wider rounded transition-all hover:shadow-xs active:scale-95 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 animate-pulse" />
          DESCARGAR CÓDIGO / INSTALAR
        </button>

        {/* View Switcher Controls (Both side-by-side or solo panes) */}
        <div className="flex items-center bg-[#F5F4F0] p-1 rounded-lg border border-[#E7E5E4] gap-1 text-[10px] font-mono font-semibold">
          <button
            onClick={() => setActivePaneMode('both')}
            className={`px-3 py-1 rounded transition-all cursor-pointer ${
              activePaneMode === 'both' ? 'bg-[#1C1917] text-white font-bold' : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            VISTA COMPLETA (SPLIT)
          </button>
          <button
            onClick={() => setActivePaneMode('student')}
            className={`px-3 py-1 rounded transition-all cursor-pointer ${
              activePaneMode === 'student' ? 'bg-[#1C1917] text-white font-bold' : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            CELULAR ALUMNO
          </button>
          <button
            onClick={() => setActivePaneMode('admin')}
            className={`px-3 py-1 rounded transition-all cursor-pointer ${
              activePaneMode === 'admin' ? 'bg-[#1C1917] text-white font-bold' : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            CONSOLA ADMIN
          </button>
        </div>
      </div>

      {/* Main Sandbox Interactive Playground Container */}
      <div className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: SMARTPHONE VISTA / SIMULATOR */}
        {(activePaneMode === 'both' || activePaneMode === 'student') && (
          <div className={`col-span-1 lg:col-span-4 ${activePaneMode === 'student' ? 'lg:col-span-12 flex flex-col items-center' : ''} space-y-4`}>
            
            {/* Guide Card above the phone */}
            <div className="bg-[#FAF9F5] p-5 rounded-lg border border-[#D6D3D1] shadow-xs font-sans w-full max-w-[375px] space-y-3">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#78350F] tracking-wider font-bold">Guía del Alumno</span>
                <p className="text-xs text-[#44403C] mt-1.5 leading-relaxed font-serif">
                  Simula el uso del casillero desde la terminal móvil. Registra tu perfil, reserva un compartimento para maquetas (XL) o estándar, y simula el desbloqueo óptico QR con el escáner.
                </p>
              </div>
              
              <div className="bg-[#F5F4F0] p-3 rounded-lg text-[10px] text-[#57534E] border border-[#E7E5E4] flex items-start gap-2">
                <Info className="w-4 h-4 text-[#78350F] shrink-0 mt-0.5" />
                <div className="font-serif">
                  <strong className="text-[#1C1917] font-semibold">Proyectos y Maquetas:</strong> Utiliza el filtro <span className="font-mono text-[#78350F] font-bold">ARQ (XL)</span> para casilleros amplios del Pabellón de Arquitectura.
                </div>
              </div>

              <button
                onClick={() => setShowDownloadModal(true)}
                className="w-full flex items-center justify-center gap-2 bg-[#78350F] hover:bg-[#5C290B] text-white font-mono font-bold text-[10.5px] py-2.5 px-3 rounded shadow-sm hover:shadow transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                <Download className="w-4 h-4 animate-bounce" />
                ¿CÓMO DESCARGAR ESTA APP?
              </button>
            </div>

            {/* Smartphone simulator */}
            <MobileView />
          </div>
        )}

        {/* RIGHT COLUMN: ADMINISTRATIVE DASHBOARD PANELS */}
        {(activePaneMode === 'both' || activePaneMode === 'admin') && (
          <div className={`col-span-1 lg:col-span-8 ${activePaneMode === 'admin' ? 'lg:col-span-12' : ''} space-y-4`}>
            
            {/* Split Screen Sync Status indicator */}
            <div className="bg-[#FAF9F5] p-4 rounded-lg border border-[#D6D3D1] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FAF9F5] border-2 border-[#1C1917] rounded flex items-center justify-center">
                  <Monitor className="w-5 h-5 text-[#1C1917]" />
                </div>
                <div>
                  <h4 className="text-xs font-serif font-bold text-[#1C1917] flex items-center gap-1.5">
                    Consola de Infraestructura Universitaria SmartLocker Go
                  </h4>
                  <p className="text-[10px] text-[#57534E] mt-0.5 font-serif italic">
                    Sincronización electrónica por canal local activo.
                  </p>
                </div>
              </div>

              <div className="flex items-center bg-white p-2 rounded border border-[#E7E5E4] px-3 text-[10px] font-mono text-[#44403C]">
                <span>Sesión Activa:</span>
                <span className="text-[#15803D] font-bold flex items-center gap-1 ml-2">
                  <span className="w-2 h-2 rounded-full bg-[#15803D] animate-ping"></span>
                  {currentUser ? currentUser.name : 'Nadie Autenticado'}
                </span>
              </div>
            </div>

            {/* Administrador panel control center */}
            <AdminPanel />
          </div>
        )}

      </div>

      {/* Footer Branding of the sandbox applet */}
      <footer className="bg-[#FAF9F5] border-t border-[#E7E5E4] py-8 text-center text-[11px] text-[#78716C] font-serif italic mt-auto shrink-0 shadow-xs">
        <p className="max-w-2xl mx-auto px-4 leading-relaxed">
          SmartLocker Go • Oficina de Planeamiento de Infraestructura Universitaria Sostenible y Servicios Generales. <br />
          Optimizando el resguardo temporal de maquetas de arquitectura, tableros de arte y laptops estudiantiles.
        </p>
        <p className="text-[10px] text-[#A8A29E] font-mono uppercase tracking-widest mt-2">
          © {new Date().getFullYear()} UNIVERSIDAD NACIONAL. CONEXIONES FIRMADAS DIGITALMENTE.
        </p>
      </footer>

      {/* DOWNLOAD / INSTALL MODAL WINDOW */}
      {showDownloadModal && (
        <div 
          id="download-modal-overlay"
          className="fixed inset-0 bg-[#1C1917]/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn"
          onClick={(e) => {
            if (e.target instanceof HTMLElement && e.target.id === 'download-modal-overlay') {
              setShowDownloadModal(false);
            }
          }}
        >
          <div className="bg-[#FCFBF9] border-2 border-[#1C1917] max-w-lg w-full rounded shadow-xl overflow-hidden animate-scaleIn">
            {/* Header */}
            <div className="bg-[#1C1917] text-[#FAF9F5] p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Download className="w-5 h-5 text-amber-500" />
                <h3 className="font-serif font-bold text-sm tracking-wide">Manual de Descarga e Instalación</h3>
              </div>
              <button 
                onClick={() => setShowDownloadModal(false)}
                className="text-[#FAF9F5]/70 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-5 text-xs text-stone-700">
              <p className="font-serif leading-relaxed text-stone-600 bg-[#FAF9F5] p-3 border-l-2 border-amber-600 rounded">
                ¡Hola <strong className="text-stone-900">Mayeli</strong>! Como este proyecto se ejecuta en un simulador dentro de tu navegador, puedes exportarlo o instalarlo en pocos pasos:
              </p>

              {/* Step 1 */}
              <div className="space-y-1.5">
                <h4 className="font-mono font-bold text-[#78350F] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[#78350F] text-white flex items-center justify-center text-[10px]">1</span>
                  EXPORTAR CÓDIGO (.ZIP) DESDE GOOGLE AI STUDIO
                </h4>
                <p className="pl-6 font-serif leading-relaxed text-stone-600">
                  En la esquina superior derecha de la interfaz de <strong>Google AI Studio</strong> (afuera de la pantalla de la app, en la barra del editor), verás un menú de <strong>Settings</strong> o tres puntos. Haz clic allí y pulsa:
                </p>
                <div className="pl-6 pt-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF9F5] border border-stone-300 font-mono text-[10px] font-bold text-stone-800 rounded">
                    <FileCode className="w-3.5 h-3.5 text-[#1C1917]" />
                    Export to ZIP
                  </span>
                  <span className="text-stone-400 mx-2">o</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF9F5] border border-stone-300 font-mono text-[10px] font-bold text-stone-800 rounded">
                    <Github className="w-3.5 h-3.5 text-[#1C1917]" />
                    Export to GitHub
                  </span>
                </div>
              </div>

              {/* Step 2 */}
              <div className="space-y-1.5">
                <h4 className="font-mono font-bold text-[#78350F] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[#78350F] text-white flex items-center justify-center text-[10px]">2</span>
                  EJECUTAR LA APP EN TU COMPUTADORA
                </h4>
                <p className="pl-6 font-serif leading-relaxed text-stone-600">
                  Descomprime el ZIP, abre tu terminal favorita en esa carpeta y ejecuta:
                </p>
                <div className="pl-6 font-mono text-[10.5px] bg-[#1C1917] text-[#A7F3D0] p-2.5 rounded shadow-inner space-y-1 select-all">
                  <div className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-[#34D399]" /> npm install</div>
                  <div className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-[#34D399]" /> npm run dev</div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="space-y-1.5">
                <h4 className="font-mono font-bold text-[#78350F] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[#78350F] text-white flex items-center justify-center text-[10px]">3</span>
                  PROBAR COMO APP MÓVIL EN TU CELULAR (PWA)
                </h4>
                <p className="pl-6 font-serif leading-relaxed text-stone-600">
                  Abre este link compartido en el Safari (iPhone) o Google Chrome (Android) de tu celular:
                </p>
                <div className="pl-6">
                  <a 
                    href="https://ais-pre-6tfxrurkl6isgstnp7ngcw-363963471017.us-east5.run.app" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-amber-850 hover:underline font-mono text-[10.5px] break-all font-bold block bg-[#FDFBF7] border border-[#FEF3C7] p-2 text-center"
                  >
                    https://ais-pre-6tfxrurkl6isgstnp7ngcw-363963471017.us-east5.run.app
                  </a>
                  <p className="mt-1.5 text-[11px] text-stone-500 font-serif italic">
                    Luego, abre el menú de compartir de tu navegador móvil y selecciona <strong>"Agregar a Inicio / Pantalla principal"</strong> para instalarla directamente sin app store.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer buttons of modal */}
            <div className="bg-[#FAF9F5] border-t border-stone-200 p-4 flex flex-col sm:flex-row gap-2 justify-end">
              <button
                onClick={downloadInstructions}
                className="flex items-center justify-center gap-2 bg-[#1C1917] hover:bg-stone-900 text-[#FAF9F5] font-mono font-bold text-[11px] py-2 px-4 shadow-xs transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                DESCARGAR CÓDIGOS E INSTRUCCIONES (.TXT)
              </button>
              <button
                onClick={() => setShowDownloadModal(false)}
                className="bg-stone-200 hover:bg-stone-300 text-stone-800 font-mono font-bold text-[11px] py-2 px-4 transition-colors cursor-pointer"
              >
                CERRAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StateProvider>
      <DashboardGrid />
    </StateProvider>
  );
}
