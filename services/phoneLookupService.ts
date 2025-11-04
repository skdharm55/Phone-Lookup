
import type { ApiResponse } from '../types';

const BASE_URL = 'https://shaurya-num-2-info.vercel.app/api';

const proxies: ((n: string) => string)[] = [
  n => `https://corsproxy.io/?${encodeURIComponent(`${BASE_URL}?number=${n}`)}`,
  n => `https://thingproxy.freeboard.io/fetch/${BASE_URL}?number=${n}`,
  n => `https://api.allorigins.win/raw?url=${encodeURIComponent(`${BASE_URL}?number=${n}`)}`
];

export const lookupPhoneNumber = async (number: string): Promise<ApiResponse> => {
  const encodedNumber = encodeURIComponent(number);

  for (const proxy of proxies) {
    const url = proxy(encodedNumber);
    try {
      const response = await fetch(url, {
        headers: {
          'Accept': 'application/json'
        }
      });
      if (response.ok) {
        const data: ApiResponse = await response.json();
        return data;
      }
    } catch (error) {
      console.warn(`Proxy failed: ${url}`, error);
    }
  }

  throw new Error("All proxies failed or the API is unreachable. Please try again later.");
};
