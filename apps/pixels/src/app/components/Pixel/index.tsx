import React from 'react';

type PixelProps = {
  value: string[][];
  x: number;
  y: number;
  key: string;
  size: number;
};

const Pixel: React.FC<PixelProps> = ({
  value,
  x,
  y,
  key,
  size,
}: PixelProps) => {
  const getPixelColor = (num: string) => {
    if (num === '0') {
      return 'black';
    } else if (num === '1') {
      return 'white';
    } else {
      return 'red';
    }
  };
  return (
    <div
      className="pixel"
      style={{
        width: size,
        height: size,
        backgroundColor: getPixelColor(value[x][y]),
        float: 'left',
        clear: 'both',
      }}
      key={key}
    ></div>
  );
};

export default Pixel;
