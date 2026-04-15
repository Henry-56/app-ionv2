'use client';

import dynamic from 'next/dynamic';
import Sidebar from '@/components/Dashboard/Sidebar';
import { useSimulation } from '@/hooks/useSimulation';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, User, Map as MapIcon, ShieldAlert } from 'lucide-react';

const Map = dynamic(() => import('@/components/Map/Map'), { 
  ssr: false,
  loading: () => <div style={{ height: '100%', background: '#0a0c10', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Inicializando Mapa...</div>
});

export default function Home() {
  const { sensors, trucks, trashSpots, notifications, addTrashSpot } = useSimulation();
  const [showNotification, setShowNotification] = useState(false);
  const [isMarkingMode, setIsMarkingMode] = useState(false);

  return (
    <main style={{ display: 'flex', height: '100vh', width: '100vw', background: 'var(--background)' }}>
      {/* Dynamic Sidebar */}
      <Sidebar 
        sensors={sensors} 
        trucks={trucks} 
        trashSpots={trashSpots} 
        onAddSpot={addTrashSpot}
        isMarkingMode={isMarkingMode}
        onToggleMarking={() => setIsMarkingMode(!isMarkingMode)}
      />

      {/* Main Content Area */}
      <div style={{ flex: 1, position: 'relative', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {/* Header Overlay */}
        <nav className="glass" style={{ width: '100%', padding: '0.75rem 1.5rem', borderRadius: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <ShieldAlert size={18} color="var(--primary)" />
            <h2 style={{ fontWeight: '700', fontSize: '1rem', letterSpacing: '0.05em' }}>CENTRO DE MONITOREO MUNICIPAL - HUANCAYO</h2>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setShowNotification(!showNotification)}>
              <Bell size={20} />
              {notifications.length > 0 && (
                <span style={{ position: 'absolute', top: -2, right: -2, width: '8px', height: '8px', background: 'var(--danger)', borderRadius: '50%' }}></span>
              )}
            </div>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(45deg, #2dd4bf, #3b82f6)' }}></div>
          </div>
        </nav>

        {/* Map Container */}
        <div style={{ flex: 1, position: 'relative', borderRadius: '1rem', overflow: 'hidden', border: '1px solid var(--card-border)' }}>
          <Map 
            sensors={sensors} 
            trucks={trucks} 
            trashSpots={trashSpots} 
            isMarkingMode={isMarkingMode}
            onMapClick={(lat, lng) => {
              addTrashSpot({
                lat,
                lng,
                risk: 'high',
                description: 'Punto reportado vía marcador de mapa',
                responsible: 'MPH - Fiscalización / Unidad de Respuesta'
              });
              setIsMarkingMode(false);
            }}
          />
        </div>

        {/* Notifications Popover */}
        <AnimatePresence>
          {showNotification && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="glass"
              style={{ 
                position: 'absolute', 
                top: '5rem', 
                right: '2rem', 
                width: '300px', 
                maxHeight: '400px', 
                zIndex: 2000, 
                borderRadius: '1rem', 
                padding: '1rem',
                border: '1px solid var(--card-border)'
              }}
            >
              <h4 style={{ marginBottom: '1rem', fontSize: '0.875rem' }}>Alertas Recientes</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {notifications.length > 0 ? (
                  notifications.map(n => (
                    <div key={n.id} style={{ padding: '0.5rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.05)', fontSize: '0.75rem' }}>
                      {n.message}
                    </div>
                  ))
                ) : (
                  <p style={{ opacity: 0.5, fontSize: '0.75rem' }}>No hay alertas nuevas</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}
