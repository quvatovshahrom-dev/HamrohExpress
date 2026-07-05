/**
 * Input — мувофиқи input.tsx аз shadcn/ui.
 */
import React from 'react';
import { TextInput, type TextInputProps } from 'react-native';
import { cn } from '@/utils/cn';

export interface InputProps extends TextInputProps {
  className?: string;
}

export function Input({ className, placeholderTextColor, ...props }: InputProps) {
  return (
    <TextInput
      placeholderTextColor={placeholderTextColor ?? '#B6C6DB'}
      className={cn(
        'h-11 w-full rounded-xl border border-border bg-input px-4 text-base text-foreground',
        className,
      )}
      {...props}
    />
  );
}
