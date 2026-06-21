import { memo, ReactElement } from 'react';
import clsx from 'clsx';

type Point = {
  x: number;
  y: number;
};

const toRad = (deg: number) => {
  return (deg * Math.PI) / 180;
};

const getPointFromDistanceAndAngle = (
  startPoint: Point,
  distance: number,
  angle = 0
): Point => ({
  x: startPoint.x + distance * Math.cos(toRad(angle)),
  y: startPoint.y + distance * Math.sin(toRad(angle))
});

const getCenterRoundingPoints = (
  centerPoint: Point,
  roundingRadius: number,
  sectorAngle: number
) => {
  const bissectrice = sectorAngle / 2;
  const distanceFromCenterToRoundingSide =
    roundingRadius / Math.tan(toRad(bissectrice));

  return [
    getPointFromDistanceAndAngle(
      centerPoint,
      distanceFromCenterToRoundingSide,
      bissectrice
    ),
    getPointFromDistanceAndAngle(
      centerPoint,
      distanceFromCenterToRoundingSide,
      -bissectrice
    )
  ];
};

const getLineToArcRoundingPoints = (
  centerPoint: Point,
  roundingRadius: number,
  radius: number,
  lineAngle: number,
  roundingDirection: 'left' | 'right' = 'right',
  reverse = false
) => {
  const distanceFromCenterToRoundingCenter = radius - roundingRadius;
  const centerRoundingAngle =
    Math.atan(roundingRadius / distanceFromCenterToRoundingCenter) *
    (180 / Math.PI);

  const point1 = getPointFromDistanceAndAngle(
    centerPoint,
    distanceFromCenterToRoundingCenter,
    lineAngle
  );
  const point2 = getPointFromDistanceAndAngle(
    centerPoint,
    radius,
    lineAngle +
      (roundingDirection === 'right'
        ? centerRoundingAngle
        : -centerRoundingAngle)
  );

  return reverse ? [point2, point1] : [point1, point2];
};

export const CircleSector = memo(
  ({
    radius,
    angle,
    strokeWidth = 0,
    stroke,
    centerRoundingRadius = 0,
    cornerRadius = 0,
    children = null,
    fill,
    className
  }: {
    radius: number;
    angle: number;
    strokeWidth?: number;
    stroke?: string;
    centerRoundingRadius?: number;
    cornerRadius?: number;
    children?: ReactElement | null;
    fill?: string;
    className?: string;
  }) => {
    const height = 2 * radius * Math.sin(toRad(angle) / 2); // chord of a sector
    const width = radius + strokeWidth;
    const p1 = { x: 0, y: height / 2 };

    const centerRoundingPoints = getCenterRoundingPoints(
      p1,
      centerRoundingRadius,
      angle
    );
    const roinding1Points = getLineToArcRoundingPoints(
      p1,
      cornerRadius,
      radius,
      -angle / 2
    );
    const roinding2Points = getLineToArcRoundingPoints(
      p1,
      cornerRadius,
      radius,
      angle / 2,
      'left',
      true
    );

    const path = `
    M ${centerRoundingPoints[0].x} ${centerRoundingPoints[0].y}
    A ${centerRoundingRadius} ${centerRoundingRadius} 0 0 1 ${centerRoundingPoints[1].x} ${centerRoundingPoints[1].y}
    L ${roinding1Points[0].x} ${roinding1Points[0].y}
    A ${cornerRadius} ${cornerRadius} 0 0 1 ${roinding1Points[1].x} ${roinding1Points[1].y}
    A ${radius} ${radius} 0 0 1 ${roinding2Points[0].x} ${roinding2Points[0].y}
    A ${cornerRadius} ${cornerRadius} 0 0 1 ${roinding2Points[1].x} ${roinding2Points[1].y}
    L ${centerRoundingPoints[0].x} ${centerRoundingPoints[0].y}
    Z`;

    return (
      <svg
        height={height}
        width={width}
        viewBox={`${-strokeWidth} ${-strokeWidth} ${width + strokeWidth * 2} ${height + strokeWidth * 2}`}
        className={clsx(className)}
      >
        {children}
        <path d={path} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
      </svg>
    );
  }
);
