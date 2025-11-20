import React, { useEffect, useState } from 'react';
import PlayerCard from '../components/PlayerCard';
import { fetchPlayersFromPublic } from '../services/cricketApi';

export default function Players() {
  const [players, setPlayers] = useState([]);
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sw-favorites')) || [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchPlayersFromPublic()
      .then(data => {
        // data expected as an array; adapt to returned shape
        const list = data?.players || data || [];
        // map minimal shape used by PlayerCard
        const mapped = list.map((p, idx) => ({
          id: p.id || p.pid || idx + 1,
          name: p.name || p.player_name || p.fullName || `Player ${idx + 1}`,
          role: p.role || p.position || p.role || 'Player',
          bio: p.description || p.bio || '',
          image: p.image || `/assets/player${(idx % 3) + 1}.jpg`
        }));
        setPlayers(mapped);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load players.');
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('sw-favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  function toggleFavorite(id) {
    setFavorites(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  }

  const filtered = players.filter(p => (p.name + ' ' + p.role).toLowerCase().includes(query.toLowerCase()));

  return (
    <section>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <h2>Our Star Players</h2>
        <input placeholder="Search players..." value={query} onChange={e => setQuery(e.target.value)} style={{padding:8}} />
      </div>

      {loading && <p>Loading players...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}

      <div style={{display:'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12}}>
        {filtered.map(p => (
          <PlayerCard key={p.id} player={p} isFavorite={favorites.includes(p.id)} onToggleFavorite={toggleFavorite} />
        ))}
      </div>
    </section>
  );
}