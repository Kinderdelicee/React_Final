import { useEffect, useState } from 'react';
import { CharacterCard } from '../components/common/CharacterCard';
import { ErrorState } from '../components/common/ErrorState';
import { Loader } from '../components/common/Loader';
import { Modal } from '../components/common/Modal';
import { getCharacters } from '../services/api';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Character } from '../types/rickMorty';

export function ExplorePage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useLocalStorage<Character[]>('favorites', []);

  useEffect(() => {
    let isMounted = true;

    async function loadCharacters() {
      try {
        setLoading(true);
        setError('');
        const data = await getCharacters();

        if (isMounted) {
          setCharacters(data.results);
        }
      } catch {
        if (isMounted) {
          setError('Unable to load API data. Please check your connection and retry.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadCharacters();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFavorite = (character: Character) => {
    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some((item) => item.id === character.id);

      if (exists) {
        return currentFavorites.filter((item) => item.id !== character.id);
      }

      return [...currentFavorites, character];
    });
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => window.location.reload()} />;
  }

  return (
    <section className="page">
      <header className="page__header page__header--split">
        <div>
          <h1>Explore Characters</h1>
          <p>Axios fetch, responsive cards, favorite storage, and a modal detail view.</p>
        </div>
        <label className="search-field">
          <span className="search-field__label">Search</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search characters"
          />
        </label>
      </header>

      <div className="character-grid">
        {filteredCharacters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
            onSelect={setSelectedCharacter}
            onToggleFavorite={toggleFavorite}
            isFavorite={favorites.some((item) => item.id === character.id)}
          />
        ))}
      </div>

      <Modal isOpen={selectedCharacter !== null} title={selectedCharacter?.name ?? 'Character details'} onClose={() => setSelectedCharacter(null)}>
        {selectedCharacter ? (
          <div className="modal__details">
            <img src={selectedCharacter.image} alt={selectedCharacter.name} />
            <div>
              <p><strong>Status:</strong> {selectedCharacter.status}</p>
              <p><strong>Species:</strong> {selectedCharacter.species}</p>
              <p><strong>Origin:</strong> {selectedCharacter.origin.name}</p>
              <p><strong>Location:</strong> {selectedCharacter.location.name}</p>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
