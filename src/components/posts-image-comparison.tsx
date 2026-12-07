"use client";

import dynamic from "next/dynamic";

const ReactCompareSlider = dynamic(
  () => import("react-compare-slider").then((mod) => mod.ReactCompareSlider),
  { ssr: false }
);

const ReactCompareSliderImage = dynamic(
  () => import("react-compare-slider").then((mod) => mod.ReactCompareSliderImage),
  { ssr: false }
);

interface ImageComparisonProps {
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: string;
}

function ImageComparisonInner({
  before,
  after,
  beforeAlt = "对比图一",
  afterAlt = "对比图二",
  beforeLabel = "处理前",
  afterLabel = "处理后",
  aspectRatio,
}: ImageComparisonProps) {
  return (
    <div className="not-prose my-8 block aspect-video w-full overflow-hidden rounded-lg" style={{ aspectRatio }}>
        <ReactCompareSlider
        itemOne={
            <div className="relative h-full w-full">
            <ReactCompareSliderImage
                src={`https://j1n9h3.oss-cn-hangzhou.aliyuncs.com/${before}?x-oss-process=style/2webp`}
                alt={beforeAlt}
                className="h-full w-full object-cover"
            />

            <span className="absolute left-4 bottom-4 whitespace-pre-line rounded bg-black/60 px-3 py-1 text-sm text-white">
                {beforeLabel}
            </span>
            </div>
        }
        itemTwo={
            <div className="relative h-full w-full">
            <ReactCompareSliderImage
                src={`https://j1n9h3.oss-cn-hangzhou.aliyuncs.com/${after}?x-oss-process=style/2webp`}
                alt={afterAlt}
                className="h-full w-full object-cover"
            />

            <span className="absolute right-4 bottom-4 whitespace-pre-line rounded bg-black/60 px-3 py-1 text-sm text-white">
                {afterLabel}
            </span>
            </div>
        }
        />
    </div>
  );
}

export function ImageComparison(props: ImageComparisonProps) {
  return <ImageComparisonInner {...props} />;
}
