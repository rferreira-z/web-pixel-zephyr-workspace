import React from 'react';

type FilterOption = {
  label: string;
  value?: string | number | boolean;
  color: string;
};

type FilterProps = {
  options: FilterOption[];
  defaultOption: number;
  handleChange?: (option: string | number | boolean | undefined) => void;
};
const Filter: React.FC<FilterProps> = ({
  options,
  defaultOption = 0,
  handleChange,
}: FilterProps) => {
  const [selectedOption, setSelectedOption] = React.useState<FilterOption>(
    options[defaultOption]
  );
  const [selectedIndex, setSelectedIndex] =
    React.useState<number>(defaultOption);

  const onOptionClick = () => {
    const targetIndex = (selectedIndex + 1) % options.length;
    setSelectedIndex(targetIndex);
    setSelectedOption(options[targetIndex]);

    if (handleChange) {
      const targetValue = options[targetIndex].value;
      handleChange(
        'string, number, boolean'.includes(typeof targetValue)
          ? targetValue
          : undefined
      );
    }
  };

  return (
    <span
      className={`p-2 text-xs mr-2 ${selectedOption.color}`}
      onClick={() => onOptionClick()}
    >
      {selectedOption.label}
    </span>
  );
};

export default Filter;
