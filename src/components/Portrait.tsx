import { profile } from '../data/portfolio'
import { assetUrl } from '../lib/assets'

export default function Portrait() {
  return (
    <img
      src={assetUrl(profile.avatar)}
      srcSet={`${assetUrl(profile.avatarSmall)} 420w, ${assetUrl(profile.avatar)} 840w`}
      sizes="(max-width: 640px) 146px, (max-width: 900px) 210px, (min-width: 1950px) 531px, 28vw"
      alt="王志谦的卡通头像"
      className="portrait"
      width="840"
      height="840"
      loading="lazy"
      decoding="async"
      fetchPriority="low"
      data-motion-image
    />
  )
}
