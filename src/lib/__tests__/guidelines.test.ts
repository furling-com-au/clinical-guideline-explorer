import { describe, it, expect } from '@jest/globals';
import { 
  isValidSlug 
} from '../guidelines';

describe('Guidelines Utilities', () => {
  describe('isValidSlug', () => {
    it('should validate correct slug format', () => {
      expect(isValidSlug('valid-slug')).toBe(true);
      expect(isValidSlug('another-valid-slug-123')).toBe(true);
      expect(isValidSlug('simple')).toBe(true);
    });

    it('should reject invalid slug format', () => {
      expect(isValidSlug('Invalid_Slug')).toBe(false);
      expect(isValidSlug('invalid slug')).toBe(false);
      expect(isValidSlug('invalid.slug')).toBe(false);
      expect(isValidSlug('')).toBe(false);
    });
  });
});