import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { FlavorWheel } from "./components/FlavorWheel/FlavorWheel";
import { ChipBar } from "./components/ChipBar/ChipBar";
import { BottomSheet } from "./components/Detail/BottomSheet";
import { SidePanel } from "./components/Detail/SidePanel";
import { BP_DESKTOP } from "./utils/constants";
import "./App.css";

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= BP_DESKTOP
  );

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${BP_DESKTOP}px)`);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isDesktop;
}

function App() {
  const isDesktop = useIsDesktop();

  return (
    <div className="app">
      <Header />

      <div className="app-body">
        <div className="app-layout">
          <div className="wheel-area">
            <FlavorWheel />
          </div>
          {isDesktop && <SidePanel />}
        </div>

        {!isDesktop && <ChipBar />}
      </div>

      {!isDesktop && <BottomSheet />}
    </div>
  );
}

export default App;
