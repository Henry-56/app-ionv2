'use client';

import { useState } from 'react';
import { useRAG } from '@/hooks/useRAG';
import { Search, Gavel, Building2, BookOpen, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NormativeAssistant = () => {
  const [query, setQuery] = useState('');
  const { queryNorms, results, isSearching } = useRAG();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) queryNorms(query);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <form onSubmit={handleSearch} style={{ position: 'relative' }}>
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Consultar normativa (ej. camiones, metano)..."
          className="glass"
          style={{ 
            width: '100%', 
            padding: '0.75rem 1rem 0.75rem 2.5rem', 
            borderRadius: '0.75rem', 
            color: 'white', 
            border: '1px solid rgba(255,255,255,0.1)',
            outline: 'none',
            fontSize: '0.875rem'
          }}
        />
        <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {isSearching && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.7, fontSize: '0.75rem', padding: '1rem' }}>
            <Loader2 size={14} className="animate-spin" /> Analizando base legal...
          </div>
        )}

        <AnimatePresence>
          {!isSearching && results.map((r, idx) => (
            <motion.div 
              key={r.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass"
              style={{ padding: '1rem', borderRadius: '0.75rem', borderLeft: '3px solid var(--primary)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Gavel size={14} color="var(--primary)" />
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--primary)' }}>{r.source}</span>
              </div>
              <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>{r.title}</h4>
              <p style={{ fontSize: '0.75rem', opacity: 0.8, lineHeight: '1.4', marginBottom: '0.75rem' }}>
                {r.content}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem' }}>
                <Building2 size={12} style={{ opacity: 0.6 }} />
                <span style={{ fontSize: '0.7rem', opacity: 0.9 }}>Resp: <strong>{r.responsibleEntity}</strong></span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {!isSearching && query && results.length === 0 && (
          <p style={{ fontSize: '0.75rem', opacity: 0.5, textAlign: 'center', padding: '1rem' }}>
            No se encontraron artículos relacionados.
          </p>
        )}
      </div>
    </div>
  );
};

export default NormativeAssistant;
