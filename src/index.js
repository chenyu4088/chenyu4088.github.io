const CANONICAL_HOST = 'mc33.top';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === 'www.mc33.top') {
      const target = new URL(request.url);
      target.protocol = 'https:';
      target.hostname = CANONICAL_HOST;
      return Response.redirect(target.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
