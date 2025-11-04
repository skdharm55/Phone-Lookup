
import React, { useState, useEffect, useCallback } from 'react';
import { lookupPhoneNumber } from './services/phoneLookupService';
import type { PhoneRecord } from './types';
import { Loader } from './components/Loader';
import { ResultCard } from './components/ResultCard';

const EXPIRY_DATE_STRING = "2025-11-10T00:00:00";

const ExpiryMessage: React.FC = () => (
  <div className="text-center p-10 md:p-16 font-['Poppins',_sans-serif] text-red-600 bg-yellow-50 rounded-lg shadow-lg">
    <h2 className="text-2xl md:text-3xl font-bold mb-4">⚠️ यह पेज की अवधि समाप्त हो चुकी है</h2>
    <p className="text-lg md:text-xl text-slate-800 mb-2">
      कृपया <b className="text-blue-700">Dharmesh bhai</b> से संपर्क करें
    </p>
    <p className="text-base md:text-lg text-slate-600 mb-6">नए अपडेट या व्यवसाय जोड़ने के लिए</p>
    <p className="text-sm text-slate-500">© 2025 Dharmesh Developer</p>
  </div>
);

const App: React.FC = () => {
  const [isExpired, setIsExpired] = useState<boolean>(false);
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [status, setStatus] = useState<string>('Idle');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<PhoneRecord[] | null>(null);
  const [rawJson, setRawJson] = useState<string | null>(null);

  useEffect(() => {
    const expiryDate = new Date(EXPIRY_DATE_STRING).getTime();
    if (new Date().getTime() > expiryDate) {
      setIsExpired(true);
    }
  }, []);

  const isValidPhone = (s: string): boolean => /^[+\d][\d\s()+-]{4,}$/.test(s.trim());

  const handleLookup = useCallback(async () => {
    setError(null);
    setResults(null);
    setRawJson(null);

    const num = phoneNumber.trim();
    if (!isValidPhone(num)) {
      setError('Please enter a valid phone number');
      return;
    }

    setStatus('Fetching...');
    setIsLoading(true);

    try {
      const data = await lookupPhoneNumber(num);
      if (data) {
        setResults(data.data?.data || []);
        setRawJson(JSON.stringify(data, null, 2));
        setStatus('Done ✅');
      } else {
        throw new Error("Received empty response from API.");
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred';
      setError(errorMessage);
      setStatus('Error ❌');
    } finally {
      setIsLoading(false);
    }
  }, [phoneNumber]);

  const handleClear = () => {
    setPhoneNumber('');
    setResults(null);
    setError(null);
    setStatus('Idle');
    setIsLoading(false);
    setRawJson(null);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleLookup();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-900 to-[#3b0764] flex items-center justify-center p-4 sm:p-6">
      {isExpired ? (
        <ExpiryMessage />
      ) : (
        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <h1 className="text-center text-3xl sm:text-4xl font-bold bg-gradient-to-r from-teal-300 via-indigo-400 to-pink-400 text-transparent bg-clip-text mb-2">
            📱 Phone Lookup
          </h1>
          <p className="text-center text-sm text-slate-400 mb-8">
            Made by <b className="text-teal-300">Dharmesh Developer</b>
          </p>

          <div className="flex rounded-full overflow-hidden bg-white/10 border border-white/20 focus-within:ring-2 focus-within:ring-teal-400 transition-shadow">
            <input
              id="number"
              type="text"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter number e.g. +919839781065"
              autoComplete="tel"
              className="flex-1 bg-transparent text-white text-base sm:text-lg px-5 py-3.5 outline-none placeholder-slate-400"
              disabled={isLoading}
            />
            <button
              id="go"
              onClick={handleLookup}
              disabled={isLoading}
              className="bg-gradient-to-r from-teal-400 to-indigo-500 text-slate-900 font-bold text-base px-6 sm:px-8 cursor-pointer transition-all hover:from-indigo-500 hover:to-teal-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Search
            </button>
          </div>
          <button
            id="clear"
            onClick={handleClear}
            disabled={isLoading}
            className="mt-3 w-full bg-transparent text-slate-300 border border-white/30 rounded-lg py-2.5 cursor-pointer hover:text-teal-300 hover:border-teal-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear
          </button>

          <div className="text-center mt-4 text-indigo-300 text-sm">{status}</div>

          {isLoading && <Loader />}
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-lg mt-4 text-red-300 text-center">
              {error}
            </div>
          )}

          {results && (
            <div className="mt-6 space-y-4">
              {results.length > 0 ? (
                results.map((record, index) => (
                  <ResultCard key={index} record={record} index={index} />
                ))
              ) : (
                <div className="text-center text-slate-400 mt-6">No records found.</div>
              )}
            </div>
          )}
          
          {rawJson && (
            <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-slate-300 mt-5 text-xs whitespace-pre-wrap break-all">
              {rawJson}
            </pre>
          )}

          <div className="text-center mt-6 text-xs text-slate-400">
            © 2025 Dharmesh Developer | All Rights Reserved
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
