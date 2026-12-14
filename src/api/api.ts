const api = {
  // 位置转经纬度
  location: {
    url: 'https://geocoding-api.open-meteo.com/v1/search',
    method: 'GET',
  },

  // 通过位置获得天气
  weather: {
    url: 'https://api.open-meteo.com/v1/forecast',
    method: 'GET',
  },
};

export default api;
