import { BookOpen, SprayCan, Droplets, BookMarked, Wrench, Gift, Package, Laptop, Monitor, Cpu, CookingPot, Utensils, Wine, GlassWater, Shirt, ShoppingBag, Mountain, Tent, Compass, Plane, Gamepad2, Smartphone, Watch, Headphones, Coffee, Bike, Camera, type LucideIcon } from 'lucide-react';
const iconMap: Record<string, LucideIcon> = {
  BookOpen, SprayCan, Droplets, BookMarked, Wrench, Gift, Package, Laptop, Monitor, Cpu, CookingPot, Utensils, Wine, GlassWater, Shirt, ShoppingBag, Mountain, Tent, Compass, Plane, Gamepad2, Smartphone, Watch, Headphones, Coffee, Bike, Camera,
};
export function CategoryIcon({ icon, className = 'w-5 h-5' }: { icon: string; className?: string }) {
  const name = icon.replace(/(^|-)([a-z])/g, (_, _prefix: string, letter: string) => letter.toUpperCase());
  const Icon = iconMap[name] || Package;
  return <Icon className={className} aria-hidden="true" data-category-icon={icon} />;
}
