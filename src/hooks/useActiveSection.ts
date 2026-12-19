import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in view so the navbar can highlight it.
 * Picks the entry closest to the top of the viewport rather than the first
 * intersecting one, which keeps the highlight stable on fast scrolls.
 */
export function useActiveSection(ids: string[], offset = 96) {
  const [activeId, setActiveId] = useState<string>(ids[0] ?? '');

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const onScroll = () => {
      const marker = window.scrollY + offset + 1;

      // Bottom of the page: the last section can be too short to ever reach
      // the marker, so select it explicitly.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      let current = sections[0].id;
      for (const section of sections) {
        if (section.offsetTop <= marker) current = section.id;
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids, offset]);

  return activeId;
}
