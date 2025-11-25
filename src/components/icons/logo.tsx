import type { SVGProps } from 'react';

const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    width="1em"
    height="1em"
    {...props}
  >
    <g fill="currentColor">
      <path d="M224 128a96 96 0 1 1-96-96 96 96 0 0 1 96 96Z" opacity={0.2} />
      <path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88 88.1 88.1 0 0 1-88 88Z" />
      <path d="M197.94 148.66a8 8 0 0 1-5.94-2.66l-32-32a8 8 0 0 1 11.32-11.32l26.34 26.35 18.34-18.35a8 8 0 0 1 11.32 11.32l-24 24a8 8 0 0 1-5.34 2.32Z" />
      <path d="M160 112a8 8 0 0 1-5.66-2.34l-24-24a8 8 0 0 1 11.32-11.32L160 92.69l36.69-36.7a8 8 0 0 1 11.31 11.32l-42.34 42.34A8 8 0 0 1 160 112Z" />
      <path d="M40 168h176a8 8 0 0 1 0 16H40a8 8 0 0 1 0-16Z" />
    </g>
  </svg>
);
export default Logo;
