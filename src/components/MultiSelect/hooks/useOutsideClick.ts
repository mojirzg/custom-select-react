import { useEffect } from 'react';

export const useOutsideClickListener = ({
  ref,
  open,
  callback,
}: {
  ref: React.RefObject<HTMLDivElement | null>;
  open: boolean;
  callback?: () => void;
}) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref?.current && !ref?.current.contains(event.target as Node) && open) {
        callback?.();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open, ref, callback]);
};
