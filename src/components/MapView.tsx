// MapView.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  LayersControl,
  GeoJSON,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet-draw";
import { nanoid } from "nanoid";
import type { AOI } from "@/types";
import type { Feature } from "geojson";
import { saveAOIs } from "@/utils/aoiStorage";
import CustomZoom from "./Controls/CustomZoom";

type Props = {
  wmsOn: boolean;
  center: { lat: number; lon: number };
  onAOIsChange: (list: AOI[]) => void;
  initialAOIs: AOI[];
};

/* ---------------------------------------------------
   DRAW HANDLER
---------------------------------------------------- */
function DrawHandler({ onCreate }: { onCreate: (f: Feature) => void }) {
  const map = useMapEvents({}) as unknown as L.Map;

  useEffect(() => {
    if (!map) return;

    const drawn = new L.FeatureGroup();
    map.addLayer(drawn);

    const draw = new L.Control.Draw({
      edit: { featureGroup: drawn },
      draw: {
        polygon: {},
        rectangle: {},
        polyline: {},
        marker: {},
        circle: false,
        circlemarker: false,
      },
    });

    map.addControl(draw);

    map.on(L.Draw.Event.CREATED, (e: any) => {
      const layer = e.layer;
      drawn.addLayer(layer);
      const feature = layer.toGeoJSON() as Feature;
      onCreate(feature);
    });

    return () => {
      map.off();
    };
  }, [map, onCreate]);

  return null;
}

/* ---------------------------------------------------
   MAIN MAP COMPONENT
---------------------------------------------------- */
export default function MapView({
  wmsOn,
  center,
  onAOIsChange,
  initialAOIs,
}: Props) {
  // Start empty; we will populate from initialAOIs or localStorage after mount.
  const [aois, setAoIs] = useState<AOI[]>([]);
  const mapRef = useRef<L.Map | null>(null);

  // On mount, populate AOIs from initialAOIs (if provided) or from localStorage.
  useEffect(() => {
    // if parent provided initialAOIs, prefer them
    if (initialAOIs && initialAOIs.length > 0) {
      setAoIs(initialAOIs);
      return;
    }

    // otherwise try to read from localStorage (safe-check for window)
    try {
      if (typeof window !== "undefined") {
        const raw = window.localStorage.getItem("aoi_map_app_storage_v1");
        if (raw) {
          const parsed = JSON.parse(raw) as AOI[];
          setAoIs(Array.isArray(parsed) ? parsed : []);
        }
      }
    } catch (e) {
      console.error("Failed to load AOIs from localStorage", e);
      setAoIs([]);
    }
  }, [initialAOIs]);

  // keep parent state updated whenever aois change
  useEffect(() => {
    onAOIsChange(aois);
  }, [aois, onAOIsChange]);

  // when new feature drawn
  function handleCreate(feature: Feature) {
    const aoi: AOI = {
      id: nanoid(),
      name: "User AOI",
      createdAt: new Date().toISOString(),
      geojson: feature,
    };

    const updated = [...aois, aoi];
    setAoIs(updated);
    saveAOIs(updated);
  }

  return (
    <div className="absolute inset-0">
      {/* IMPORTANT: ref={mapRef} is the correct v4 API */}
      <MapContainer
        center={[center.lat, center.lon]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        ref={mapRef}
      >
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="OpenStreetMap">
            <TileLayer
              url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
          </LayersControl.BaseLayer>

          {wmsOn && (
            <LayersControl.Overlay checked name="NRW Orthophoto (WMS)">
              <TileLayer url="https://www.wms.nrw.de/geobasis/wms_nw_dop" />
            </LayersControl.Overlay>
          )}
        </LayersControl>

        {/* Zoom + Draw UI */}
        <CustomZoom />
        <DrawHandler onCreate={handleCreate} />

        {/* Render saved AOIs */}
        {aois.map((aoi) => (
          <GeoJSON key={aoi.id} data={aoi.geojson} />
        ))}
      </MapContainer>

      <WMSLayer active={wmsOn} mapRef={mapRef} />
    </div>
  );
}

/* ---------------------------------------------------
   RAW WMS LAYER
---------------------------------------------------- */
function WMSLayer({
  active,
  mapRef,
}: {
  active: boolean;
  mapRef: React.RefObject<L.Map | null>;
}) {
  const layerRef = useRef<L.TileLayer.WMS | null>(null);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // initialize WMS layer only once
    if (!layerRef.current) {
      layerRef.current = L.tileLayer.wms(
        "https://www.wms.nrw.de/geobasis/wms_nw_dop",
        {
          layers: "dop_rgb",
          format: "image/png",
          transparent: true,
          attribution: "WMS NRW",
        }
      );
    }

    // toggle visibility
    if (active) {
      layerRef.current.addTo(map);
    } else {
      try {
        map.removeLayer(layerRef.current);
      } catch {}
    }
  }, [active, mapRef]);

  return null;
}
