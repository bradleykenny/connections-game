import { shuffle } from "@/utils/shuffle";
import { useCallback, useEffect, useState } from "react";

/**
 * `items` in a random order, reshuffled whenever `items` changes (pass a
 * memoised array) or `reshuffle` is called.
 */
const useShuffledList = <T>(items: T[]) => {
  const [order, setOrder] = useState<T[]>([]);

  useEffect(() => {
    setOrder(shuffle(items));
  }, [items]);

  const reshuffle = useCallback(
    () => setOrder((current) => shuffle(current)),
    [],
  );

  return { order, reshuffle };
};

export default useShuffledList;
