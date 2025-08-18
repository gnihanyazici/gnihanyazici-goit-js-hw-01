function getElementWidth(content, padding, border) {
  const contentdeger = parseFloat(content);
  const paddingdeger = parseFloat(padding);
  const borderdeger = parseFloat(border);

  const totalWidth = contentdeger + (paddingdeger * 2) + (borderdeger * 2);
  return `${totalWidth}px`;
}
