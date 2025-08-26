import { LoaderCircle } from 'lucide-react';
import '../styles.css';
import PixelArt from './components/PixelArt';
import usePixelsApi from './hooks/usePixelsApi';
import { Pixel } from './types/Pixel';
import React, { useEffect } from 'react';
import Pagination from './components/Pagination';
import Filter from './components/Filter';

export function App() {
  const {
    latestPixel,
    pixels,
    loading,
    error,
    count,
    limit,
    page,
    setPage,
    setOrganic,
    setMinted,
    setOdds,
  } = usePixelsApi();
  const [selectedPixel, setSelectedPixel] = React.useState<Pixel | null>(null);

  useEffect(() => {
    if (latestPixel) {
      setSelectedPixel(latestPixel);
    }
  }, [latestPixel]);

  const handleClickPixel = (pixel: Pixel) => {
    setSelectedPixel(pixel);
  };

  return (
    <div>
      {loading && (
        <LoaderCircle className="animate-spin w-12 h-12 text-blue-500" />
      )}
      {error && <p>Error loading pixels: {error}</p>}
      {selectedPixel && (
        <div className="flex flex-row justify-center items-center mb-4 mt-8">
          <PixelArt value={selectedPixel.value} size={40} isDelayed={true} />
          <div className="ml-4 w-80">
            <div className="mb-2">
              <span className="text-xl font-bold p-2 rounded-lg bg-blue-500 text-white">{`1:${selectedPixel.odds}`}</span>
            </div>
            <p className="text-lg mb-2">{selectedPixel.description}</p>
            <div className="w-full flex flex-row flex-wrap text-sm">
              {selectedPixel.organic && (
                <span className="p-1 rounded-lg bg-green-200">ORGANIC</span>
              )}
              {selectedPixel.minted && (
                <span className="p-1 rounded-lg bg-purple-200">MINTED</span>
              )}
            </div>
          </div>
        </div>
      )}
      <span className="text-xs italic text-gray-600 text-center">
        This Pixel art is generated randomly based on a weighted probability
        distribution where each pixel has a 49.99% chance of being black, a
        49.99% chance of being white, and a 0.01% chance of being red. The odds
        are calculated based on the specific combination of pixels in this
        artwork.
      </span>
      <hr className='my-4' />
      <div className="w-full flex flex-row justify-between rounded-lg border-1 border-black p-2 mb-2">
        <div>
          <span>Filter: </span>
          <Filter
            options={[
              { label: 'ORGANIC', color: 'bg-gray-200' },
              { label: 'IS ORGANIC', value: true, color: 'bg-green-200' },
              { label: 'NOT ORGANIC', value: false, color: 'bg-red-200' },
            ]}
            defaultOption={0}
            handleChange={(value) => {
              setOrganic(
                typeof value === 'boolean' ? (value as boolean) : undefined
              );
              setPage(1);
            }}
          />
          <Filter
            options={[
              { label: 'MINTED', color: 'bg-gray-200' },
              { label: 'IS MINTED', value: true, color: 'bg-green-200' },
              { label: 'NOT MINTED', value: false, color: 'bg-red-200' },
            ]}
            defaultOption={0}
            handleChange={(value) => {
              setMinted(
                typeof value === 'boolean' ? (value as boolean) : undefined
              );
              setPage(1);
            }}
          />
          <Filter
            options={[
              { label: 'ODDS > 1', value: 1, color: 'bg-gray-200' },
              { label: 'ODDS > 100', value: 100, color: 'bg-green-200' },
            ]}
            defaultOption={0}
            handleChange={(value) => {
              setOdds(typeof value === 'number' ? (value as number) : 1);
            }}
          />
        </div>

        <span>
          <Pagination
            count={count}
            page={page}
            limit={limit}
            onPageChange={setPage}
          />
        </span>
      </div>
      <div className="flex flex-row flex-wrap">
        {pixels.map((pixel) => (
          <div
            key={pixel._id}
            className="mr-2 mb-2 relative cursor-pointer"
            onClick={() => handleClickPixel(pixel)}
          >
            <PixelArt value={pixel.value} size={18} isDelayed={false} />
            <span className="absolute top-0 right-0 text-white text-xs font-bold p-2 bg-blue-500 rounded-bl-lg">
              {`1:${pixel.odds}`}
            </span>
          </div>
        ))}
      </div>
      <div className="w-full flex flex-row justify-end rounded-lg border-1 border-black p-2 mb-2">
        <span>
          <Pagination
            count={count}
            page={page}
            limit={limit}
            onPageChange={setPage}
          />
        </span>
      </div>
    </div>
  );
}

export default App;
