"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { MdMyLocation, MdSearch, MdLocationOn, MdClose } from "react-icons/md";

interface Coords {
  lat: number;
  lng: number;
}

interface Props {
  value: string;
  onChange: (address: string, coords: Coords) => void;
}

export default function LocationPicker({ value, onChange }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [suggestions, setSuggestions] = useState<any[]>([]);

  const [detecting, setDetecting] = useState(false);

  const [mapReady, setMapReady] = useState(false);

  const [showMap, setShowMap] = useState(false);

  const [searching, setSearching] = useState(false);

  const defaultCenter: Coords = {
    lat: 27.7172,
    lng: 85.324,
  };

  const reverseGeocode = async (lat: number, lng: number): Promise<string> => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
        {
          headers: {
            "Accept-Language": "en",
          },
        },
      );

      const data = await res.json();

      return data.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    } catch {
      return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    }
  };

  const updateMarker = useCallback(
    async (lat: number, lng: number) => {
      if (!mapInstanceRef.current) return;

      const L = (await import("leaflet")).default;

      if (markerRef.current) {
        markerRef.current.setLatLng([lat, lng]);
      } else {
        const icon = L.divIcon({
          className: "",

          html: `
            <div
              style="
                width:32px;
                height:32px;
                background:#1e3a5f;
                border-radius:50% 50% 50% 0;
                transform:rotate(-45deg);
                border:3px solid white;
                box-shadow:0 2px 8px rgba(0,0,0,0.3)
              "
            ></div>
          `,

          iconSize: [32, 32],
          iconAnchor: [16, 32],
        });

        markerRef.current = L.marker([lat, lng], {
          icon,
          draggable: true,
        })
          .addTo(mapInstanceRef.current)
          .on("dragend", async (e: any) => {
            const pos = e.target.getLatLng();

            const address = await reverseGeocode(pos.lat, pos.lng);

            onChange(address, {
              lat: pos.lat,
              lng: pos.lng,
            });
          });
      }

      mapInstanceRef.current.setView([lat, lng], 15);
    },
    [onChange],
  );

  useEffect(() => {
    if (!showMap || !mapRef.current || mapInstanceRef.current) return;

    const init = async () => {
      const L = (await import("leaflet")).default;

      await import("leaflet/dist/leaflet.css");

      const map = L.map(mapRef.current!, {
        center: [defaultCenter.lat, defaultCenter.lng],

        zoom: 13,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);

      map.on("click", async (e: any) => {
        const { lat, lng } = e.latlng;

        await updateMarker(lat, lng);

        const address = await reverseGeocode(lat, lng);

        onChange(address, {
          lat,
          lng,
        });
      });

      mapInstanceRef.current = map;

      setMapReady(true);
    };

    init();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();

        mapInstanceRef.current = null;

        markerRef.current = null;

        setMapReady(false);
      }
    };
  }, [showMap]);

  const handleGPS = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");

      return;
    }

    setDetecting(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;

        const address = await reverseGeocode(lat, lng);

        onChange(address, {
          lat,
          lng,
        });

        if (mapReady) await updateMarker(lat, lng);

        if (!showMap) setShowMap(true);

        setDetecting(false);
      },

      () => {
        alert("Could not get location. Please allow location access.");

        setDetecting(false);
      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
      },
    );
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setSearching(true);

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
          searchQuery,
        )}&format=json&limit=5&countrycodes=np`,
        {
          headers: {
            "Accept-Language": "en",
          },
        },
      );

      const data = await res.json();

      setSuggestions(data);
    } catch {
      setSuggestions([]);
    }

    setSearching(false);
  };

  const pickSuggestion = async (item: any) => {
    const lat = parseFloat(item.lat);

    const lng = parseFloat(item.lon);

    onChange(item.display_name, {
      lat,
      lng,
    });

    setSuggestions([]);

    setSearchQuery("");

    if (!showMap) setShowMap(true);

    if (mapReady) await updateMarker(lat, lng);
    else setTimeout(() => updateMarker(lat, lng), 800);
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {/* GPS */}

        <button
          type="button"
          onClick={handleGPS}
          disabled={detecting}
          className="
            flex
            items-center
            gap-2

            px-3
            py-2

            border
            border-gray-200
            dark:border-gray-700

            rounded-lg

            text-sm
            text-navyMid
            dark:text-blue-400

            bg-white
            dark:bg-[#111827]

            hover:bg-blue-50
            dark:hover:bg-[#1f2937]

            transition

            disabled:opacity-50

            flex-shrink-0
            cursor-pointer
          "
        >
          <MdMyLocation size={16} className={detecting ? "animate-spin" : ""} />

          {detecting ? "Detecting..." : "Use GPS"}
        </button>

        {/* SEARCH */}

        <div className="flex-1 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Search location in Nepal..."
            className="
              w-full

              border
              border-gray-200
              dark:border-gray-700

              rounded-lg

              px-3
              py-2

              text-sm

              bg-white
              dark:bg-[#111827]

              text-textDark
              dark:text-white

              outline-none
              focus:border-navyMid

              pr-10
            "
          />

          <button
            type="button"
            onClick={handleSearch}
            disabled={searching}
            className="
              absolute
              right-2
              top-1/2
              -translate-y-1/2

              text-textMuted
              dark:text-gray-400

              hover:text-navyMid

              transition
              cursor-pointer
            "
          >
            <MdSearch size={18} />
          </button>

          {/* SUGGESTIONS */}

          {suggestions.length > 0 && (
            <div
              className="
                absolute
                top-full
                mt-1
                left-0
                right-0

                bg-white
                dark:bg-[#111827]

                border
                border-gray-200
                dark:border-gray-700

                rounded-xl
                shadow-lg

                z-50
                overflow-hidden
              "
            >
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => pickSuggestion(s)}
                  className="
                      flex
                      items-start
                      gap-2

                      w-full

                      px-3
                      py-2.5

                      hover:bg-gray-50
                      dark:hover:bg-[#1f2937]

                      text-left

                      transition

                      border-b
                      border-gray-50
                      dark:border-gray-700

                      last:border-0
                    "
                >
                  <MdLocationOn
                    size={16}
                    className="
                        text-red-400
                        mt-0.5
                        flex-shrink-0
                      "
                  />

                  <span className="text-sm text-textDark dark:text-white line-clamp-2">
                    {s.display_name}
                  </span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => setSuggestions([])}
                className="
                  w-full

                  px-3
                  py-2

                  text-xs
                  text-textMuted
                  dark:text-gray-400

                  hover:bg-gray-50
                  dark:hover:bg-[#1f2937]

                  transition

                  flex
                  items-center
                  justify-center
                  gap-1
                "
              >
                <MdClose size={12} />
                Close
              </button>
            </div>
          )}
        </div>
      </div>

      {/* SELECTED */}

      {value && (
        <div
          className="
            flex
            items-start
            gap-2

            bg-blue-50
            dark:bg-[#1f2937]

            border
            border-blue-100
            dark:border-gray-700

            rounded-lg

            px-3
            py-2
          "
        >
          <MdLocationOn
            size={16}
            className="
              text-navyMid
              mt-0.5
              flex-shrink-0
            "
          />

          <p className="text-sm text-textDark dark:text-white flex-1">
            {value}
          </p>

          <button
            type="button"
            onClick={() =>
              onChange("", {
                lat: 0,
                lng: 0,
              })
            }
            className="
              text-gray-400
              hover:text-red-400

              transition
              cursor-pointer
            "
          >
            <MdClose size={14} />
          </button>
        </div>
      )}

      {/* TOGGLE */}

      <button
        type="button"
        onClick={() => setShowMap((p) => !p)}
        className="
          text-xs
          text-navyMid
          dark:text-blue-400

          hover:text-navyDark

          transition

          cursor-pointer

          underline
          underline-offset-2
        "
      >
        {showMap ? "Hide map" : "Pick on map"}
      </button>

      {/* MAP */}

      {showMap && (
        <div
          className="
            rounded-xl
            overflow-hidden

            border
            border-gray-200
            dark:border-gray-700
          "
        >
          <div ref={mapRef} className="w-full h-64" />

          <p
            className="
              text-xs
              text-textMuted
              dark:text-gray-400

              text-center

              py-1.5

              bg-gray-50
              dark:bg-[#111827]
            "
          >
            Click on the map or drag the pin to select location
          </p>
        </div>
      )}
    </div>
  );
}
