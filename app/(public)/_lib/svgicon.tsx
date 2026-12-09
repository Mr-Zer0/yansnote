import type { SvgProps } from "./contracts";

export function SvgIcon({
    size = 24,
    width = size,
    height = size,
    fill = 'currentColor',
    stroke = 'none',
    title,
    children,
    ...rest
  }: SvgProps) {
  return (
    <svg
      width={width}
      height={height}
      fill={fill}
      stroke={stroke}
      viewBox="0 0 24 24"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      {...rest}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  )
}
