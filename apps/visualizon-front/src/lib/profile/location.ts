import type { ProfileAddressFragment } from "@libs/mobilizon";

export type ProfileLocation = {
  coordinates: [longitude: number, latitude: number];
  addressLines: string[];
};

export function profileLocation(
  address: ProfileAddressFragment | null | undefined,
): ProfileLocation | null {
  if (!address?.geom) return null;

  const coordinates = address.geom.split(";");
  if (coordinates.length !== 2 || coordinates.some((coordinate) => !coordinate.trim())) {
    return null;
  }

  const [longitude, latitude] = coordinates.map(Number);
  if (!(Math.abs(longitude) <= 180 && Math.abs(latitude) <= 90)) return null;

  const locality = address.locality?.trim();
  const description = address.description?.trim();
  const postalCity = [address.postalCode?.trim(), locality].filter(Boolean).join(" ");
  const addressLines = [
    description === locality ? undefined : description,
    address.street?.trim(),
    postalCity,
    address.region?.trim(),
    address.country?.trim(),
  ].filter((line): line is string => Boolean(line));

  return { coordinates: [longitude, latitude], addressLines: [...new Set(addressLines)] };
}
