/** @jsxImportSource nativewind */
import { Circle, Path, Svg } from "react-native-svg";

type IconName =
  | "chevron-back"
  | "calendar"
  | "chart"
  | "chat"
  | "eye"
  | "eye-off"
  | "mail"
  | "shield"
  | "card"
  | "book"
  | "car"
  | "person"
  | "check"
  | "check-circle"
  | "circle"
  | "bell"
  | "refresh"
  | "building"
  | "people"
  | "help"
  | "logout"
  | "chevron-forward"
  | "home"
  | "search"
  | "clock"
  | "hourglass"
  | "camera"
  | "close"
  | "grid"
  | "info";

type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
};

function Icon({ name, size = 24, color = "#0C3D2E" }: IconProps) {
  const stroke = {
    fill: "none" as const,
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {name === "chevron-back" ? <Path d="M14.5 5.5L8 12l6.5 6.5" {...stroke} /> : null}
      {name === "calendar" ? (
        <>
          <Path d="M5 6.5h14v12.5H5z" {...stroke} />
          <Path d="M5 10.5h14M8.5 4.5v3M15.5 4.5v3" {...stroke} />
        </>
      ) : null}
      {name === "chart" ? (
        <>
          <Path d="M5 19V11M10 19V7M15 19v-5M20 19V5" {...stroke} />
        </>
      ) : null}
      {name === "chat" ? <Path d="M6 16.5l-1.5 3.5 4-1.8A8 8 0 1 0 6 16.5z" {...stroke} /> : null}
      {name === "eye" ? (
        <>
          <Path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z" {...stroke} />
          <Circle cx="12" cy="12" r="2.4" {...stroke} />
        </>
      ) : null}
      {name === "eye-off" ? (
        <>
          <Path d="M4 5.5l16 13" {...stroke} />
          <Path d="M9.2 9.4A7.8 7.8 0 0 0 2.5 12S6 17.5 12 17.5c1.2 0 2.3-.2 3.3-.6M10.2 6.8A8.2 8.2 0 0 1 12 6.5c6 0 9.5 5.5 9.5 5.5a14 14 0 0 1-3.1 3.3" {...stroke} />
        </>
      ) : null}
      {name === "mail" ? (
        <>
          <Path d="M4 7.5h16v10H4z" {...stroke} />
          <Path d="M4 8l8 6 8-6" {...stroke} />
        </>
      ) : null}
      {name === "shield" ? (
        <>
          <Path d="M12 3.5l7 2.5v5.4c0 4.2-2.8 7.2-7 8.6-4.2-1.4-7-4.4-7-8.6V6z" {...stroke} />
          <Path d="M8.8 12.1l2.2 2.2 4.2-4.4" {...stroke} />
        </>
      ) : null}
      {name === "card" ? (
        <>
          <Path d="M4 7.5h16v9.5H4z" {...stroke} />
          <Path d="M4 11h16" {...stroke} />
        </>
      ) : null}
      {name === "book" ? <Path d="M6 5.5h9.5A2.5 2.5 0 0 1 18 8v10.5H8.5A2.5 2.5 0 0 0 6 16V5.5z" {...stroke} /> : null}
      {name === "car" ? (
        <>
          <Path d="M5 15.5l1.2-4.2A2 2 0 0 1 8.1 9.8h7.8a2 2 0 0 1 1.9 1.5l1.2 4.2" {...stroke} />
          <Path d="M4.5 15.5h15v3h-15z" {...stroke} />
          <Circle cx="8" cy="16.8" r="0.8" fill={color} />
          <Circle cx="16" cy="16.8" r="0.8" fill={color} />
        </>
      ) : null}
      {name === "person" ? (
        <>
          <Circle cx="12" cy="8" r="3.1" fill={color} />
          <Path d="M5.2 19.2c.9-3.5 3.2-5.2 6.8-5.2s5.9 1.7 6.8 5.2" fill={color} />
        </>
      ) : null}
      {name === "check" ? <Path d="M5.5 12.5l4.2 4.2 8.8-9.2" {...stroke} /> : null}
      {name === "check-circle" ? (
        <>
          <Circle cx="12" cy="12" r="8" fill={color} />
          <Path d="M8.2 12.2l2.5 2.5 5-5.2" stroke="#F7F6F3" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : null}
      {name === "circle" ? <Circle cx="12" cy="12" r="8" {...stroke} /> : null}
      {name === "bell" ? (
        <>
          <Path d="M6.2 16.2h11.6l-1.1-1.8V10.4a4.7 4.7 0 0 0-9.4 0v4z" {...stroke} />
          <Path d="M10 16.4a2 2 0 0 0 4 0" {...stroke} />
        </>
      ) : null}
      {name === "refresh" ? (
        <>
          <Path d="M19 12a7 7 0 1 1-2.1-5" {...stroke} />
          <Path d="M19 4.2V8.8h-4.6" {...stroke} />
        </>
      ) : null}
      {name === "building" ? (
        <>
          <Path d="M4.5 20V6.2h8.2V20" {...stroke} />
          <Path d="M12.7 20V9.6H19.5V20" {...stroke} />
          <Path d="M7.2 9.4h2.2M7.2 12.8h2.2M15 12.8h2.2M15 16h2.2" {...stroke} />
        </>
      ) : null}
      {name === "people" ? (
        <>
          <Circle cx="9" cy="8.6" r="2.3" {...stroke} />
          <Circle cx="16" cy="9.4" r="1.8" {...stroke} />
          <Path d="M4.4 18.4c.7-2.6 2.4-3.8 4.6-3.8s3.9 1.2 4.6 3.8" {...stroke} />
          <Path d="M13.4 14.8c1.5-.2 3 .3 4 1.6.5.7.9 1.5 1.1 2" {...stroke} />
        </>
      ) : null}
      {name === "help" ? (
        <>
          <Circle cx="12" cy="12" r="8" {...stroke} />
          <Path d="M9.4 9.6a2.6 2.6 0 1 1 3.3 2.5c-.8.4-1.3 1-1.3 1.8" {...stroke} />
          <Circle cx="11.4" cy="16.6" r="0.7" fill={color} />
        </>
      ) : null}
      {name === "logout" ? (
        <>
          <Path d="M10 5.2H6.2v13.6H10" {...stroke} />
          <Path d="M10.2 12h8" {...stroke} />
          <Path d="M15.2 8.4L18.8 12l-3.6 3.6" {...stroke} />
        </>
      ) : null}
      {name === "chevron-forward" ? <Path d="M9.5 5.5L16 12l-6.5 6.5" {...stroke} /> : null}
      {name === "home" ? (
        <>
          <Path d="M4.5 11L12 4.5 19.5 11" {...stroke} />
          <Path d="M6.5 9.8V19.5h11V9.8M10 19.5v-5h4v5" {...stroke} />
        </>
      ) : null}
      {name === "search" ? (
        <>
          <Circle cx="11" cy="11" r="6" {...stroke} />
          <Path d="M15.5 15.5L20 20" {...stroke} />
        </>
      ) : null}
      {name === "clock" ? (
        <>
          <Circle cx="12" cy="12" r="8" {...stroke} />
          <Path d="M12 7.5V12l3 2" {...stroke} />
        </>
      ) : null}
      {name === "hourglass" ? (
        <>
          <Path d="M6.5 4.5h11M6.5 19.5h11" {...stroke} />
          <Path d="M7.5 4.5v2.2c0 2.2 1.8 3.5 4.5 5.3 2.7-1.8 4.5-3.1 4.5-5.3V4.5" {...stroke} />
          <Path d="M7.5 19.5v-2.2c0-2.2 1.8-3.5 4.5-5.3 2.7 1.8 4.5 3.1 4.5 5.3v2.2" {...stroke} />
        </>
      ) : null}
      {name === "camera" ? (
        <>
          <Path d="M4 8.5h3.2l1.5-2h6.6l1.5 2H20v10H4z" {...stroke} />
          <Circle cx="12" cy="13.3" r="3" {...stroke} />
        </>
      ) : null}
      {name === "close" ? <Path d="M6.5 6.5l11 11M17.5 6.5l-11 11" {...stroke} /> : null}
      {name === "grid" ? (
        <>
          <Path d="M5 5h5.5v5.5H5zM13.5 5H19v5.5h-5.5zM5 13.5h5.5V19H5zM13.5 13.5H19V19h-5.5z" {...stroke} />
        </>
      ) : null}
      {name === "info" ? (
        <>
          <Circle cx="12" cy="12" r="8" {...stroke} />
          <Path d="M12 11v5" {...stroke} />
          <Circle cx="12" cy="8.2" r="0.7" fill={color} />
        </>
      ) : null}
    </Svg>
  );
}

export { Icon };
export type { IconName };
