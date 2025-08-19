function getElementWidth(content, padding, border) {
  const contentdeger = parseFloat(content);
  const paddingdeger = parseFloat(padding);
  const borderdeger = parseFloat(border);

  const totalWidth = contentdeger + (paddingdeger * 2) + (borderdeger * 2);
  return `${totalWidth}px`;
}
console.log(getElementWidth("50px", "8px", "4px")); // 74
console.log(getElementWidth("60px", "12px", "8.5px")); // 101
console.log(getElementWidth("200px", "0px", "0px")); // 200
