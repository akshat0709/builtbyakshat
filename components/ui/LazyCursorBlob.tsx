"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Blob = dynamic(() => import("./CursorBlob").then((m) => m.CursorBlob), { ssr: false });

/** Phones never see the cursor follower, so they do not download it or the animation library it needs. */
export function LazyCursorBlob() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const load = () => setShow(true);
    if (window.matchMedia("(pointer: fine)").matches) window.addEventListener("mousemove", load, { once: true });
    return () => window.removeEventListener("mousemove", load);
  }, []);
  return show ? <Blob /> : null;
}
