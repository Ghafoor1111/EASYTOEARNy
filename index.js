import { useState } from 'react';

export default function Home() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setResults(data);
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Adobe Stock Search</h1>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter keyword (e.g. foot)"
        style={{ padding: '8px', width: '250px' }}
      />
      <button onClick={handleSearch} style={{ marginLeft: '10px', padding: '8px' }}>
        Search
      </button>

      {loading && <p>Loading...</p>}
      <div style={{ marginTop: '20px' }}>
        {results.length > 0 ? (
          <ul>
            {results.map((item, i) => (
              <li key={i}>
                <strong>{item.title}</strong> <br />
                Keywords: {item.keywords.join(', ')} <br />
                Downloads: {item.downloads}
              </li>
            ))}
          </ul>
        ) : (
          !loading && <p>No results</p>
        )}
      </div>
    </div>
  );
}
