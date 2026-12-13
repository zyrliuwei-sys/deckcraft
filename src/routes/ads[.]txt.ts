import { createFileRoute } from '@tanstack/react-router';

function redirectAdsTxt() {
  return new Response(null, {
    status: 302,
    headers: { Location: 'https://adstxt.creatorshouse.ai/23346632110' },
  });
}

export const Route = createFileRoute('/ads.txt')({
  server: {
    handlers: { GET: redirectAdsTxt, HEAD: redirectAdsTxt },
  },
});
