export function getGuest(search = window.location.search) {
  return (new URLSearchParams(search).get('guest') ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .trim()
    .slice(0, 40)
}
export function invitationUrl(guest: string, href = window.location.href) {
  const url = new URL(href)
  url.hash = ''
  url.search = ''
  if (guest.trim()) url.searchParams.set('guest', guest.trim().slice(0, 40))
  return url.toString()
}
