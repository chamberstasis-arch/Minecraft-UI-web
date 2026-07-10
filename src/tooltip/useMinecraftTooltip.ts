import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
} from "react";
import { minecraftGui } from "../core/tokens";

export function useMinecraftTooltip<TElement extends HTMLElement>() {
  const [open, setOpen] = useState(false);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  const id = useId();
  const anchorRef = useRef<TElement | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const isFocusedRef = useRef(false);
  const isHoveredRef = useRef(false);

  const cancelOpen = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }, []);

  const refreshAnchorRect = useCallback((element: TElement) => {
    anchorRef.current = element;
    setAnchorRect(element.getBoundingClientRect());
  }, []);

  const show = useCallback(
    (element: TElement, delayed: boolean) => {
      cancelOpen();
      refreshAnchorRect(element);

      if (delayed) {
        openTimerRef.current = window.setTimeout(() => {
          openTimerRef.current = null;
          setOpen(true);
        }, minecraftGui.tooltip.hoverDelay);
        return;
      }

      setOpen(true);
    },
    [cancelOpen, refreshAnchorRect],
  );

  const hide = useCallback(() => {
    cancelOpen();
    setOpen(false);
  }, [cancelOpen]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const refresh = () => {
      if (anchorRef.current) {
        setAnchorRect(anchorRef.current.getBoundingClientRect());
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        hide();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", refresh);
    window.addEventListener("scroll", refresh, true);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("scroll", refresh, true);
    };
  }, [hide, open]);

  useEffect(() => cancelOpen, [cancelOpen]);

  const handleFocus = (event: FocusEvent<TElement>) => {
    isFocusedRef.current = true;
    show(event.currentTarget, false);
  };

  const handleBlur = () => {
    isFocusedRef.current = false;

    if (!isHoveredRef.current) {
      hide();
    }
  };

  const handleMouseEnter = (event: MouseEvent<TElement>) => {
    isHoveredRef.current = true;
    show(event.currentTarget, !isFocusedRef.current);
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;

    if (!isFocusedRef.current) {
      hide();
    }
  };

  return {
    id,
    open,
    anchorRect,
    triggerProps: {
      "aria-describedby": open ? id : undefined,
      onBlur: handleBlur,
      onFocus: handleFocus,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
    },
  };
}
