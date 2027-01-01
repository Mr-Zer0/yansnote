import type { SvgProps } from "../../_lib/contracts";
import { SvgIcon } from "../../_lib/svgicon";

export default function OpenExternal (props: SvgProps) {
  return (
    <SvgIcon
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={"1.5"}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M13 11L22 2M22 7.34375V2H16.6562"/>
      <path d="M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2"/>
    </SvgIcon>
  )
}
