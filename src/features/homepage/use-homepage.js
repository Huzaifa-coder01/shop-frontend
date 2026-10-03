import { useMemo } from 'react';

import { useGetHomepageQuery } from 'src/store/Reducer/shop-api';

// ----------------------------------------------------------------------

const byOrder = (a, b) => a.order - b.order;

export function useHomepage() {
  const query = useGetHomepageQuery();
  const sections = query.data?.sections;

  const derived = useMemo(() => {
    const list = sections ?? [];
    const body = list.filter((s) => s.placement === 'body').sort(byOrder);
    const layout = list.filter((s) => s.placement === 'layout').sort(byOrder);
    const byId = Object.fromEntries(list.map((s) => [s.id, s]));
    return { body, layout, byId };
  }, [sections]);

  return { ...query, ...derived };
}

/** A single layout-level section (announcement, footer) — null while loading or hidden */
export function useLayoutSection(id) {
  const { byId } = useHomepage();
  const section = byId[id];
  return section?.visible ? section : null;
}
