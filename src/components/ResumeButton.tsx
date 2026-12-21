import { Download } from 'lucide-react'
import { profile } from '../data/portfolio'
import { assetUrl } from '../lib/assets'

export default function ResumeButton() {
  return (
    <a className="button outline" href={assetUrl(profile.resume)} download="王志谦-个人简历.pdf" data-motion-copy>
      下载简历 <Download size={18} />
    </a>
  )
}
