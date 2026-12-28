"use client";

import dynamic from "next/dynamic";

const ScrollScene3D = dynamic(() => import("./ScrollScene3D"), {
  ssr: false,
});

export function ScrollSceneWrapper() {
  return <ScrollScene3D />;
}
