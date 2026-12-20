// Reproduce the original poster's centered lettering in its 1334 × 1888 coordinate space.
export default function FestivalMark() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1334 1888"
      fill="none"
      stroke="white"
    >
      <path
        strokeWidth="8"
        d="M547 740 A140 140 0 1 1 753 610
           C754 685 710 753 653 798 H742 V905 H496 V810
           C572 754 623 703 658 610 H791 V792 H865 V912 H788 V1019 H661 V930"
      />
      <g strokeWidth="6" strokeLinejoin="miter">
        <path d="M473 1102 C474 1084 500 1084 497 1105 C496 1118 480 1138 474 1148 H500
                 M536 1151 V1091 H533 L513 1133 H546 M558 1088 V1151 M585 1088 V1151 M558 1117 H585" />
        <path d="M647 1091 H626 V1151 M626 1119 H645 M662 1088 V1151 M681 1088 V1148 H701
                 M714 1151 V1091 H716 L733 1135 L751 1091 H753 V1151" />
        <path d="M814 1091 H793 V1151 M793 1119 H812 M851 1091 H829 V1148 H851 M829 1119 H849
                 M886 1095 C880 1089 865 1086 864 1102 C862 1116 888 1121 887 1136 C886 1152 870 1151 862 1144
                 M894 1091 H923 M908 1091 V1151" />
      </g>
    </svg>
  );
}
