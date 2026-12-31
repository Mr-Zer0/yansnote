import type { ComponentPropsWithoutRef } from "react";

export interface SvgProps extends Omit<ComponentPropsWithoutRef<'svg'>, 'width' | 'height'> {
  size?: number | string
  width?: number | string
  height?: number | string
  title?: string
}
