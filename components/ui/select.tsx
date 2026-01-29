'use client';

import * as React from 'react';
import { Command, CommandGroup, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ChevronDown } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

interface SelectProps<T> {
  placeholder?: string;
  items: Array<{
    value: T;
    label: T;
  }>;
  value?: T | '';
  isChevronHidden?: boolean;
  className?: string;
  modal?: boolean;
  disabled?: boolean;
  isPopoverFullWidth?: boolean;
  onSelect: (value: T) => void;
}

const Select = <T extends string>({
  placeholder,
  items,
  value = '',
  onSelect,
  className,
  isChevronHidden,
  isPopoverFullWidth,
  modal,
  disabled,
}: SelectProps<T>) => {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover
      onOpenChange={(open) => {
        if (!open) setOpen(open);
      }}
      modal={modal}
      open={open}
    >
      <PopoverTrigger
        onClick={() => {
          if (disabled) return;
          setOpen((prevState) => !prevState);
        }}
        asChild
      >
        <div
          aria-controls="currency-popover-content"
          aria-expanded={open}
          className={twMerge(
            'flex w-fit cursor-pointer items-center justify-between',
            className,
            value !== '' && 'text-black'
          )}
        >
          {value ? (
            <div>{items.find((item) => item.value === value)?.label}</div>
          ) : (
            <div>{placeholder}</div>
          )}

          {!isChevronHidden && !disabled && <ChevronDown className="ml-0.5 w-5" />}
        </div>
      </PopoverTrigger>
      <PopoverContent
        id="currency-popover-content"
        align="end"
        className={twMerge(
          'min-w-max p-0',
          isPopoverFullWidth ? 'w-[--radix-popover-trigger-width]' : 'w-[134px]',
          modal && 'z-[60]'
        )}
      >
        <Command>
          <CommandList>
            <CommandGroup>
              {items.map((item) => (
                <CommandItem
                  className="cursor-pointer"
                  key={item.value}
                  value={item.value}
                  onSelect={(currentValue) => {
                    onSelect(currentValue as T);
                    setOpen(false);
                  }}
                >
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default Select;
