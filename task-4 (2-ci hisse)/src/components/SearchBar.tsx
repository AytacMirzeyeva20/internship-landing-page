interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

function SearchBar({ search, setSearch }: SearchBarProps) {
  return (
    <input  type="text" className="search"  placeholder="Search applications..."  value={search}  onChange={(e) => setSearch(e.target.value)}/>
  );
}

export default SearchBar;