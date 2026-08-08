import { useEffect, useState } from 'react';

export default function useSectionSpy(ids) {
  const [active, setActive] = useState(ids[0] ?? 'home');

  useEffect(() => {
    const offsets = new Map();
    const index = new Map();

    ids.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el) offsets.set(id, el.offsetTop);
      index.set(id, i);
    });

    const onScroll = () => {
      const pos = window.scrollY + window.innerHeight * 0.35;
      let current = ids[0];
      ids.forEach((id) => {
        const top = offsets.get(id) ?? 0;
        if (pos >= top) current = id;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = ids[ids.length - 1];
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return active;
}