import React from 'react';
import './DelayedPixel.css';

type DelayedPixelProps = {
  value: string[][];
  x: number;
  y: number;
  key: string;
  size: number;
};

const DelayedPixel: React.FC<DelayedPixelProps> = ({
  value,
  x,
  y,
  key,
  size,
}: DelayedPixelProps) => {
  const getDelayedPixelColor = (num: string) => {
    if (num === '0') {
      return 'black';
    } else if (num === '1') {
      return 'white';
    } else {
      return 'red';
    }
  };

  const getAnimationProps = (x: number, y: number) => {
    // no animation for border pixels
    if (
      x === 0 ||
      x === 8 ||
      y === 0 ||
      y === 8 ||
      x === 1 ||
      x === 7 ||
      y === 1 ||
      y === 7
    ) {
      return {};
    }

    return {
      animation: `${
        Math.floor(Math.random() * 2) === 0
          ? 'delay-pixel-color'
          : 'delay-pixel-color-reverse'
      } steps(1) 0.${Math.floor(Math.random() * 6) + 8}s`,
      animationIterationCount: 4,
    };
  };

  return (
    <div
      className="delayed-pixel"
      style={{
        width: size,
        height: size,
        backgroundColor: getDelayedPixelColor(value[x][y]),
        float: 'left',
        clear: 'both',
        ...getAnimationProps(x, y),
      }}
      key={key}
    ></div>
  );
};

export default DelayedPixel;
