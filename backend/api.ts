// api/api.ts
// ============================================================
//  Axios configuration for the PHP backend
//
//  FROM THE LECTURE (Slide 3):
//    export const api = axios.create({
//      baseURL: 'https://your-api.com/api',
//      ...
//    });
//
//  This file replaces that — pointing to your local PHP server
// ============================================================

import axios from 'axios';

// ── BASE URL ──────────────────────────────────────────────────
// When testing on a physical Android device via Expo Go,
// you CANNOT use 'localhost' — use your computer's actual
// local network IP address instead.
//
// How to find your IP:
//   Windows → open CMD → type: ipconfig
//   Mac/Linux → open Terminal → type: ifconfig
//
// Example: if your IP is 192.168.1.5, the URL would be:
//   http://192.168.1.5/backend
//
// ⚠️  Make sure your phone and computer are on the SAME WiFi
// ──────────────────────────────────────────────────────────────

const BASE_URL = 'http://192.168.1.5/backend'; // ← change to your IP

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,                             // 10 seconds
  headers: { 'Content-Type': 'application/json' },
});

// ── OPTIONAL: Log every request (helpful for debugging) ──────
api.interceptors.request.use(request => {
  console.log(`[API] ${request.method?.toUpperCase()} ${request.baseURL}${request.url}`);
  return request;
});

// ── OPTIONAL: Log every response ─────────────────────────────
api.interceptors.response.use(
  response => {
    console.log(`[API] ✓ ${response.status} ${response.config.url}`);
    return response;
  },
  error => {
    console.log(`[API] ✗ Error:`, error.response?.data || error.message);
    return Promise.reject(error);
  }
);