import { useMemo } from 'react';

function useCardsCount(filteredCount, totalCount) {
  const displayText = useMemo(() => {
    return filteredCount === totalCount
      ? `${totalCount} phrase${totalCount !== 1 ? 's' : ''}`
      : `Displaying ${filteredCount} of ${totalCount} phrase${totalCount !== 1 ? 's' : ''}`;
  }, [filteredCount, totalCount]);

  return displayText;
}

export default useCardsCount;

