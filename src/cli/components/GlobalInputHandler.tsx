import React, { useState } from "react";
import { useInput } from "ink";
import { HelpOverlay } from "./HelpOverlay.js";

interface GlobalInputHandlerProps {
  onExit: () => void;
  activePanel: string;
  navigatePanel: (direction: "left" | "right") => void;
  onShowForm: () => void;
  workspace: string;
  children: React.ReactNode;
}

export const GlobalInputHandler: React.FC<GlobalInputHandlerProps> = ({
  onExit,
  activePanel,
  navigatePanel,
  onShowForm,
  workspace,
  children,
}) => {
  const [showHelp, setShowHelp] = useState(false);

  useInput((input, key) => {
    if (input === "q" && key.ctrl) {
      onExit();
      return;
    }

    if (key.leftArrow) {
      navigatePanel("left");
      return;
    }

    if (key.rightArrow) {
      navigatePanel("right");
      return;
    }

    if (input === "n" && key.ctrl && workspace === "companies") {
      onShowForm();
      return;
    }

    if (input === "?") {
      setShowHelp((prev) => !prev);
      return;
    }

    if (key.escape && showHelp) {
      setShowHelp(false);
      return;
    }
  });

  return (
    <>
      {showHelp && <HelpOverlay onClose={() => setShowHelp(false)} />}
      {children}
    </>
  );
};
