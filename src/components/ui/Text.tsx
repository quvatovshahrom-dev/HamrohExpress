/**
 * Text — матни стандарти бо type-variant.
 * Истифодаи NativeWind className.
 */
import React from 'react';
import { Text as RNText, type TextProps } from 'react-native';
import { cn } from '@/utils/cn';

type Variant = 'default' | 'h1' | 'h2' | 'h3' | 'body' | 'muted' | 'small' | 'label';

const variantStyles: Record<Variant, string> = {
  default: 'text-base text-foreground',
  h1: 'text-3xl font-bold text-foreground',
  h2: 'text-2xl font-bold text-foreground',
  h3: 'text-xl font-semibold text-foreground',
  body: 'text-base text-foreground',
  muted: 'text-sm text-muted-foreground',
  small: 'text-xs text-muted-foreground',
  label: 'text-sm font-medium text-foreground',
};

export interface TextPropsExt extends TextProps {
  variant?: Variant;
  className?: string;
}

export function Text({ variant = 'default', className, ...props }: TextPropsExt) {
  return (
    <RNText className={cn(variantStyles[variant], className)} {...props} />
  );
}
