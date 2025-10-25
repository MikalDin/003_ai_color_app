
const generateColorScheme = () => {
  const schemes = [
    ['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51'],
    ['#03045e', '#023e8a', '#0077b6', '#0096c7', '#00b4d8'],
    ['#ffbe0b', '#fb5607', '#ff006e', '#8338ec', '#3a86ff'],
    ['#d9ed92', '#b5e48c', '#99d98c', '#76c893', '#52b69a'],
    ['#590d22', '#800f2f', '#a4133c', '#c9184a', '#ff4d6d'],
    ['#f72585', '#b5179e', '#7209b7', '#560bad', '#480ca8'],
    ['#012a4a', '#013a63', '#01497c', '#014f86', '#2a6f97'],
    ['#7400b8', '#6930c3', '#5e60ce', '#5390d9', '#4ea8de']
  ];
  return schemes[Math.floor(Math.random() * schemes.length)];
};
