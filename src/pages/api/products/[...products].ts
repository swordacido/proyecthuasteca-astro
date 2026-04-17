import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  return new Response(JSON.stringify({ message: 'Products endpoint - no implementado' }), {
    status: 501,
    headers: { 'Content-Type': 'application/json' }
  });
};

export const POST: APIRoute = async ({ request }) => {
  return new Response(JSON.stringify({ message: 'Products endpoint - no implementado' }), {
    status: 501,
    headers: { 'Content-Type': 'application/json' }
  });
};

export default {};
