import Pixel from '../Pixel';
import DelayedPixel from '../DelayedPixel';

interface PixelArtProps {
  value?: string;
  key?: number;
  isDelayed?: boolean;
  size?: number;
}

function PixelArt({
  value = '',
  key,
  isDelayed = false,
  size = 16,
}: PixelArtProps) {
  const rows = 9;
  const columns = 9;

  const generateArray = () => {
    let pixelsArray = new Array(rows)
      .fill(null)
      .map(() => new Array<string>(columns).fill('0'));
    pixelsArray = pixelsArray.map((row, x) => {
      return row.map((column, y) => {
        if (x === 0 || x === 8 || y === 0 || y === 8) return column;
        if (x === 7 || x === 1) return '1';
        if (y === 7 || y === 1) return '1';
        return value.charAt((rows - 4) * (x - 2) + y - 2);
      });
    });
    return pixelsArray;
  };

  const pixels = generateArray();

  return (
    <div
      className="pixel-art flex flex-col"
      key={`art-${key}`}
      style={{
        width: size * 9,
      }}
    >
      {pixels.map((_columns, x) => (
        <div className="flex" key={`art-col-${key}`}>
          <div className="pixel-art-row flex flex-row">
            {_columns.map((column, y) =>
              isDelayed ? (
                <DelayedPixel
                  value={pixels}
                  x={x}
                  y={y}
                  key={`pixel-art${key}-${x}-${y}`}
                  size={size}
                />
              ) : (
                <Pixel
                  value={pixels}
                  x={x}
                  y={y}
                  key={`pixel-art${key}-${x}-${y}`}
                  size={size}
                />
              )
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default PixelArt;
