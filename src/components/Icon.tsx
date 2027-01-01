import type { ReactNode, SVGProps } from 'react';

type IconName =
  | 'heart'
  | 'heart-filled'
  | 'x'
  | 'undo'
  | 'filter'
  | 'back'
  | 'chevron-down'
  | 'chevron-right'
  | 'pin'
  | 'search'
  | 'sparkles'
  | 'user'
  | 'compass'
  | 'plus'
  | 'close'
  | 'upload'
  | 'camera'
  | 'maps'
  | 'phone'
  | 'share'
  | 'message'
  | 'check'
  | 'arrow-right';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

const paths: Record<IconName, ReactNode> = {
  heart: (
    <path d="M12 20.8 4.6 13.6a5.1 5.1 0 0 1 0-7.3 5.3 5.3 0 0 1 7.4 0 5.3 5.3 0 0 1 7.4 0 5.1 5.1 0 0 1 0 7.3L12 20.8Z" />
  ),
  'heart-filled': (
    <path d="M12 20.8 4.6 13.6a5.1 5.1 0 0 1 0-7.3 5.3 5.3 0 0 1 7.4 0 5.3 5.3 0 0 1 7.4 0 5.1 5.1 0 0 1 0 7.3L12 20.8Z" />
  ),
  x: (
    <path d="M6 6l12 12M18 6 6 18" />
  ),
  undo: (
    <path d="M4.5 9A8 8 0 1 1 4 15" />
  ),
  filter: (
    <path d="M4 7h16M7 12h10M10 17h4" />
  ),
  back: (
    <path d="m14.5 5-7 7 7 7" />
  ),
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  'chevron-right': <path d="m9 6 6 6-6 6" />,
  pin: (
    <path d="M12 21s-6.5-5.3-6.5-10a6.5 6.5 0 0 1 13 0C18.5 15.7 12 21 12 21Z" />
  ),
  search: (
    <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM16 16l5 5" />
  ),
  sparkles: (
    <path d="M12 4c.6 3.8 2.6 5.8 6.5 6.5-3.9.7-5.9 2.7-6.5 6.5-.6-3.8-2.6-5.8-6.5-6.5C9.4 9.8 11.4 7.8 12 4ZM19 15c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3Z" />
  ),
  user: (
    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20a7 7 0 0 1 14 0" />
  ),
  compass: (
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15 9l-2 4-4 2 2-4 4-2Z" />
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  upload: (
    <path d="M12 16V5m0 0-4 4m4-4 4 4M5 19h14" />
  ),
  camera: (
    <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Zm8 8.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
  ),
  maps: (
    <path d="M9 5 4 6v13l5-1 6 2 5-1V6l-5 1-6-2ZM9 5v13M15 7v13" />
  ),
  phone: (
    <path d="M7 4h3l1.5 4-2 1.5a12 12 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 5 6.2 2 2 0 0 1 7 4Z" />
  ),
  share: (
    <path d="M12 3v12m0-12L8 7m4-4 4 4M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6" />
  ),
  message: (
    <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 3V6Z" />
  ),
  check: <path d="m5 12 5 5 9-10" />,
  'arrow-right': <path d="M4 12h16m0 0-6-6m6 6-6 6" />,
};

export default function Icon({ name, size = 24, ...rest }: IconProps) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
