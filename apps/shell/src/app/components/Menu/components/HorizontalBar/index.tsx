import { Link } from 'react-router-dom';

type HorizontalBarProps = {
  children: React.ReactNode;
};

export default function HorizontalBar({ children }: HorizontalBarProps) {
  return (
    <div className="w-full">
      <nav className="w-full flex justify-center">
        <ul className="flex flex-row">{children}</ul>
      </nav>
    </div>
  );
}

type HorizontalItemProps = {
  target: string;
  icon?: React.ReactNode;
  text: string;
};

export function HorizontalItem({ target, icon, text }: HorizontalItemProps) {
  return (
    <Link to={target}>
      <li
        className={`flex items-center justify-center text-center py-2 px-3 font-medium rounded-md cursor-pointer transition-colors text-gray-500`}
      >
        {icon}
        <span className={`overflow-hidden transition-all w-36 mt-2`}>
          {text}
        </span>
      </li>
    </Link>
  );
}
