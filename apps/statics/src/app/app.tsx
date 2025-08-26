import React from 'react';
import '../styles.css';

const PixelArt = React.lazy(() => import('pixels/PixelArt'));

export function App() {
  return (
    <div className='p-4'>
      <h1 className="text-3xl bold mt-8 mb-4">About Pixels</h1>
      <p className="text-lg mb-4 w-4/5 text-gray-600">
        Pixels are an NFT art built from randomness.
        <br />
        <br />
        Each art is composed of an outer layer of black pixels, forming a 9x9
        square, followed by an inner layer of white pixels, forming a 7x7
        square. Then, a randomized section that is composed of 25 pixels
        distributed to form a 5x5 square.
        <br />
        <br />
        An pixel has an equal chance of being black or white. However, there
        is a 1:10,000 chance of a pixel being red. There are 33,554,432 possible
        combinations with just black and white pixels. Adding red pixels to this
        probability and the number of possible combinations increases to
        3,355,443,200.
        <br />
        <br />
        Generating a Pixel art is like playing the lottery, and the odds of
        getting a specific combination are very low. But, that's what makes
        Pixels so funny!
        <br />
        <br />
        We generate a new Pixel art every 30 minutes. 
        <br />
        Let`s see what you can find!
      </p>
      <h1 className="text-xl bold mt-24 mb-4">Examples</h1>
      <hr className="my-4" />
      <div className="flex flex-row justify-center items-center mt-4">
        <PixelArt
          value={'0010110000110120100000010'}
          size={15}
          isDelayed={true}
        />
        <div className="ml-4 p-4">
          <p className="text-lg mb-2">
            This Pixel art is generated randomly based on a weighted probability
            distribution where each pixel has a 49.995% chance of being black, a
            49.995% chance of being white, and a 0.01% chance of being red.
          </p>
        </div>
      </div>
      <hr className="my-4" />
      <div className="flex flex-row justify-center items-center">
        <div className="ml-4 p-4">
          <p className="text-lg mb-2">
            Most common cases should have a 1:4 chance of occurring, with the
            number of white and black pixels being roughly equal. But, the
            distribution can vary widely, and some times creates very special
            patterns. Like Letters, Logos, Icons, etc.
          </p>
        </div>
        <PixelArt
          value={'0001101110001100111101011'}
          size={15}
          isDelayed={true}
        />
      </div>
      <hr className="my-4" />

      <div className="flex flex-row justify-center items-center">
        <PixelArt
          value={'1111111111110111011111111'}
          size={15}
          isDelayed={true}
        />
        <div className="ml-4 p-4">
          <p className="text-lg mb-2">
            Most uncommon cases should show a predominance of one color over the
            other, such as 70% black and 30% white. Some cases might even have
            almost-impossible distributions, like 100% black or 100% white.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
