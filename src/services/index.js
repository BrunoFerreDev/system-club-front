import { apiClient } from './apiClient';

// --- Dashboard Services ---
export const getDashboardData = async () => {
  // await apiClient.get('/dashboard');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        nextMatch: {
          homeTeam: { name: 'United FC', logo: 'https://placehold.co/100x100/001C41/FFFFFF?text=UFC', color: '#001C41' },
          awayTeam: { name: 'City Rovers', logo: 'https://placehold.co/100x100/1E1E1E/FFFFFF?text=CR', color: '#1E1E1E' },
          competition: 'Premier League • Semana 24',
          date: 'Sábado, 24 Oct, 2023',
          time: '19:45 GMT',
          stadium: 'Old Trafford, Manchester',
          officials: {
            referee: 'Michael Oliver',
            assistants: 'S. Burt, D. Cook',
            var: 'Stuart Attwell'
          }
        },
        squadStatus: {
          activeSelection: 22,
          injured: 4,
          suspended: 2
        },
        disciplinaryAlerts: [
          { id: 1, player: 'Marcus Rashford', type: 'roja', reason: 'Suspendido: 2 Partidos Restantes' },
          { id: 2, player: 'Bruno Fernandes', type: 'amarilla', reason: 'A 1 amarilla de la suspensión' },
          { id: 3, player: 'Lisandro Martinez', type: 'amarilla', reason: 'A 1 amarilla de la suspensión' }
        ],
        recentResults: [
          { id: 1, date: '17 Oct, 2023', opponent: 'Chelsea FC', venue: 'Visitante', result: 'V 2 - 1', status: 'win' },
          { id: 2, date: '12 Oct, 2023', opponent: 'Liverpool', venue: 'Local', result: 'E 0 - 0', status: 'draw' },
          { id: 3, date: '05 Oct, 2023', opponent: 'Arsenal', venue: 'Visitante', result: 'D 1 - 3', status: 'loss' }
        ]
      });
    }, 400);
  });
};

// --- Plantilla Services ---
export const getPlayers = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 'FA-99201', name: 'Marcus Sterling', position: 'DEL', number: 7, status: 'Activo', cards: { yellow: 2, red: 0 }, image: 'https://placehold.co/50x50/EEE/333?text=MS' },
        { id: 'FA-88122', name: 'David Alaba', position: 'DEF', number: 4, status: 'Suspendido', cards: { yellow: 0, red: 1 }, image: 'https://placehold.co/50x50/EEE/333?text=DA' },
        { id: 'FA-77341', name: 'Enzo Fernández', position: 'MED', number: 10, status: 'Activo', cards: { yellow: 4, red: 0 }, image: 'https://placehold.co/50x50/EEE/333?text=EF' },
        { id: 'FA-11202', name: 'Jan Oblak', position: 'POR', number: 13, status: 'Activo', cards: { yellow: 0, red: 0 }, image: 'https://placehold.co/50x50/EEE/333?text=JO' }
      ]);
    }, 600);
  });
};

// --- Cuerpo Tecnico Services ---
export const getCoachingStaff = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 'CT-1001', name: 'Pep Guardiola', role: 'Entrenador Principal', status: 'Activo', cards: { yellow: 1, red: 0 }, image: 'https://placehold.co/50x50/EEE/333?text=PG' },
        { id: 'CT-1002', name: 'Mikel Arteta', role: 'Segundo Entrenador', status: 'Activo', cards: { yellow: 0, red: 0 }, image: 'https://placehold.co/50x50/EEE/333?text=MA' },
        { id: 'CT-1003', name: 'Julio Tous', role: 'Prep. Físico', status: 'Activo', cards: { yellow: 0, red: 0 }, image: 'https://placehold.co/50x50/EEE/333?text=JT' },
        { id: 'CT-1004', name: 'Xabier Mancisidor', role: 'Entrenador Porteros', status: 'Activo', cards: { yellow: 0, red: 0 }, image: 'https://placehold.co/50x50/EEE/333?text=XM' }
      ]);
    }, 600);
  });
};

// --- Calendario Services ---
export const getMatches = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          date: 'Sábado, 26 de Oct. de 2024',
          time: '15:00',
          competition: 'Premier League',
          matchday: 'JORNADA 9',
          homeTeam: { name: 'Arsenal', logo: 'https://placehold.co/60x60/EF0107/FFFFFF?text=ARS' },
          awayTeam: { name: 'Liverpool', logo: 'https://placehold.co/60x60/C8102E/FFFFFF?text=LIV' },
          stadium: 'Emirates Stadium, Londres',
          broadcast: 'Sky Sports',
          officials: { referee: 'Anthony Taylor', var: 'John Brooks' }
        },
        {
          id: 2,
          date: 'Domingo, 27 de Oct. de 2024',
          time: '14:00',
          competition: 'Premier League',
          matchday: 'JORNADA 9',
          homeTeam: { name: 'West Ham', logo: 'https://placehold.co/60x60/7A263A/FFFFFF?text=WHU' },
          awayTeam: { name: 'Man United', logo: 'https://placehold.co/60x60/DA291C/FFFFFF?text=MUN' },
          stadium: 'London Stadium, Londres',
          officials: { referee: 'David Coote', var: 'Michael Oliver' }
        }
      ]);
    }, 500);
  });
};

// --- Disciplinary Services ---
export const getDisciplinaryRecords = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          entity: { name: 'Leo Mancini', role: 'Primer Entrenador', initals: 'LM' },
          date: '18 Oct 2023',
          type: 'Mala Conducta en el Área Técnica',
          details: '£5,000 de Multa y 1 Partido de Sanción',
          status: 'Resuelto'
        },
        {
          id: 2,
          entity: { name: 'Samuel Tessema', role: 'Jugador (ID: #882)', initals: 'ST' },
          date: '15 Oct 2023',
          type: 'Juego Brusco Grave',
          details: '3 Partidos de Sanción (Mandatorio)',
          status: 'Revisión Pendiente'
        },
        {
          id: 3,
          entity: { name: 'D. Rossini', role: 'Personal Fisioterapeuta', initals: 'DR' },
          date: '12 Oct 2023',
          type: 'Error Administrativo',
          details: 'Advertencia Emitida',
          status: 'Caso Cerrado'
        }
      ]);
    }, 400);
  });
};
