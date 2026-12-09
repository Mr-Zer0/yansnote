import type { SvgProps } from "../../_lib/contracts";
import { SvgIcon } from "../../_lib/svgicon";

export default function CodeEnthusiast(props: SvgProps) {
  return (
    <SvgIcon
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 11L17.6921 12.5268C19.2307 13.9151 20 14.6093 20 15.5C20 16.3907 19.2307 17.0849 17.6921 18.4732L16 20" />
      <path d="M13.9868 5L11.9934 12.5L10 20" />
      <path d="M8 5L6.30789 6.52682C4.7693 7.91512 4 8.60928 4 9.5C4 10.3907 4.7693 11.0849 6.30789 12.4732L8 14" />
    </SvgIcon>
  )
}
