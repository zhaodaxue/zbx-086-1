import { create } from 'zustand';
import { exhibits, type Exhibit } from '@/data/exhibits';

interface ExhibitState {
  exhibits: Exhibit[];
  selectedId: string | null;
  rotation: number;
  targetRotation: number | null;
  isAnimating: boolean;

  selectExhibit: (id: string) => void;
  clearSelection: () => void;
  setRotation: (angle: number) => void;
  rotateToExhibit: (id: string) => void;
  setAnimating: (animating: boolean) => void;
  getSelectedExhibit: () => Exhibit | undefined;
  getFrontExhibitId: () => string | null;
}

const normalizeAngle = (angle: number): number => {
  let result = angle % 360;
  if (result < 0) result += 360;
  return result;
};

const getShortestRotation = (from: number, to: number): number => {
  let diff = to - from;
  while (diff > 180) diff -= 360;
  while (diff < -180) diff += 360;
  return diff;
};

export const useExhibitStore = create<ExhibitState>((set, get) => ({
  exhibits,
  selectedId: null,
  rotation: 0,
  targetRotation: null,
  isAnimating: false,

  selectExhibit: (id: string) => {
    if (get().selectedId === id) return;
    set({ selectedId: id });
    get().rotateToExhibit(id);
  },

  clearSelection: () => {
    set({ selectedId: null, targetRotation: null });
  },

  setRotation: (angle: number) => {
    set({ rotation: normalizeAngle(angle) });
  },

  rotateToExhibit: (id: string) => {
    const exhibit = get().exhibits.find((e) => e.id === id);
    if (!exhibit) return;

    const currentRotation = get().rotation;
    const targetAngle = 360 - exhibit.angle;
    const delta = getShortestRotation(currentRotation, targetAngle);

    set({
      targetRotation: currentRotation + delta,
      isAnimating: true,
    });
  },

  setAnimating: (animating: boolean) => {
    set({ isAnimating: animating });
  },

  getSelectedExhibit: () => {
    const { selectedId, exhibits } = get();
    return exhibits.find((e) => e.id === selectedId);
  },

  getFrontExhibitId: () => {
    const { rotation, exhibits } = get();
    const normalizedRotation = normalizeAngle(rotation);

    let minDiff = Infinity;
    let frontId: string | null = null;

    for (const exhibit of exhibits) {
      const exhibitFrontAngle = normalizeAngle(360 - exhibit.angle);
      const diff = Math.abs(getShortestRotation(normalizedRotation, exhibitFrontAngle));
      if (diff < minDiff) {
        minDiff = diff;
        frontId = exhibit.id;
      }
    }

    return minDiff < 30 ? frontId : null;
  },
}));
