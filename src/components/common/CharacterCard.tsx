import type { Character } from '../../types/rickMorty';

interface CharacterCardProps {
  character: Character;
  onSelect: (character: Character) => void;
  onToggleFavorite: (character: Character) => void;
  isFavorite: boolean;
  favoriteLabel?: string;
}

export function CharacterCard({ character, onSelect, onToggleFavorite, isFavorite, favoriteLabel }: CharacterCardProps) {
  return (
    <article className="character-card">
      <img className="character-card__image" src={character.image} alt={character.name} loading="lazy" />
      <div className="character-card__body">
        <div className="character-card__topline">
          <h3>{character.name}</h3>
          <button type="button" className="character-card__favorite" onClick={() => onToggleFavorite(character)}>
            {favoriteLabel ?? (isFavorite ? 'Saved' : 'Save')}
          </button>
        </div>
        <p>{character.species}</p>
        <p>{character.status}</p>
        <button type="button" className="button button--secondary" onClick={() => onSelect(character)}>
          View details
        </button>
      </div>
    </article>
  );
}
