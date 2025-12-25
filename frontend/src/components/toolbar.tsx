import * as React from 'react';
import * as ToolbarPrimitive from '@radix-ui/react-toolbar';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const toolbarVariants = cva(
    'relative flex select-none items-center gap-1',
    {
        variants: {
            size: {
                default: 'h-10 min-h-10',
                sm: 'h-9 min-h-9',
                lg: 'h-11 min-h-11',
            },
        },
        defaultVariants: {
            size: 'default',
        },
    }
);

const Toolbar = React.forwardRef<
    React.ElementRef<typeof ToolbarPrimitive.Root>,
    React.ComponentPropsWithoutRef<typeof ToolbarPrimitive.Root> &
    VariantProps<typeof toolbarVariants>
>(({ className, size, ...props }, ref) => (
    <ToolbarPrimitive.Root
        ref={ref}
        className={cn(toolbarVariants({ size }), className)}
        {...props}
    />
));
Toolbar.displayName = ToolbarPrimitive.Root.displayName;

const ToolbarToggleGroup = React.forwardRef<
    React.ElementRef<typeof ToolbarPrimitive.ToggleGroup>,
    React.ComponentPropsWithoutRef<typeof ToolbarPrimitive.ToggleGroup>
>(({ className, ...props }, ref) => (
    <ToolbarPrimitive.ToggleGroup
        ref={ref}
        className={cn('flex items-center', className)}
        {...props}
    />
));
ToolbarToggleGroup.displayName = ToolbarPrimitive.ToggleGroup.displayName;

const ToolbarSeparator = React.forwardRef<
    React.ElementRef<typeof ToolbarPrimitive.Separator>,
    React.ComponentPropsWithoutRef<typeof ToolbarPrimitive.Separator>
>(({ className, ...props }, ref) => (
    <ToolbarPrimitive.Separator
        ref={ref}
        className={cn('mx-1 bg-border w-[1px]', className)}
        {...props}
    />
));
ToolbarSeparator.displayName = ToolbarPrimitive.Separator.displayName;

const toolbarButtonVariants = cva(
    cn(
        'inline-flex items-center justify-center rounded-sm px-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
        'bg-transparent hover:bg-muted hover:text-muted-foreground',
        'data-[state=on]:bg-accent data-[state=on]:text-accent-foreground'
    ),
    {
        variants: {
            size: {
                default: 'h-8 px-3',
                sm: 'h-8 px-2',
                lg: 'h-9 px-3',
                icon: 'size-8 p-0',
            },
            variant: {
                default: 'bg-transparent hover:bg-muted hover:text-muted-foreground',
                outline:
                    'border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground',
            },
        },
        defaultVariants: {
            size: 'icon',
            variant: 'default',
        },
    }
);

const ToolbarButton = React.forwardRef<
    React.ElementRef<typeof ToolbarPrimitive.Button>,
    React.ComponentPropsWithoutRef<typeof ToolbarPrimitive.Button> &
    VariantProps<typeof toolbarButtonVariants> & {
        pressed?: boolean;
    }
>(({ className, variant, size, pressed, ...props }, ref) => (
    <ToolbarPrimitive.Button
        ref={ref}
        className={cn(toolbarButtonVariants({ variant, size }), className)}
        {...props}
    />
));
ToolbarButton.displayName = ToolbarPrimitive.Button.displayName;

const ToolbarToggleItem = React.forwardRef<
    React.ElementRef<typeof ToolbarPrimitive.ToggleItem>,
    React.ComponentPropsWithoutRef<typeof ToolbarPrimitive.ToggleItem> &
    VariantProps<typeof toolbarButtonVariants>
>(({ className, variant, size, ...props }, ref) => (
    <ToolbarPrimitive.ToggleItem
        ref={ref}
        className={cn(toolbarButtonVariants({ variant, size }), className)}
        {...props}
    />
));
ToolbarToggleItem.displayName = ToolbarPrimitive.ToggleItem.displayName;

export {
    Toolbar,
    ToolbarToggleGroup,
    ToolbarSeparator,
    ToolbarToggleItem,
    ToolbarButton,
    toolbarButtonVariants,
};
