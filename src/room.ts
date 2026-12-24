import { itemById } from './catalog';

/** Painted room, 1152×864. The floorboards start just under the baseboard. */
export const ROOM_IMAGE = { width: 1152, height: 864, floor: 0.668 };

export function isFloorItem(id: string): boolean {
  return itemById(id)?.floor === true;
}

/**
 * Where the painted floor begins, as a percentage of the room box.
 * The picture is drawn with object-fit: cover and object-position: center bottom,
 * so a short wide room crops the ceiling and keeps the floor.
 */
export function floorTopPercent(width: number, height: number): number {
  if (width < 1 || height < 1) return 64;
  const imageAspect = ROOM_IMAGE.width / ROOM_IMAGE.height;
  const renderedH = width / height > imageAspect ? width / imageAspect : height;
  const offsetY = height - renderedH;
  const floorY = offsetY + ROOM_IMAGE.floor * renderedH;
  return Math.min(92, Math.max(0, (floorY / height) * 100));
}
