# Scrappa Node.js Client - Production Version

A production-ready Node.js client for the Scrappa API, focusing on Google Maps advanced search functionality.

## 🚀 Features

- ✅ **Google Maps Advanced Search** - Search for places with advanced parameters
- ✅ **TypeScript Support** - Full type definitions and IntelliSense
- ✅ **Comprehensive Error Handling** - Specific exceptions for different error types
- ✅ **Configurable Settings** - Customizable timeout, headers, and base URL
- ✅ **Clean API Design** - Simple, intuitive interface
- ✅ **Production Ready** - Robust error handling and validation

## 📦 Installation

```bash
npm install axios
npm install -D typescript @types/node ts-node
```

## 🏃‍♂️ Quick Start

### TypeScript

```typescript
import { ScrappaClient } from './src/ScrappaClient';

const scrappa = new ScrappaClient({
  apiKey: 'your_api_key_here'
});

// Search for restaurants in Manila
const results = await scrappa.maps.advancedSearch('restaurants in Manila', {
  zoom: 5,
  lat: 14.5995,
  lon: 120.9842,
  limit: 10
});

console.log(`Found ${results.results.items.length} restaurants`);
```

### JavaScript

```javascript
const { ScrappaClient } = require('./dist/index.js');

const scrappa = new ScrappaClient({
  apiKey: 'your_api_key_here'
});

const results = await scrappa.maps.advancedSearch('restaurants in Manila', {
  zoom: 5,
  lat: 14.5995,
  lon: 120.9842,
  limit: 10
});
```

## 📚 API Reference

### ScrappaClient

Main client class for interacting with the Scrappa API.

#### Constructor

```typescript
new ScrappaClient(config: ScrappaConfig)
```

**ScrappaConfig:**
- `apiKey` (string, required): Your Scrappa API key
- `baseUrl` (string, optional): API base URL (default: 'https://app.scrappa.co/api')
- `timeout` (number, optional): Request timeout in ms (default: 30000)
- `headers` (object, optional): Additional headers

#### Methods

- `maps`: Get the Google Maps client
- `setApiKey(apiKey: string)`: Update the API key
- `setBaseUrl(baseUrl: string)`: Update the base URL
- `setTimeout(timeout: number)`: Update the timeout
- `addHeader(key: string, value: string)`: Add a custom header
- `get<T>(endpoint: string, params?: object)`: Make a generic GET request

### GoogleMapsClient

Client for Google Maps operations.

#### advancedSearch(query: string, params: AdvancedSearchParams)

Perform an advanced search on Google Maps.

**Parameters:**
- `query` (string, required): Search query (e.g., "restaurants in Manila")
- `params` (AdvancedSearchParams, required): Search parameters

**AdvancedSearchParams:**
- `zoom` (number, required): Zoom level (minimum: 3)
- `lat` (number, optional): Latitude for location-based search
- `lon` (number, optional): Longitude for location-based search
- `limit` (number, optional): Maximum number of results

**Returns:** `Promise<ScrappaResponse<{ items: GoogleMapsPlace[] }>>`

## 📋 Response Format

```typescript
interface ScrappaResponse<T> {
  parameters: Record<string, any>;
  results: T;
}

interface GoogleMapsPlace {
  name: string;
  price_level?: number;
  review_count: number;
  rating?: number;
  website?: string;
  latitude: number;
  longitude: number;
  business_id: string;
  full_address: string;
  place_id: string;
  phone_numbers: string[];
}
```

## ⚠️ Error Handling

The client throws specific exceptions for different error types:

- `ScrappaValidationException`: Invalid or missing parameters
- `ScrappaAuthException`: Authentication errors (invalid API key)
- `ScrappaHttpException`: HTTP errors (network, timeout, server errors)

```typescript
try {
  const results = await scrappa.maps.advancedSearch('restaurants', { zoom: 5 });
} catch (error) {
  if (error.name === 'ScrappaValidationException') {
    console.error('Validation error:', error.message);
  } else if (error.name === 'ScrappaAuthException') {
    console.error('Auth error:', error.message);
  } else if (error.name === 'ScrappaHttpException') {
    console.error('HTTP error:', error.message);
  }
}
```

## 🛠️ Development

### Build

```bash
npm run build
```

### Watch Mode

```bash
npm run dev
```

### Run Examples

```bash
# TypeScript example
npm run dev:run

# JavaScript example (after building)
npm run example
```

## 📁 Project Structure

```
src/
├── clients/
│   ├── GoogleMapsClient.ts    # Google Maps API client
│   └── index.ts               # Client exports
├── exceptions/
│   ├── ScrappaException.ts           # Base exception
│   ├── ScrappaValidationException.ts # Validation errors
│   ├── ScrappaAuthException.ts       # Authentication errors
│   ├── ScrappaHttpException.ts       # HTTP errors
│   └── index.ts                      # Exception exports
├── types/
│   └── index.ts               # TypeScript type definitions
├── RestClient.ts              # HTTP client wrapper
├── ScrappaClient.ts           # Main client class
└── index.ts                   # Main exports
```

## 🔧 Configuration Examples

### Basic Configuration

```typescript
const scrappa = new ScrappaClient({
  apiKey: 'your-api-key'
});
```

### Advanced Configuration

```typescript
const scrappa = new ScrappaClient({
  apiKey: 'your-api-key',
  baseUrl: 'https://custom-api.example.com',
  timeout: 60000,
  headers: {
    'X-Custom-Header': 'custom-value'
  }
});
```

### Method Chaining

```typescript
const scrappa = new ScrappaClient({ apiKey: 'your-api-key' })
  .setTimeout(60000)
  .addHeader('X-Custom-Header', 'custom-value');
```

## 📝 Usage Examples

### Search for Restaurants

```typescript
const restaurants = await scrappa.maps.advancedSearch('restaurants in Tokyo', {
  zoom: 6,
  lat: 35.6762,
  lon: 139.6503,
  limit: 20
});
```

### Search for Hotels

```typescript
const hotels = await scrappa.maps.advancedSearch('hotels near airport', {
  zoom: 4,
  limit: 15
});
```

### Search with Custom Parameters

```typescript
const results = await scrappa.maps.advancedSearch('coffee shops', {
  zoom: 7,
  lat: 40.7128,
  lon: -74.0060,
  limit: 5
});
```

## 🚨 Important Notes

1. **API Key Required**: You must provide a valid Scrappa API key
2. **Zoom Level**: Minimum zoom level is 3
3. **Rate Limits**: Be mindful of API rate limits
4. **Error Handling**: Always wrap API calls in try-catch blocks
5. **Environment Variables**: Use environment variables for API keys in production

## 📄 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions, please refer to the Scrappa API documentation or contact support.