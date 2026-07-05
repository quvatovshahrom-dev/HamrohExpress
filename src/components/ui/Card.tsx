/**
 * Card — мувофиқи card.tsx аз shadcn/ui.
 */
import React, { type ReactNode, type ViewStyle } from 'react-native';
import { View } from 'react-native';
import { cn } from '@/utils/cn';

export interface CardProps {
  className?: string;
  style?: ViewStyle;
  children?: ReactNode;
}

export function Card({ className, style, children }: CardProps) {
  return (
    <View
      style={style}
      className={cn(
        'rounded-2xl border border-border bg-card shadow-lg',
        className,
      )}
    >
      {children}
    </View>
  );
}

export function CardHeader({ className, children }: CardProps) {
  return <View className={cn('p-4', className)}>{children}</View>;
}

export function CardContent({ className, children }: CardProps) {
  return <View className={cn('px-4 pb-4', className)}>{children}</View>;
}

export function CardFooter({ className, children }: CardProps) {
  return <View className={cn('px-4 pb-4 flex-row items-center', className)}>{children}</View>;
}
