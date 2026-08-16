// خدمة وهمية لقراءة ملفات JSON حتى يتم بناء الـ Backend
export const api = {
  async get(endpoint) {
    try {
      const response = await fetch(`/mock-data/${endpoint}.json`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      return [];
    }
  },
  // لاحقاً: post, put, delete...
};
