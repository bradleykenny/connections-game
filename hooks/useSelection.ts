import { useCallback, useState } from "react";

/** A list of selected items, capped at `max`. Toggling adds or removes one. */
const useSelection = <T>(max: number) => {
  const [selected, setSelected] = useState<T[]>([]);

  const toggle = useCallback(
    (item: T) =>
      setSelected((current) => {
        if (current.includes(item)) return current.filter((i) => i !== item);
        return current.length < max ? [...current, item] : current;
      }),
    [max],
  );

  const clear = useCallback(() => setSelected([]), []);

  return { selected, toggle, clear };
};

export default useSelection;
