import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Character } from '../types/rickMorty';
import { CharacterCard } from '../components/common/CharacterCard';

export function FavoritesPage() {
  const [favorites, setFavorites] = useLocalStorage<Character[]>('favorites', []);

  const removeFavorite = (character: Character) => {
    setFavorites((currentFavorites) => currentFavorites.filter((item) => item.id !== character.id));
  };

  return (
    <section className="page">
      <header className="page__header">
        <h1>Favorites</h1>
        <p>Saved characters persist in localStorage.</p>
      </header>

      {favorites.length === 0 ? (
        <div className="state">
          <h2>No favorites yet</h2>
          <p>Open Explore and save a character to see it here.</p>
        </div>
      ) : (
        <div className="character-grid">
          {favorites.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              onSelect={() => undefined}
              onToggleFavorite={removeFavorite}
              isFavorite
              favoriteLabel="Remove"
            />
          ))}
        </div>
      )}
    </section>
  );
}
