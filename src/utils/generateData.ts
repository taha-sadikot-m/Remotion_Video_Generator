import { random } from "remotion";

export type DataPoint = {
  id: number;
  value: number;
  category: "A" | "B" | "C";
};

export const generateData = (count: number, seed: number | string): DataPoint[] => {
  const data: DataPoint[] = [];
  const categories: ("A" | "B" | "C")[] = ["A", "B", "C"];

  for (let i = 0; i < count; i++) {
    // Use Remotion's random for deterministic results based on seed and index
    const valueRandom = random(`${seed}-value-${i}`);
    const categoryRandom = random(`${seed}-category-${i}`);
    
    const value = Math.floor(valueRandom * 100) + 10; // Value between 10 and 110
    const categoryIndex = Math.floor(categoryRandom * categories.length);
    
    data.push({
      id: i,
      value,
      category: categories[categoryIndex],
    });
  }

  return data;
};
