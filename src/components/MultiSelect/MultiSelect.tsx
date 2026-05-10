import { useRef, useState, type ChangeEvent, type FunctionComponent } from 'react';
import './MultiSelect.scss';
import type { Option } from './types';
import classNames from 'classnames';
import { Check, ChevronDown } from 'lucide-react';
import { useOutsideClickListener } from './hooks/useOutsideClick';

interface Props {
  options?: Option[];
  value?: Option[];
  placeHolder?: string;
  onChange?: (items: Option) => void;
}

export const MultiSelect: FunctionComponent<Props> = ({
  onChange,
  value = [],
  options: defaultOptions = [],
  placeHolder,
}) => {
  const [options, setOptions] = useState<Option[]>(() => defaultOptions || []);
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const popperRef = useRef<HTMLDivElement | null>(null);

  useOutsideClickListener({
    ref: popperRef,
    open: open,
    callback: () => setOpen(false),
  });

  const handleSelect = (item: Option) => {
    onChange?.(item);
  };

  const handleAdd = (item: Option) => {
    setOptions((s) => [item].concat(s));
    handleSelect(item);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;

    e.preventDefault();

    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;
    const alreadyExists = options.some(
      (option) => option.label.toLowerCase() === trimmedValue.toLowerCase(),
    );

    if (alreadyExists) {
      setInputValue('');
      return;
    }
    const newOption: Option = {
      id: `${options.length + 1}`,
      label: trimmedValue,
    };

    handleAdd(newOption);
    setInputValue('');
  };

  const toggleOpen = () => {
    setOpen((s) => !s);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const selectedIds = new Set(value.map((v) => v.id));
  const filteredOptions = options?.filter((i) =>
    i.label.toLowerCase().includes(inputValue.toLowerCase()),
  );
  return (
    <div
      className={classNames('multiSelect__container', {
        'multiSelect__container-active': open,
      })}
      ref={popperRef}>
      <input
        placeholder={placeHolder}
        onKeyDown={handleKeyDown}
        className="multiSelect-input"
        onChange={handleInputChange}
        value={inputValue}
        onFocus={() => setOpen(true)}
      />
      <ChevronDown
        className={classNames('multiSelect__icon', {
          'multiSelect__icon-open': open,
        })}
        onClick={toggleOpen}
      />
      <div
        className={classNames('multiSelect__dropdown__container', {
          'multiSelect__dropdown__container-open': open,
        })}>
        <div className="multiSelect__dropdown__wrapper">
          <p
            className={classNames('multiSelect__add__caption', {
              'multiSelect__add__caption-visible': filteredOptions.length === 0,
            })}>
            Press enter to add a new item
          </p>
          {filteredOptions.map((item, index) => {
            const isSelected = selectedIds.has(item.id);
            return (
              <div
                className={classNames('multiSelect__dropdown__item', {
                  'multiSelect__dropdown__item-selected': isSelected,
                })}
                key={'select-items-' + item.id + index}
                onClick={() => handleSelect(item)}>
                <p>{item.label}</p>
                {isSelected && (
                  <Check
                    className={classNames('multiSelect__dropdown__item__icon', {
                      'multiSelect__dropdown__item__icon-selected': open,
                    })}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
