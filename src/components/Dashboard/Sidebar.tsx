'use client';

import { Activity, Truck as TruckIcon, AlertTriangle, Wind, Info, MapPin } from 'lucide-react';
import { Sensor, Truck, TrashSpot } from '@/data/mockData';
import NormativeAssistant from '@/components/RAG/NormativeAssistant';

interface SidebarProps {
  sensors: Sensor[];
  trucks: Truck[];
  trashSpots: TrashSpot[];
  onAddSpot: (spot: any) => void;
  isMarkingMode: boolean;
  onToggleMarking: () => void;
}

const Sidebar = ({ sensors, trucks, trashSpots, onAddSpot, isMarkingMode, onToggleMarking }: SidebarProps) => {
  const criticalCount = trashSpots.filter(s => s.risk === 'high').length;
  const activeSensors = sensors.filter(s => s.status === 'active').length;

  return (
    <aside className="glass" style={{ width: '380px', height: '100vh', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', overflowY: 'auto' }}>
      <header>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '800', background: 'linear-gradient(to right, #2dd4bf, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
          ECOHUANCAYO AI
        </h1>
        <p style={{ opacity: 0.6, fontSize: '0.875rem' }}>Gestión Inteligente de Residuos</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="glass" style={{ padding: '1rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Activity size={20} color="var(--primary)" />
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{activeSensors}</span>
          <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>Sensores Activos</span>
        </div>
        <div className="glass" style={{ padding: '1rem', borderRadius: '1rem', border: '1px solid var(--danger)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <AlertTriangle size={20} color="var(--danger)" />
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{criticalCount}</span>
          <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>Alertas Rojas</span>
        </div>
      </div>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: '600', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reporte de Incidencias</h3>
        <button 
          className="glass" 
          onClick={onToggleMarking}
          style={{ 
            width: '100%', 
            padding: '0.75rem', 
            borderRadius: '0.75rem', 
            color: isMarkingMode ? 'white' : 'var(--primary)', 
            background: isMarkingMode ? 'var(--danger)' : 'transparent',
            border: `1px solid ${isMarkingMode ? 'var(--danger)' : 'var(--primary)'}`, 
            textAlign: 'center', 
            fontSize: '0.875rem',
            cursor: 'pointer',
            transition: '0.3s'
          }}
        >
          <MapPin size={16} /> {isMarkingMode ? 'CANCELAR MARCADO' : 'MARCAR ZONA CONTAMINADA'}
        </button>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: '600', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Asistente Normativo RAG</h3>
        <NormativeAssistant />
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: '600', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Sensores en Tiempo Real</h3>
        {sensors.map(s => (
          <div key={s.id} className="glass" style={{ padding: '1rem', borderRadius: '0.75rem', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <strong>{s.name}</strong>
              <div style={{ display: 'flex', gap: '4px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: s.gasLevels.methane > 40 ? 'var(--danger)' : 'var(--safe)' }}></div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.8 }}>
              <span>Metano</span>
              <span>{s.gasLevels.methane.toFixed(1)} ppm</span>
            </div>
            <div className="progress-bar" style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '4px' }}>
              <div style={{ width: `${Math.min(100, s.gasLevels.methane)}%`, height: '100%', background: 'var(--primary)', borderRadius: '2px', transition: 'width 1s ease' }}></div>
            </div>
          </div>
        ))}
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: '600', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Flota de Camiones</h3>
        {trucks.map(t => (
          <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <TruckIcon size={20} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: '500' }}>{t.name}</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.6 }}>{t.status === 'routing' ? 'En ruta de recolección' : t.status}</div>
            </div>
          </div>
        ))}
      </section>

      <footer style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '0.75rem', opacity: 0.4 }}>
        © 2026 Muncipalidad de Huancayo - Smart City Prototype
      </footer>
    </aside>
  );
};

export default Sidebar;
