const fileSizeFormat = (size) => {
  const UNITS = ['B', 'kB', 'MB'];
  const PORTION = 1024;

  const ratio = Math.floor(Math.log(size) / Math.log(PORTION));
  const unit = UNITS[ratio];
  const convertedSize = (size / PORTION ** ratio).toFixed(2) * 1;

  return `${convertedSize} ${unit}`;
};

export default fileSizeFormat;
