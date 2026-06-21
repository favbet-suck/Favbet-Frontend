const sumSize = (result, { size }) => result + size;

const isOverSize = (files, maxSize) => files.reduce(sumSize, 0) > maxSize;

export default isOverSize;
