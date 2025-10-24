import PokedexGridNavigation from "./nav-grid";

export type PokedexNavItem = {
    label: string;
    icon: any;
    to: string;
};
export type PokedexNavItems = PokedexNavItem[];

type NavLayoutProps = {
    variant: 'grid',
    navItems: PokedexNavItems;
};
export default function PokedexNavLayout({ variant = 'grid', navItems, ...props }: NavLayoutProps) {
    switch(variant) {
        case 'grid': return <PokedexGridNavigation {...props} navItems={navItems} />
    }
}