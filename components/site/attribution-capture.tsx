"use client";
import { useEffect } from "react";
import { sessionSource } from "@/lib/demo-attribution";
export function AttributionCapture() {
  useEffect(() => {
    sessionSource();
  }, []);
  return null;
}
