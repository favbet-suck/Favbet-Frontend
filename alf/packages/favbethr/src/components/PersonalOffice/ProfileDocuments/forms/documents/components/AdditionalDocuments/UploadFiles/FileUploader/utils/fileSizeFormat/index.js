const UNITS = ['B', 'kB', 'MB'];

const fileSizeFormat = (size) => {
  const unitsIndex = Math.floor(Math.log(size) / Math.log(1000));
  const convertedValue = size / Math.floor(1000 ** unitsIndex);

  return `${convertedValue} ${UNITS[unitsIndex]}`;
};

export default fileSizeFormat;
