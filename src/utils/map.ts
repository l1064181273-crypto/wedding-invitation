import { weddingConfig } from '../config/wedding'
export function getNavigationUrl(map = weddingConfig.map, wedding = weddingConfig.wedding) {
  if (map.provider === 'custom')
    return /^https?:\/\//i.test(map.customUrl) ? map.customUrl : '#venue'
  if (map.provider === 'tencent') {
    const params = new URLSearchParams({
      type: 'drive',
      from: '我的位置',
      fromcoord: 'CurrentLocation',
      to: wedding.venue,
      tocoord: `${map.latitude},${map.longitude}`,
      referer: 'wedding-invitation',
    })
    return `https://apis.map.qq.com/uri/v1/routeplan?${params}`
  }
  const params = new URLSearchParams({
    from: '',
    to: `${map.longitude},${map.latitude},${wedding.venue}`,
    mode: 'car',
    src: 'wedding-invitation',
    callnative: '0',
  })
  return `https://uri.amap.com/navigation?${params}`
}
