import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format date string for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * Truncate text to specified length
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Convert string to kebab-case
 */
export function toKebabCase(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .trim();
}

/**
 * Convert kebab-case to title case
 */
export function fromKebabCase(str: string): string {
  return str
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Debounce function for search inputs
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Check if code is running on client side
 */
export function isClient(): boolean {
  return typeof window !== 'undefined';
}

/**
 * Safe JSON parse with fallback
 */
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json);
  } catch {
    return fallback;
  }
}

/**
 * Generate URL-friendly ID from heading text (matches MDX processing)
 */
export function generateHeadingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[_\s]+/g, '-') // Replace underscores and spaces with hyphens
    .trim();
}

/**
 * Smooth scroll to element with offset for fixed headers
 */
export function scrollToElement(elementId: string, offset: number = 80): void {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const scrollPosition = getWindowScrollPosition();
    const offsetPosition = elementPosition + scrollPosition.y - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}
/**

 * Determines if the current environment is a mobile device
 */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  
  return (
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) ||
    (window.innerWidth <= 768)
  );
}

/**
 * Adds touch-friendly event listeners to an element
 */
export function addTouchHandlers(
  element: HTMLElement,
  handlers: {
    onTap?: (e: TouchEvent | MouseEvent) => void;
    onSwipe?: (direction: 'left' | 'right' | 'up' | 'down', distance: number) => void;
  }
): () => void {
  if (typeof window === 'undefined') return () => {};
  
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  const MIN_SWIPE_DISTANCE = 50;
  const MAX_TAP_DURATION = 200;
  const MAX_TAP_MOVEMENT = 10;
  
  function handleTouchStart(e: TouchEvent) {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startTime = Date.now();
  }
  
  function handleTouchEnd(e: TouchEvent) {
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const endTime = Date.now();
    const deltaX = endX - startX;
    const deltaY = endY - startY;
    const duration = endTime - startTime;
    
    // Handle tap
    if (
      duration < MAX_TAP_DURATION &&
      Math.abs(deltaX) < MAX_TAP_MOVEMENT &&
      Math.abs(deltaY) < MAX_TAP_MOVEMENT &&
      handlers.onTap
    ) {
      handlers.onTap(e);
      return;
    }
    
    // Handle swipe
    if (handlers.onSwipe) {
      if (Math.abs(deltaX) >= MIN_SWIPE_DISTANCE || Math.abs(deltaY) >= MIN_SWIPE_DISTANCE) {
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
          // Horizontal swipe
          handlers.onSwipe(deltaX > 0 ? 'right' : 'left', Math.abs(deltaX));
        } else {
          // Vertical swipe
          handlers.onSwipe(deltaY > 0 ? 'down' : 'up', Math.abs(deltaY));
        }
      }
    }
  }
  
  function handleClick(e: MouseEvent) {
    if (handlers.onTap) {
      handlers.onTap(e);
    }
  }
  
  // Add event listeners
  element.addEventListener('touchstart', handleTouchStart as EventListener);
  element.addEventListener('touchend', handleTouchEnd as EventListener);
  
  // For non-touch devices
  if (!('ontouchstart' in window)) {
    element.addEventListener('click', handleClick);
  }
  
  // Return cleanup function
  return () => {
    element.removeEventListener('touchstart', handleTouchStart as EventListener);
    element.removeEventListener('touchend', handleTouchEnd as EventListener);
    element.removeEventListener('click', handleClick);
  };
}

/**
 * Fix for deprecated pageYOffset - get window scroll position
 */
export function getWindowScrollPosition(): { x: number; y: number } {
  if (typeof window === 'undefined') return { x: 0, y: 0 };
  
  return {
    x: window.scrollX || document.documentElement.scrollLeft,
    y: window.scrollY || document.documentElement.scrollTop
  };
}

/**
 * Get category-specific color classes for a guideline category
 */
export function getCategoryColor(category: string): {
  bg: string;
  border: string;
  text: string;
  dot: string;
  badge: string;
  hoverBg: string;
} {
  const lower = category.toLowerCase();
  if (lower === 'emergency') {
    return {
      bg: 'bg-amber-50',
      border: 'border-amber-300',
      text: 'text-amber-800',
      dot: 'bg-amber-500',
      badge: 'bg-amber-100 text-amber-800',
      hoverBg: 'hover:bg-amber-50/60',
    };
  }
  if (lower === 'pediatrics') {
    return {
      bg: 'bg-violet-50',
      border: 'border-violet-300',
      text: 'text-violet-800',
      dot: 'bg-violet-500',
      badge: 'bg-violet-100 text-violet-800',
      hoverBg: 'hover:bg-violet-50/60',
    };
  }
  if (lower === 'specialty') {
    return {
      bg: 'bg-sky-50',
      border: 'border-sky-300',
      text: 'text-sky-800',
      dot: 'bg-sky-500',
      badge: 'bg-sky-100 text-sky-800',
      hoverBg: 'hover:bg-sky-50/60',
    };
  }
  // General / default
  return {
    bg: 'bg-primary-50',
    border: 'border-primary-300',
    text: 'text-primary-800',
    dot: 'bg-primary-500',
    badge: 'bg-primary-100 text-primary-800',
    hoverBg: 'hover:bg-primary-50/60',
  };
}

/**
 * Update scrollToElement to use the non-deprecated method
 */
export function scrollToElementFixed(elementId: string, offset: number = 80): void {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const scrollPosition = getWindowScrollPosition();
    const offsetPosition = elementPosition + scrollPosition.y - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}