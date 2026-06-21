type FETestOption = {
  name: string;
  percent: number;
};

export type FETestConfig = {
  name: string;
  options: FETestOption[];
  isAddOnPageInit: boolean;
};

export type FETestsInitConfig = FETestConfig[];

export type FETests = {
  [key: string]: string;
};

export type ABSegments = number[];

export type ABTestConfig = {
  name: string;
  isAddOnPageInit: boolean;
};

export type ABTest = {
  name: string;
  group: string;
};

export type ABTests = ABTest[];

type Variant = {
  name: string;
  percent: number;
};

export type VariantList = Variant[];

export type ABTestState = {
  feTests: FETests;
  abSegments: ABSegments;
  isSegmentsLoaded: boolean;
  abTests: ABTests;
};
