export const getProductStatus = (quantity) => {
  if (quantity === 0) return 'Hết hàng';
  if (quantity <= 10) return 'Sắp hết';
  return 'Còn hàng';
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'Còn hàng': return 'green';
    case 'Sắp hết': return 'orange';
    case 'Hết hàng': return 'red';
    default: return 'blue';
  }
};
