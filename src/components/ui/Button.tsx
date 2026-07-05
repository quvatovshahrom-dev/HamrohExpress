/**
 * Button — мувофиқи button.tsx аз shadcn/ui (лоиҳаи веб).
 * Variant: default | outline | ghost | destructive | link
 * Size: default | sm | lg | icon
 */
import React from 'react';
import {
  Pressable,
  ActivityIndicator,
  type PressableProps,
  type ViewStyle,
} from 'react-native';
import { Text } from './Text';
import { cn } from '@/utils/cn';

type Variant = 'default' | 'outline' | 'ghost' | 'destructive' | 'secondary';
type Size = 'default' | 'sm' | 'lg' | 'icon';

export interface ButtonProps extends Omit<PressableProps, 'style'> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  className?: string;
  textStyle?: string;
  children?: React.ReactNode;
  style?: ViewStyle;
}

const variantStyles: Record<Variant, string> = {
  default: 'bg-primary',
  outline: 'bg-transparent border border-border',
  ghost: 'bg-transparent',
  destructive: 'bg-destructive',
  secondary: 'bg-secondary',
};

const sizeStyles: Record<Size, string> = {
  default: 'h-11 px-5 rounded-xl',
  sm: 'h-9 px-3 rounded-lg',
  lg: 'h-12 px-6 rounded-xl',
  icon: 'h-10 w-10 rounded-lg items-center justify-center',
};

const textVariantStyles: Record<Variant, string> = {
  default: 'text-primary-foreground',
  outline: 'text-foreground',
  ghost: 'text-foreground',
  destructive: 'text-destructive-foreground',
  secondary: 'text-secondary-foreground',
};

export function Button({
  variant = 'default',
  size = 'default',
  loading = false,
  className,
  textStyle,
  children,
  disabled,
  style,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      disabled={disabled || loading}
      style={style}
      className={cn(
        'flex-row items-center justify-center',
        sizeStyles[size],
        variantStyles[variant],
        disabled && 'opacity-50',
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color="#F6F7F8" size="small" />
      ) : size === 'icon' ? (
        children
      ) : (
        <Text className={cn('text-base font-semibold', textVariantStyles[variant], textStyle)}>
          {children}
        </Text>
      )}
    </Pressable>
  );
}
