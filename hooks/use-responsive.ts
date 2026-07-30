import { Breakpoint } from '@/types/breakpoint';
import { useWindowDimensions } from 'react-native';

export function useResponsive() {
    const { width, height } = useWindowDimensions();

    const istablet = width >= 768 && width < 1024;
    const isdesktop = width >= 1024;
    const islandscape = width > height;

    let breakpoint: Breakpoint = 'mobile';
    if (istablet) {
        breakpoint = 'tablet';
    } else if (isdesktop) {
        breakpoint = 'desktop';
    }

    return {
        screenWidth: width,
        screenHeight: height,
        istablet,
        isdesktop,
        islandscape,
        breakpoint
    };
}
