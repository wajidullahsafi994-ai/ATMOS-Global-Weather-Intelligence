import { City } from '../../types/city';
import CitySuggestion from './CitySuggestion';

interface Props {
  results: City[];
  onSelect: (cityId: string) => void;
}

const SearchResults = ({ results, onSelect }: Props) => {
  if (results.length === 0) {
    return <p className="p-6 text-center text-sm text-slate-500">No cities found.</p>;
  }
  return (
    <ul className="p-2">
      {results.map((city) => (
        <li key={city.id}>
          <CitySuggestion city={city} onSelect={() => onSelect(city.id)} />
        </li>
      ))}
    </ul>
  );
};

export default SearchResults;
