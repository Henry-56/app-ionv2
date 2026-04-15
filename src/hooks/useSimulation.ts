'use client';

import { useState, useEffect, useRef } from 'react';
import { initialSensors, initialTrucks, initialTrashSpots, Sensor, Truck, TrashSpot } from '@/data/mockData';

export const useSimulation = () => {
  const [sensors, setSensors] = useState<Sensor[]>(initialSensors);
  const [trucks, setTrucks] = useState<Truck[]>(initialTrucks);
  const [trashSpots, setTrashSpots] = useState<TrashSpot[]>(initialTrashSpots);
  const [notifications, setNotifications] = useState<{ id: number; message: string; type: string }[]>([]);

  // Simulation tick
  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Update Sensors (Random fluctuations)
      setSensors(prev => prev.map(s => ({
        ...s,
        gasLevels: {
          methane: Math.max(0, s.gasLevels.methane + (Math.random() * 4 - 2)),
          ammonia: Math.max(0, s.gasLevels.ammonia + (Math.random() * 2 - 1)),
          h2s: Math.max(0, s.gasLevels.h2s + (Math.random() * 1 - 0.5)),
        },
        lastUpdate: new Date().toISOString()
      })));

      // 2. Update Trucks (Move along path)
      setTrucks(prev => prev.map(t => {
        const nextIndex = (t.currentPathIndex + 1) % t.path.length;
        const targetPos = t.path[nextIndex];
        
        // Simple interpolation for smooth-ish movement
        const currentLat = t.lat + (targetPos[0] - t.lat) * 0.1;
        const currentLng = t.lng + (targetPos[1] - t.lng) * 0.1;
        
        let newIndex = t.currentPathIndex;
        // If close enough to target point, move to next point in path
        const dist = Math.sqrt(Math.pow(targetPos[0] - currentLat, 2) + Math.pow(targetPos[1] - currentLng, 2));
        if (dist < 0.001) {
          newIndex = nextIndex;
        }

        return {
          ...t,
          lat: currentLat,
          lng: currentLng,
          currentPathIndex: newIndex
        };
      }));

      // 3. Logic: If sensor > threshold, add a notification
      // (Simplified logic for demo)
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const addTrashSpot = (spot: Omit<TrashSpot, 'id'>) => {
    const newSpot = { ...spot, id: `Z${Date.now()}` };
    setTrashSpots(prev => [...prev, newSpot]);
    setNotifications(prev => [...prev, {
      id: Date.now(),
      message: `Nuevo foco de basura reportado en: ${spot.description}`,
      type: 'warning'
    }]);
  };

  return { sensors, trucks, trashSpots, notifications, addTrashSpot };
};
