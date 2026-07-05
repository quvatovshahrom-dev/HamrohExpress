/**
 * cn — utility барои ҷамъ кардани className-ҳо (мисли clsx).
 * NativeWind v4 инро дар НатворSh APImetр пуштибонӣ мекунад.
 */
export type ClassValue = string | number | null | undefined | false;

export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(' ');
}
