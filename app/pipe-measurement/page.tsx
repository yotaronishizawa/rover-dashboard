"use client";

import { useState } from "react";

// ============ Types ============

interface UpperBox {
  xDistance: string;
  minYDistance: string;
  maxYDistance: string;
}

interface LowerBox {
  height: string;
  xDistance: string;
  minYDistance: string;
  maxYDistance: string;
}

interface SideData {
  upperBox: UpperBox;
  lowerBox: LowerBox;
}

interface FormData {
  robotOriginSide: SideData;
  oppositeSide: SideData;
}

const emptySide = (): SideData => ({
  upperBox: { xDistance: "", minYDistance: "", maxYDistance: "" },
  lowerBox: { height: "", xDistance: "", minYDistance: "", maxYDistance: "" },
});

// ============ SVG / Icon Components ============

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path
      d="M5.5 2H8.5M2 3.5H12M10.5 3.5L10 10.25C9.93 11.25 9.08 12 8.08 12H5.92C4.92 12 4.07 11.25 4 10.25L3.5 3.5"
      stroke="#111928"
      strokeWidth="1.17"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const OrangeDot = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="8"
    height="8"
    viewBox="0 0 8 8"
    fill="none"
  >
    <circle cx="4" cy="4" r="4" fill="#FF9900" />
  </svg>
);

/** Horizontal measurement line with tick marks at both ends */
function HMeasureLine({
  style,
}: {
  style?: React.CSSProperties;
}) {
  return (
    <div className="absolute h-0" style={style}>
      <svg
        className="absolute block"
        style={{ top: -1, left: 0, right: 0, width: "100%", height: 3 }}
        viewBox="0 0 100 3"
        preserveAspectRatio="none"
      >
        <line x1="0.5" y1="1.5" x2="99.5" y2="1.5" stroke="#6B7280" strokeWidth="1" />
        <line x1="0.5" y1="0" x2="0.5" y2="3" stroke="#6B7280" strokeWidth="1" />
        <line x1="99.5" y1="0" x2="99.5" y2="3" stroke="#6B7280" strokeWidth="1" />
      </svg>
    </div>
  );
}

/** Vertical measurement line with tick marks at top and bottom */
function VMeasureLine({
  style,
}: {
  style?: React.CSSProperties;
}) {
  return (
    <div className="absolute w-0 flex items-center justify-center" style={style}>
      <svg
        className="absolute block"
        style={{ left: -10, top: 0, bottom: 0, width: 21, height: "100%" }}
        viewBox="0 0 21 100"
        preserveAspectRatio="none"
      >
        <line x1="10.5" y1="0.5" x2="10.5" y2="99.5" stroke="#6B7280" strokeWidth="1" />
        <line x1="0" y1="0.5" x2="21" y2="0.5" stroke="#6B7280" strokeWidth="1" />
        <line x1="0" y1="99.5" x2="21" y2="99.5" stroke="#6B7280" strokeWidth="1" />
      </svg>
    </div>
  );
}

// ============ Form Sub-components ============

function LabeledInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <div className="relative h-[21px] w-full shrink-0">
        <p className="absolute inset-0 font-normal leading-[20px] text-[14px] text-[#111928] whitespace-pre-wrap">
          {label}
        </p>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-h-[36px] px-3 py-[7.5px] bg-white border border-[#d1d5db] rounded-lg shadow-[0px_1px_2px_rgba(0,0,0,0.05)] text-[14px] text-[#111928] outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );
}

function GroupCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-[#e5e5e5] rounded p-4 flex flex-col gap-5 w-full">
      <p className="font-bold leading-[20px] text-[14px] text-[#111928] whitespace-pre-wrap">
        {title}
      </p>
      <div className="flex flex-col gap-5 w-full">{children}</div>
    </div>
  );
}

function SideFormSection({
  title,
  data,
  onChangeUpperBox,
  onChangeLowerBox,
  onDelete,
  disabled,
}: {
  title: string;
  data: SideData;
  onChangeUpperBox: (field: keyof UpperBox, value: string) => void;
  onChangeLowerBox: (field: keyof LowerBox, value: string) => void;
  onDelete: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="bg-white border border-[#e5e5e5] rounded p-4 flex flex-col gap-6 w-[438px]">
      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <div className="flex-1 min-w-0">
          <p className="font-bold leading-[24px] text-[16px] text-[#111928] whitespace-pre-wrap">
            {title}
          </p>
        </div>
        <button
          onClick={onDelete}
          className={`flex items-center gap-1.5 h-8 px-3 rounded-lg text-[14px] font-medium text-[#111928] transition-opacity ${
            disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
          }`}
          disabled={disabled}
        >
          <TrashIcon />
          削除
        </button>
      </div>

      {/* 上ボックス */}
      <GroupCard title="上ボックス">
        <LabeledInput
          label="上ボックスX距離"
          value={data.upperBox.xDistance}
          onChange={(v) => onChangeUpperBox("xDistance", v)}
        />
        <LabeledInput
          label="上ボックス最小Y距離"
          value={data.upperBox.minYDistance}
          onChange={(v) => onChangeUpperBox("minYDistance", v)}
        />
        <LabeledInput
          label="上ボックス最大Y距離"
          value={data.upperBox.maxYDistance}
          onChange={(v) => onChangeUpperBox("maxYDistance", v)}
        />
      </GroupCard>

      {/* 下ボックス */}
      <GroupCard title="下ボックス">
        <LabeledInput
          label="下ボックス高"
          value={data.lowerBox.height}
          onChange={(v) => onChangeLowerBox("height", v)}
        />
        <LabeledInput
          label="下ボックスX距離"
          value={data.lowerBox.xDistance}
          onChange={(v) => onChangeLowerBox("xDistance", v)}
        />
        <LabeledInput
          label="下ボックス最小Y距離"
          value={data.lowerBox.minYDistance}
          onChange={(v) => onChangeLowerBox("minYDistance", v)}
        />
        <LabeledInput
          label="下ボックス最大Y距離"
          value={data.lowerBox.maxYDistance}
          onChange={(v) => onChangeLowerBox("maxYDistance", v)}
        />
      </GroupCard>
    </div>
  );
}

// ============ Visualization Components ============

/** Axis direction label */
function AxisTag({
  symbol,
  dir,
  color,
}: {
  symbol: string;
  dir: string;
  color: string;
}) {
  return (
    <span className="flex items-center gap-0.5 font-bold text-[16px] leading-[24px]" style={{ color }}>
      <span>{symbol}</span>
      <span>{dir}</span>
    </span>
  );
}

/**
 * Pipe front-view diagram.
 * ssOnLeft: if true, SS (blue) area is on the left and DS (orange) on the right.
 */
function PipeFrontView({
  xAxisSymbol,
  xAxisDir,
  xColor,
  yAxisSymbol,
  yAxisDir,
  yColor,
  ssOnLeft,
}: {
  xAxisSymbol: string;
  xAxisDir: string;
  xColor: string;
  yAxisSymbol: string;
  yAxisDir: string;
  yColor: string;
  ssOnLeft: boolean;
}) {
  // Scaled-down from original Figma (scale ~0.72)
  const pipeBodyW = 29;   // orig 40
  const pipeBodyH = 231;  // orig 321
  const pipeBaseW = 55;   // orig 76
  const pipeBaseH = 53;   // orig 74
  const ssW = 101;         // orig 140
  const dsW = 97;          // orig 135
  const boxH = 248;        // orig 344
  const boxTop = 37;       // orig 51
  const gapBetween = 14;   // gap between SS/DS and pipe (approx)

  // Layout x positions
  // ssOnLeft:  [SS] [pipe] [DS]
  // !ssOnLeft: [DS] [pipe] [SS]
  const leftAreaW = ssOnLeft ? ssW : dsW;
  const pipeLeft = leftAreaW + gapBetween;
  const pipeBodyLeft = pipeLeft + (pipeBaseW - pipeBodyW) / 2;
  const rightAreaLeft = pipeLeft + pipeBaseW + gapBetween;
  const totalW = rightAreaLeft + (ssOnLeft ? dsW : ssW);
  const totalH = pipeBodyH + pipeBaseH + boxTop;

  const ssLeft = ssOnLeft ? 0 : rightAreaLeft;
  const dsLeft = ssOnLeft ? rightAreaLeft : 0;

  // Measurement dot position (center-bottom of pipe base)
  const dotLeft = pipeLeft + pipeBaseW / 2 - 4;
  const dotTop = totalH - pipeBaseH - 4;

  return (
    <div className="flex flex-col gap-[21px] shrink-0">
      {/* Axis labels */}
      <div className="flex items-center gap-[13px]">
        <AxisTag symbol={xAxisSymbol} dir={xAxisDir} color={xColor} />
        <AxisTag symbol={yAxisSymbol} dir={yAxisDir} color={yColor} />
        <AxisTag symbol="↑" dir="+Z" color="#4159f8" />
      </div>

      {/* Diagram */}
      <div className="flex flex-col gap-4">
        <div
          className="relative inline-grid place-items-start leading-none"
          style={{
            width: totalW,
            height: totalH,
            gridTemplateColumns: "max-content",
            gridTemplateRows: "max-content",
          }}
        >
          {/* SS area */}
          <div
            className="absolute border border-dashed border-[#9ca3af] rounded-sm"
            style={{
              left: ssLeft,
              top: boxTop,
              width: ssW,
              height: boxH,
              backgroundColor: "rgba(214,221,232,0.5)",
            }}
          />
          {/* SS label */}
          <p
            className="absolute font-bold text-[14px] text-[#773710] text-center leading-[20px]"
            style={{
              left: ssLeft + ssW / 2 - 10,
              top: boxTop + boxH / 2 - 10,
              width: 20,
              height: 20,
            }}
          >
            SS
          </p>

          {/* DS area */}
          <div
            className="absolute border border-dashed border-[#9ca3af] rounded-sm"
            style={{
              left: dsLeft,
              top: boxTop,
              width: dsW,
              height: boxH,
              backgroundColor: "rgba(253,221,183,0.5)",
            }}
          />
          {/* DS label */}
          <p
            className="absolute font-bold text-[14px] text-black text-center leading-[20px]"
            style={{
              left: dsLeft + dsW / 2 - 10,
              top: boxTop + boxH / 2 - 10,
              width: 20,
              height: 20,
            }}
          >
            DS
          </p>

          {/* Pipe body (upper tall part) */}
          <div
            className="absolute bg-[#858585]"
            style={{
              left: pipeBodyLeft,
              top: 0,
              width: pipeBodyW,
              height: pipeBodyH,
            }}
          />
          {/* Pipe base (lower wide part) */}
          <div
            className="absolute bg-[#5c5c5c]"
            style={{
              left: pipeLeft,
              top: pipeBodyH,
              width: pipeBaseW,
              height: pipeBaseH,
            }}
          />

          {/* Orange dot marker */}
          <OrangeDot
            className="absolute"
            style={{ left: dotLeft, top: dotTop } as React.CSSProperties}
          />

          {/* Horizontal measurement line (bottom) */}
          <HMeasureLine
            style={{
              left: 0,
              top: totalH - pipeBaseH / 2,
              width: totalW - (ssOnLeft ? dsW - gapBetween : ssW - gapBetween) / 2,
            }}
          />
          {/* Short measurement line (right extension) */}
          <HMeasureLine
            style={{
              left: rightAreaLeft + (ssOnLeft ? dsW : ssW),
              top: totalH - pipeBaseH / 2,
              width: 44,
            }}
          />

          {/* Vertical measurement line (side) */}
          <VMeasureLine
            style={{
              left: ssOnLeft ? -16 : totalW + 6,
              top: boxTop,
              height: boxH,
            }}
          />
        </div>
      </div>
    </div>
  );
}

/** Pipe side-view diagram */
function PipeSideView({
  xAxisSymbol,
  xAxisDir,
  xColor,
  yAxisSymbol,
  yAxisDir,
  yColor,
}: {
  xAxisSymbol: string;
  xAxisDir: string;
  xColor: string;
  yAxisSymbol: string;
  yAxisDir: string;
  yColor: string;
}) {
  const pipeBodyW = 11;
  const pipeBodyH = 231;
  const pipeBaseW = 22;
  const pipeBaseH = 53;
  const wallW = 9;
  const wallH = pipeBodyH + pipeBaseH;

  return (
    <div className="flex flex-col gap-[21px] shrink-0">
      {/* Axis labels */}
      <div className="flex items-center gap-[13px]">
        <AxisTag symbol={xAxisSymbol} dir={xAxisDir} color={xColor} />
        <AxisTag symbol={yAxisSymbol} dir={yAxisDir} color={yColor} />
        <AxisTag symbol="↑" dir="+Z" color="#4159f8" />
      </div>

      {/* Side diagram */}
      <div
        className="relative inline-grid place-items-start leading-none"
        style={{
          width: pipeBaseW + wallW,
          height: wallH,
          gridTemplateColumns: "max-content",
          gridTemplateRows: "max-content",
        }}
      >
        {/* Wall / background bar */}
        <div
          className="absolute bg-[#e4e4e7]"
          style={{ left: pipeBaseW, top: 0, width: wallW, height: wallH }}
        />
        {/* Pipe body */}
        <div
          className="absolute bg-[#858585]"
          style={{
            left: (pipeBaseW - pipeBodyW) / 2,
            top: 0,
            width: pipeBodyW,
            height: pipeBodyH,
          }}
        />
        {/* Pipe base */}
        <div
          className="absolute bg-[#5c5c5c]"
          style={{ left: 0, top: pipeBodyH, width: pipeBaseW, height: pipeBaseH }}
        />
      </div>
    </div>
  );
}

/** One visualization section (ロボット原点側 or 反対側) */
function VisualizationSection({
  title,
  frontProps,
  sideProps,
}: {
  title: string;
  frontProps: React.ComponentProps<typeof PipeFrontView>;
  sideProps: React.ComponentProps<typeof PipeSideView>;
}) {
  return (
    <div className="border border-[#e5e5e5] rounded p-4 flex flex-col gap-4 w-full relative">
      <p className="font-bold leading-[20px] text-[14px] text-black">{title}</p>
      <div className="flex gap-12 items-start">
        <PipeFrontView {...frontProps} />
        {/* Divider */}
        <div className="self-stretch w-px bg-[#d1d5db]" />
        <PipeSideView {...sideProps} />
      </div>
    </div>
  );
}

// ============ Main Page ============

export default function PipeMeasurementPage() {
  const [formData, setFormData] = useState<FormData>({
    robotOriginSide: emptySide(),
    oppositeSide: emptySide(),
  });

  const updateUpperBox =
    (side: keyof FormData) =>
    (field: keyof UpperBox, value: string) => {
      setFormData((prev) => ({
        ...prev,
        [side]: {
          ...prev[side],
          upperBox: { ...prev[side].upperBox, [field]: value },
        },
      }));
    };

  const updateLowerBox =
    (side: keyof FormData) =>
    (field: keyof LowerBox, value: string) => {
      setFormData((prev) => ({
        ...prev,
        [side]: {
          ...prev[side],
          lowerBox: { ...prev[side].lowerBox, [field]: value },
        },
      }));
    };

  const handleDelete = (side: keyof FormData) => {
    setFormData((prev) => ({ ...prev, [side]: emptySide() }));
  };

  return (
    <div className="bg-[#f9fafc] flex items-start min-h-screen w-full pr-4">
      {/* Left sidebar accent bar */}
      <div className="bg-[#d9d9d9] self-stretch shrink-0 w-10" />

      {/* Form panel */}
      <div className="flex items-start p-4 self-stretch shrink-0">
        <div className="bg-white border border-[#e5e5e5] rounded p-4 flex flex-col gap-[10px] items-center w-[470px]">
          {/* Title */}
          <div className="flex flex-col gap-1 w-[406px] shrink-0">
            <p className="font-bold leading-[28px] text-[20px] text-[#111928]">
              パイプ
            </p>
            <p className="font-normal leading-[16px] text-[12px] text-[#6b7280]">
              2パイプ
            </p>
          </div>

          {/* ロボット原点側 */}
          <SideFormSection
            title="ロボット原点側"
            data={formData.robotOriginSide}
            onChangeUpperBox={updateUpperBox("robotOriginSide")}
            onChangeLowerBox={updateLowerBox("robotOriginSide")}
            onDelete={() => handleDelete("robotOriginSide")}
            disabled
          />

          {/* 反対側 */}
          <SideFormSection
            title="反対側"
            data={formData.oppositeSide}
            onChangeUpperBox={updateUpperBox("oppositeSide")}
            onChangeLowerBox={updateLowerBox("oppositeSide")}
            onDelete={() => handleDelete("oppositeSide")}
            disabled
          />
        </div>
      </div>

      {/* Right visualization panel */}
      <div className="flex flex-1 min-w-0 py-4">
        <div className="bg-white border border-[#e5e5e5] rounded-lg flex-1 min-w-0 overflow-hidden p-8 flex flex-col gap-[21px]">
          <p className="font-bold leading-[28px] text-[20px] text-black">
            パイプ
          </p>

          <div className="flex flex-col gap-8 w-full">
            {/* ロボット原点側 visualization */}
            <VisualizationSection
              title="ロボット原点側"
              frontProps={{
                xAxisSymbol: "×",
                xAxisDir: "-X",
                xColor: "#e11f21",
                yAxisSymbol: "→",
                yAxisDir: "+Y",
                yColor: "#00a442",
                ssOnLeft: true,
              }}
              sideProps={{
                xAxisSymbol: "→",
                xAxisDir: "+X",
                xColor: "#e11f21",
                yAxisSymbol: "×",
                yAxisDir: "+Y",
                yColor: "#00a442",
              }}
            />

            {/* 反対側 visualization */}
            <VisualizationSection
              title="反対側"
              frontProps={{
                xAxisSymbol: "×",
                xAxisDir: "+X",
                xColor: "#e11f21",
                yAxisSymbol: "←",
                yAxisDir: "+Y",
                yColor: "#00a442",
                ssOnLeft: false,
              }}
              sideProps={{
                xAxisSymbol: "←",
                xAxisDir: "-X",
                xColor: "#e11f21",
                yAxisSymbol: "×",
                yAxisDir: "+Y",
                yColor: "#00a442",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
