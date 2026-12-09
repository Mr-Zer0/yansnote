import type { SvgProps } from "../../_lib/contracts";
import { SvgIcon } from "../../_lib/svgicon";

export default function DetailOriented(props: SvgProps) {
  return (
    <SvgIcon
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" />
      <path d="M2 12H5" />
      <path d="M19 12H22" />
      <path d="M12 22V19" />
      <path d="M12 5V2" />
      <path d="M10 12H12H14" />
      <path d="M12 14V12V10" />
    </SvgIcon>
  )
}
