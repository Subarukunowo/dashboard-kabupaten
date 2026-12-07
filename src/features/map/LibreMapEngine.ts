import * as maplibregl from "maplibre-gl";
import { buildKecamatanGeoJson } from "@/src/features/map/mapGeoJson";
import { createBengkalisMapStyle } from "@/src/features/map/mapLibreStyle";
import type { SelectedDesaInfo } from "@/src/features/map/MapOverlayControls";

export const DEFAULT_LIBRE_CENTER: [number, number] = [101.77, 1.68];
export const DEFAULT_LIBRE_ZOOM = 8.6;

export interface LibreMapCallbacks {
  onSelectKecamatan: (slug: string) => void;
  onSelectDesa: (info: SelectedDesaInfo) => void;
}

export class LibreMapEngine {
  private readonly map: maplibregl.Map;
  private selectedSlug: string | null = null;
  private selectedDesaName: string | null = null;

  constructor(container: HTMLElement, callbacks: LibreMapCallbacks) {
    this.map = new maplibregl.Map({
      container,
      style: createBengkalisMapStyle(),
      center: DEFAULT_LIBRE_CENTER,
      zoom: DEFAULT_LIBRE_ZOOM,
      minZoom: 8.0,
      maxZoom: 19,
      maxBounds: [
        [100.3, 0.45],
        [103.2, 2.65],
      ],
      pitch: 0,
      bearing: 0,
      dragRotate: false,
      touchPitch: false,
      attributionControl: false,
    });

    const attach = () => this.attachLayers();
    this.map.on("style.load", attach);
    this.map.on("load", attach);
    this.bindInteractions(callbacks);
  }

  private attachLayers(): void {
    if (!this.map.getSource("bengkalis-poly")) {
      this.map.addSource("bengkalis-poly", {
        type: "geojson",
        data: buildKecamatanGeoJson(this.selectedSlug, this.selectedDesaName),
      });
      this.map.addLayer({
        id: "bengkalis-poly-fill",
        type: "fill",
        source: "bengkalis-poly",
        paint: {
          "fill-color": ["get", "color"],
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 8, 0.45, 13.5, 0.15],
        },
      });
      this.map.addLayer({
        id: "bengkalis-poly-line",
        type: "line",
        source: "bengkalis-poly",
        paint: { "line-color": "#334155", "line-width": 1.3 },
      });
    }
  }

  private bindInteractions(callbacks: LibreMapCallbacks): void {
    this.map.on("click", "bengkalis-poly-fill", (e) => {
      const props = e.features?.[0]?.properties as
        | { kind?: string; slug?: string; desaName?: string; desaKind?: string; website?: string }
        | undefined;
      if (!props?.slug) return;
      if (props.kind === "kecamatan") callbacks.onSelectKecamatan(props.slug);
      else if (props.kind === "desa" && props.desaName) {
        callbacks.onSelectDesa({
          name: props.desaName,
          kind: props.desaKind ?? "desa",
          kecamatanSlug: props.slug,
          website: props.website,
        });
      }
    });
  }

  public setSelection(slug: string | null, desaName: string | null): void {
    this.selectedSlug = slug;
    this.selectedDesaName = desaName;
    const src = this.map.getSource("bengkalis-poly") as maplibregl.GeoJSONSource | undefined;
    if (src) src.setData(buildKecamatanGeoJson(slug, desaName));
  }

  public flyTo(center: [number, number], zoom: number, pitch: number): void {
    this.map.flyTo({ center, zoom, pitch, duration: 650 });
  }

  public setPitch(pitch: number): void {
    this.map.easeTo({ pitch, duration: 450 });
  }

  public zoomIn(): void {
    this.map.zoomIn({ duration: 250 });
  }

  public zoomOut(): void {
    this.map.zoomOut({ duration: 250 });
  }

  public destroy(): void {
    this.map.remove();
  }
}
