interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
  color?: string;
}

export function CartIcon({size = 24, className = '', color = '#2c2825'}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      className={className}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M8 8V7A4 4 0 0 1 12 3A4 4 0 0 1 16 7V8"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M5 8H19V19A2 2 0 0 1 17 21H7A2 2 0 0 1 5 19V8Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
