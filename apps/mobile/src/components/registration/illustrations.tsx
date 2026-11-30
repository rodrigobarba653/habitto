import { Circle, Path, Rect, Svg } from "react-native-svg";

function IdentityCard() {
  return (
    <Svg width={230} height={148} viewBox="0 0 230 148">
      <Rect x="1" y="1" width="228" height="146" rx="16" fill="#F7F6F3" stroke="#E4E2DC" />
      <Rect x="16" y="18" width="58" height="72" rx="8" fill="#E7E4DC" />
      <Circle cx="45" cy="44" r="14" fill="#CDB8A2" />
      <Path d="M28 84c4-12 10-16 17-16s13 4 17 16" fill="#CDB8A2" />
      <Rect x="88" y="28" width="112" height="10" rx="5" fill="#D9D6CE" />
      <Rect x="88" y="48" width="86" height="8" rx="4" fill="#E6E3DB" />
      <Rect x="88" y="64" width="70" height="8" rx="4" fill="#E6E3DB" />
      <Rect x="16" y="108" width="198" height="22" rx="6" fill="#0C3D2E" />
      <Rect x="28" y="116" width="46" height="6" rx="3" fill="#D4FB3A" />
    </Svg>
  );
}

export { IdentityCard };
