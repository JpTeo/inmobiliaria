import { MapPin, ExternalLink } from "lucide-react";

/**
 * Map placeholder — no API key required, so the template works out of the
 * box. Google no longer allows framing plain maps.google.com URLs without
 * the paid Maps Embed API, so instead of a broken iframe we show a static
 * placeholder with a link to open the address in Google Maps.
 *
 * To wire up a real interactive map, swap this component's body for either:
 *  - Google Maps Embed API: <iframe src={`https://www.google.com/maps/embed/v1/place?key=API_KEY&q=${query}`} />
 *  - react-leaflet: <MapContainer center={[lat, lng]}><TileLayer .../><Marker .../></MapContainer>
 * keeping the same `lat` / `lng` / `address` props.
 */
export function PropertyMap({
  lat,
  lng,
  address,
}: {
  lat: number | null;
  lng: number | null;
  address: string;
}) {
  const query = lat && lng ? `${lat},${lng}` : encodeURIComponent(address);
  const externalHref = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <a
      href={externalHref}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-80 w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-border bg-surface text-center transition-colors hover:border-accent"
    >
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110">
        <MapPin className="h-6 w-6" />
      </div>
      <p className="relative max-w-xs text-sm font-medium text-foreground">
        {address}
      </p>
      <span className="relative flex items-center gap-1.5 text-sm text-accent">
        Ver en Google Maps
        <ExternalLink className="h-3.5 w-3.5" />
      </span>
    </a>
  );
}
