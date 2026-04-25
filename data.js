export const STORAGE_KEY = "appData";

export const defaultData = {
  sections: [
    {
      id: 1,
      title: "Beginner Stories",
      blocks: [
        {
          id: 1,
          title: "A Morning Walk",
          text: "Tom goes for a walk every morning. He sees birds, trees, and smiling people in the park.",
        },
      ],
    },
  ],
};

export function loadAppData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.sections)) return defaultData;
    return parsed;
  } catch (error) {
    console.error("Failed to load appData from localStorage:", error);
    return defaultData;
  }
}

export function saveAppData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save appData to localStorage:", error);
  }
}

export function getNextId(items) {
  const maxId = items.reduce((max, item) => Math.max(max, item.id), 0);
  return maxId + 1;
}

export function getAllBlocks(sections) {
  return sections.flatMap((section) =>
    section.blocks.map((block) => ({ ...block, sectionId: section.id }))
  );
}
