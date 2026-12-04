// 3.2 다른 앱에서 공유한 글을 받는다 (서비스 워커 안에서 돈다).
// 글이 주소에 남거나 서버로 나가지 않게 여기서 받아 이 기기에 두고, 앱이 읽은 뒤 지운다 (src/domain/shared.ts).
self.addEventListener('fetch', (event) => {
  const { method, url } = event.request
  if (method !== 'POST' || new URL(url).pathname !== new URL('share', self.registration.scope).pathname) return
  const receive = async () => {
    try {
      const form = await event.request.formData()
      const text = ['title', 'text', 'url'].map((k) => form.get(k) || '')
      const cache = await caches.open('englog-share')
      await cache.put('shared', new Response(JSON.stringify(text)))
    } catch (e) {
      console.error(e)
    }
    return Response.redirect(new URL('./#shared', self.registration.scope).href, 303)
  }
  event.respondWith(receive())
})
