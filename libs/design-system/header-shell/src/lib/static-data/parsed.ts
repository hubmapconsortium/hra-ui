import { HeaderShellSection, HeaderShellNavigationItem } from '../types/navigation.schema';
import { apps, items } from './navigation.json';

/** Default navigation items: Data, About, Training, and Help & Documentation */
export const NAVIGATION_ITEMS = items as HeaderShellNavigationItem[];
/** Default app categories for the apps menu */
export const APPS = apps as HeaderShellSection[];
