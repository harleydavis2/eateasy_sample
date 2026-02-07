import type { FoodType } from "@/lib/types";

export function FoodTypeLogo({ type }: { type: FoodType }) {
  switch (type) {
    case "VEG":
      return (
        <div className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-sm border-2 border-green-600">
          <div className="h-2 w-2 rounded-full bg-green-600" />
        </div>
      );
    case "NON_VEG":
      return (
        <div className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-sm border-2 border-red-600">
          <div className="h-2 w-2 rounded-full bg-red-600" />
        </div>
      );
    case "EGG":
      return (
        <div className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-sm border-2 border-brown-600">
          <div className="h-2 w-2 rounded-full bg-brown-600" />
        </div>
      );
    case "VEGAN":
      return (
        <div className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-sm border-2 border-blue-600">
          <div className="h-2 w-2 rounded-full bg-blue-600" />
        </div>
      );
  }
  return (
    <div className="flex items-center gap-2">
      <div className="size-4 text-muted-foreground" />
      <span>{type}</span>
    </div>
  );
}
