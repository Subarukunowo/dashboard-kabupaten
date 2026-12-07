"use client";

import BengkalisInteractiveMap from "@/src/features/map/BengkalisInteractiveMap";

interface GreenMap3DProps {
  embedded?: boolean;
}

export default function GreenMap3D({ embedded = false }: GreenMap3DProps) {
  return <BengkalisInteractiveMap embedded={embedded} />;
}
