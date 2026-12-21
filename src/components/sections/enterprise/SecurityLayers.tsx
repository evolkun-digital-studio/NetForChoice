"use client";

import { AppWindow, Cloud, Network, Server, ShieldCheck, Bug } from "lucide-react";

const layers = [
  ["Server", Server],
  ["Cloud", Cloud],
  ["Network", Network],
  ["App", AppWindow],
] as const;

export function SecurityLayers() {
  return (
    <svg
      viewBox="0 0 560 440"
      role="img"
      aria-label="Four security layers. A threat is blocked at the network layer before it reaches cloud and server resources."
      className="w-full text-iris"
    >
      <defs>
        <path
          id="plate"
          d="M99 6 Q86 0 99 -6 L243 -67 Q257 -73 271 -67 L415 -6 Q428 0 415 6 L271 67 Q257 73 243 67Z"
        />
        <linearGradient id="surface" x2="0" y2="1">
          <stop stopColor="var(--paper)" />
          <stop offset="1" stopColor="var(--iris-soft)" />
        </linearGradient>
        <linearGradient id="network">
          <stop stopColor="var(--iris-deep)" />
          <stop offset=".65" stopColor="var(--iris)" />
        </linearGradient>
      </defs>
      {layers.map(([label, Icon], i) => {
        const active = label === "Network";
        return (
          <g key={label} transform={`translate(0 ${339 - i * 83})`}>
            <use href="#plate" y="13" fill="var(--iris-deep)" opacity=".05" />
            <use
              href="#plate"
              y="8"
              fill={active ? "var(--iris-deep)" : "var(--iris-soft)"}
              stroke="currentColor"
              strokeOpacity=".25"
            />
            <use
              href="#plate"
              fill={active ? "url(#network)" : "url(#surface)"}
              stroke="currentColor"
              strokeOpacity=".35"
            />
            <path
              d="M117 0 257 59 397 0"
              fill="none"
              stroke={active ? "white" : "currentColor"}
              opacity=".25"
              strokeDasharray="4 4"
            />
            <g transform="translate(257 37) scale(1 .65)" color={active ? "white" : "currentColor"}>
              <Icon x="-18" y="-18" size="36" strokeWidth="1.5" />
            </g>
            <path d="M375 10H437" stroke="currentColor" opacity=".5" />
            <circle cx="375" cy="10" r="4" fill={active ? "white" : "currentColor"} />
            <text
              x="451"
              y="16"
              className="text-[22px] sm:text-lg"
              fontWeight="500"
              fill={active ? "currentColor" : "var(--ink)"}
            >
              {label}
            </text>
          </g>
        );
      })}
      <g className="text-destructive">
        <Bug x="8" y="170" size="26" />
        <path d="M43 183H91" stroke="currentColor" strokeDasharray="4 4" strokeWidth="2" />
        <path d="m85 177 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
      </g>
      <circle cx="123" cy="183" r="28" fill="var(--paper)" stroke="var(--line)" />
      <ShieldCheck x="105" y="165" size="36" strokeWidth="1.5" />
    </svg>
  );
}
