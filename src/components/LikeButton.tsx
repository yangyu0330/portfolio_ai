'use client';
import { useState } from 'react';
import { togglePostLike } from '@/app/actions';
import { FiHeart } from 'react-icons/fi';
export default function LikeButton({ id, initialLikes, isLikedInitial }: { id: string, initialLikes: number, isLikedInitial: boolean }) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(isLikedInitial);
  const [loading, setLoading] = useState(false);
  const handleToggle = async () => { if (loading) return; setLoading(true); const previousLikes = likes; const previousIsLiked = isLiked; setLikes(isLiked ? likes - 1 : likes + 1); setIsLiked(!isLiked); const res = await togglePostLike(id); if (!res.success) { setLikes(previousLikes); setIsLiked(previousIsLiked); } setLoading(false); };
  return (
    <button onClick={handleToggle} className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${isLiked ? 'bg-red-50 border-red-200 text-red-600 dark:bg-red-900/20 dark:border-red-800' : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50 dark:bg-slate-800 dark:border-slate-700 dark:text-gray-400'}`}><FiHeart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} /><span className="font-medium">{likes}</span></button>
  );
}