import { useState, useEffect } from 'react';
import { Pixel } from '../types/Pixel';
import { PaginatedResponse } from '../types/PaginatedResponse';

const BASE_URL = process.env.NX_API_URL || 'http://localhost:3300';

const usePixelsApi = () => {
  const [latestPixel, setLatestPixel] = useState<Pixel>();
  const [pixels, setPixels] = useState<Pixel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [count, setCount] = useState<number>(0);
  const [limit, setLimit] = useState<number>(30);
  const [page, setPage] = useState<number>(1);
  const [organic, setOrganic] = useState<boolean | undefined>(undefined);
  const [minted, setMinted] = useState<boolean | undefined>(undefined);
  const [odds, setOdds] = useState<number>(1);

  const fetchPixels = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${BASE_URL}/api/pixels?` +
          new URLSearchParams({
            ...(organic === undefined ? {} : { organic: organic.toString() }),
            ...(minted === undefined ? {} : { minted: minted.toString() }),
            odds: odds.toString(),
            limit: limit.toString(),
            page: page.toString(),
          }).toString()
      );
      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }
      const data: PaginatedResponse<Pixel> = await response.json();
      console.log('Fetched pixels:', data);
      setCount(data.totalCount);
      setPixels(data.items);
      setLatestPixel(data.items[0]);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPixels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchPixels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit, organic, minted, odds]);

  return {
    latestPixel,
    pixels,
    loading,
    error,
    limit,
    setLimit,
    page,
    setPage,
    count,
    organic,
    setOrganic,
    minted,
    setMinted,
    odds,
    setOdds,
  };
};

export default usePixelsApi;
