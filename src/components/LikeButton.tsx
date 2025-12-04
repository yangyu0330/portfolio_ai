'use client'
import { useState } from 'react'
import { togglePostLike } from '@/app/actions'
import { FiHeart } from 'react-icons/fi'
export default function LikeButton({
  id,
  initialLikes,
  isLikedInitial,
}: {
  id: string
  initialLikes: number
  isLikedInitial: boolean
}) {
  const [likes, setLikes] = useState(initialLikes)
  const [isLiked, setIsLiked] = useState(isLikedInitial)
  const [loading, setLoading] = useState(false)
  const handleToggle = async () => {
    if (loading) return
    setLoading(true)
    const previousLikes = likes
    const previousIsLiked = isLiked
    setLikes(isLiked ? likes - 1 : likes + 1)
    setIsLiked(!isLiked)
    const res = await togglePostLike(id)
    if (!res.success) {
      setLikes(previousLikes)
      setIsLiked(previousIsLiked)
    }
    setLoading(false)
  }
  return (
    <button
      onClick={handleToggle}
      className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
        isLiked
          ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400'
          : 'bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600'
      }`}
    >
      <FiHeart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
      <span className="font-medium">{likes}</span>
    </button>
  )
}
