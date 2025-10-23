// 'use client'
// import { useState, useEffect } from 'react';
import { Eye, Search } from 'lucide-react';
import Link from 'next/link';

export default async function History() {
  const data = await fetch('http://localhost:3001/api/history');
  const items =await data.json();
  // const [items, setItems] = useState([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);
  // const [searchAsin, setSearchAsin] = useState('');
  // const [isSearching, setIsSearching] = useState(false);

  // useEffect(() => {
  //   fetchHistory();
  // }, []);

  // const fetchHistory = async () => {
  //   try {
  //     setLoading(true);
  //     setError(null);
  //     const response = await fetch('http://localhost:3001/api/history');
  //     if (!response.ok) throw new Error('Failed to fetch history');
  //     const data = await response.json();
  //     setItems(data);
  //     setIsSearching(false);
  //   } catch (err) {
  //     setError(err.message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleSearch = async (e) => {
  //   e.preventDefault();
  //   if (!searchAsin.trim()) {
  //     fetchHistory();
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     setError(null);
  //     setIsSearching(true);
  //     const response = await fetch(`http://localhost:3001/api/history/${searchAsin.trim()}`);
  //     if (!response.ok) throw new Error('Failed to search ASIN');
  //     const data = await response.json();
  //     setItems(data);
  //   } catch (err) {
  //     setError(err.message);
  //     setItems([]);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleClearSearch = () => {
  //   setSearchAsin('');
  //   fetchHistory();
  // };

  const truncateTitle = (title, maxLength = 60) => {
    return title.length > maxLength ? title.substring(0, maxLength) + '...' : title;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // const handleView = async (id) => {
  //   try {
  //     const response = await fetch(`http://localhost:3001/api/history/${id}`);
  //     const data = await response.json();
  //     console.log(data);
  //     // Handle the response as needed
  //   } catch (error) {
  //     console.error('Error fetching item:', error);
  //   }
  // };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">History</h1>
        
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative">
            <input
              type="text"
              value={searchAsin}
              onChange={(e) => setSearchAsin(e.target.value)}
              placeholder="Search by ASIN..."
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-black rounded-md hover:bg-gray-800 transition-colors"
          >
            Search
          </button>
          {isSearching && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              Clear
            </button>
          )}
        </form>
      </div> */}
      
      {/* {loading && (
        <div className="text-center py-8 text-gray-500">Loading...</div>
      )}
      
      {error && (
        <div className="text-center py-8 text-red-500">Error: {error}</div>
      )}
      
      {!loading && !error && items.length === 0 && (
        <div className="text-center py-8 text-gray-500">No history found</div>
      )} */}
      
      {/* {!loading && !error && items.length > 0 && (
        <ul className="space-y-3">
          {items.map((item) => (
            <li 
              key={item.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1 min-w-0 mr-4">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {item.asin}
                  </span>
                  <span className="text-xs text-gray-400">
                    {formatDate(item.created_at)}
                  </span>
                </div>
                <p className="text-sm text-gray-700 truncate">
                  {truncateTitle(item.original_title)}
                </p>
              </div>
              
              <Link
                href={`/view/${item.id}`}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black rounded-md hover:bg-gray-800 transition-colors"
              >
                <Eye size={16} />
                View
              </Link>
            </li>
          ))}
        </ul>
      )} */}

      <ul className="space-y-3">
          {items.map((item) => (
            <li 
              key={item.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1 min-w-0 mr-4">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {item.asin}
                  </span>
                  <span className="text-xs text-gray-400">
                    {formatDate(item.created_at)}
                  </span>
                </div>
                <p className="text-sm text-gray-700 truncate">
                  {truncateTitle(item.original_title)}
                </p>
              </div>
              
              <Link
                href={`/view/${item.id}`}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black rounded-md hover:bg-gray-800 transition-colors"
              >
                <Eye size={16} />
                View
              </Link>
            </li>
          ))}
        </ul>
    </div>
  );
}