export type MenuItemButtonType = 'SINGLE' | 'DROPDOWN' | 'MEGAMENU';

export const MenuItemButtonTypes: Record<MenuItemButtonType, number> = {
    SINGLE: 1,
    DROPDOWN: 2,
    MEGAMENU: 3
} as const;