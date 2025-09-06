
export const createPageUrl = (name: string) => {
  switch (name.toLowerCase()) {
    case 'map': return '/map'
    case 'addfountain': return '/addfountain'
    default: return '/'
  }
}
