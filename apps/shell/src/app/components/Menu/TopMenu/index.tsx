import React from 'react';
import HorizontalBar, { HorizontalItem } from '../components/HorizontalBar';

const TopMenu: React.FC = () => {

  return (
    <div className="flex">
      <HorizontalBar>
        <HorizontalItem target="/" text="Home" />
        <HorizontalItem target="/about" text="About" />
      </HorizontalBar>
    </div>
  );
};

export default TopMenu;
