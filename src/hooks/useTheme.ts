import { useEffect } from 'react';
import { useContentData } from './useContentData';

export const useTheme = () => {
  const { siteSettings } = useContentData();

  useEffect(() => {
    // Apply color settings to CSS custom properties
    const applyThemeColors = () => {
      const root = document.documentElement;
      
      // Get color settings
      const primaryColor = siteSettings.find(s => s.key === 'primary_color')?.value || '#0f766e';
      const secondaryColor = siteSettings.find(s => s.key === 'secondary_color')?.value || '#1e40af';
      const accentColor = siteSettings.find(s => s.key === 'accent_color')?.value || '#f59e0b';

      // Helper function to convert hex to RGB
      const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16)
        } : { r: 15, g: 118, b: 110 }; // fallback to teal
      };

      // Helper function to generate color shades
      const generateShades = (baseColor: string, colorName: string) => {
        const rgb = hexToRgb(baseColor);
        
        // Generate lighter shades (50-400)
        for (let i = 50; i <= 400; i += 50) {
          const factor = (500 - i) / 500; // 0.9 to 0.2
          const lighten = Math.round(255 * (1 - factor));
          const r = Math.min(255, rgb.r + lighten);
          const g = Math.min(255, rgb.g + lighten);
          const b = Math.min(255, rgb.b + lighten);
          root.style.setProperty(`--color-${colorName}-${i}`, `${r} ${g} ${b}`);
        }

        // Base color (500)
        root.style.setProperty(`--color-${colorName}-500`, `${rgb.r} ${rgb.g} ${rgb.b}`);

        // Generate darker shades (600-900)
        for (let i = 600; i <= 900; i += 100) {
          const factor = (i - 500) / 500; // 0.2 to 0.8
          const darken = Math.round(factor * 100);
          const r = Math.max(0, rgb.r - darken);
          const g = Math.max(0, rgb.g - darken);
          const b = Math.max(0, rgb.b - darken);
          root.style.setProperty(`--color-${colorName}-${i}`, `${r} ${g} ${b}`);
        }
      };

      // Apply primary color (teal)
      generateShades(primaryColor, 'teal');
      
      // Apply secondary color (blue)
      generateShades(secondaryColor, 'blue');
      
      // Apply accent color (amber)
      generateShades(accentColor, 'amber');
      generateShades(accentColor, 'yellow'); // Also apply to yellow for compatibility
    };

    if (siteSettings.length > 0) {
      applyThemeColors();
    }
  }, [siteSettings]);

  return {
    primaryColor: siteSettings.find(s => s.key === 'primary_color')?.value || '#0f766e',
    secondaryColor: siteSettings.find(s => s.key === 'secondary_color')?.value || '#1e40af',
    accentColor: siteSettings.find(s => s.key === 'accent_color')?.value || '#f59e0b'
  };
};