import React from "react";
import { Home, Calendar, PersonStanding, Rocket } from "lucide-react";
import HorizontalBar, { HorizontalItem } from "../components/HorizontalBar";

const BottomMenu: React.FC = () => {
  return (
    <div className="flex">
      <HorizontalBar>
        <HorizontalItem target="/game" icon={<Home size={36} />} text="Home" />
        <HorizontalItem
          target="/workers"
          icon={<PersonStanding size={36} />}
          text="Workers"
        />
        <HorizontalItem
          target="#Projects"
          icon={<Rocket size={36} />}
          text="Ships"
        />
        <HorizontalItem
          target="/activities"
          icon={<Calendar size={36} />}
          text="Activities"
        />
      </HorizontalBar>
    </div>
  );
};

export default BottomMenu;
