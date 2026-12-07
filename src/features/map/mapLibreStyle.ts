import type * as maplibregl from "maplibre-gl";

export function createBengkalisMapStyle(): maplibregl.StyleSpecification {
  return {
    version: 8,
    sources: {
      "osm-tiles": {
        type: "raster",
        tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
        tileSize: 256,
        maxzoom: 19,
        attribution: "OpenStreetMap",
      },
    },
    layers: [
      {
        id: "sea-background",
        type: "background",
        paint: { "background-color": "#63a6d0" },
      },
      {
        id: "osm-voyager-streets",
        type: "raster",
        source: "osm-tiles",
        paint: {
          "raster-opacity": [
            "interpolate",
            ["linear"],
            ["zoom"],
            10.2,
            0,
            12.2,
            0.95,
          ],
        },
      },
    ],
  };
}
