# NovaSearch AI with SearXNG (no paid API key)
Upload/replace the files in your Vercel-connected GitHub repository, including the root `api` folder. Redeploy in Vercel. No SERPER_API_KEY environment variable is required.

The serverless route tries several community-run SearXNG instances, then renders returned results within NovaSearch. This is a zero-paid-search-API-key demo approach, not guaranteed stable infrastructure. Public instances may disable JSON, block requests, rate limit, or disappear. Official SearXNG docs note that JSON format must be enabled on an instance: https://docs.searxng.org/dev/search_api

For dependable service, host your own SearXNG instance (server costs may apply). Images/video category results vary depending on each instance's configured engines.
