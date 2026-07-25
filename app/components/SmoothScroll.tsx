// "use client";
// import ReactLenis from "lenis/react";

// export default function SmoothScroll({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>
//       {children}
//     </ReactLenis>
//   );
// }

"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
