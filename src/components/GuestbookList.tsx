'use client';
import { useState } from 'react';
import { deleteGuestbookEntry } from '@/app/actions';
import { FiCpu, FiTrash2, FiUser } from "react-icons/fi";
import { useRouter } from 'next/navigation';
interface GuestbookEntry { _id: string; name: string; email: string; image: string; message: string; aiReply?: string; createdAt: string; }
export default function GuestbookList({ entries, currentUserEmail }: { entries: any[], currentUserEmail?: string | null }) {
  const router = useRouter();
  const handleDelete = async (id: string) => { if (!confirm('정말 삭제하시겠습니까?')) return; await deleteGuestbookEntry(id); router.refresh(); };
  return (
    <div className="space-y-6">
      {entries.map((entry) => (
        <div key={entry._id} className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800 overflow-hidden relative group">
          {currentUserEmail === entry.email && (<div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"><button onClick={() => handleDelete(entry._id)} className="p-2 text-gray-500 hover:text-red-600 bg-gray-100 rounded-full"><FiTrash2 size={14} /></button></div>)}
          <div className="p-6">
            <div className="flex items-center gap-3 mb-3"><img src={entry.image || '/placeholder-user.jpg'} alt={entry.name} className="w-10 h-10 rounded-full" /><div><p className="font-bold text-sm">{entry.name}</p><p className="text-xs text-gray-500">{new Date(entry.createdAt).toLocaleDateString()}</p></div></div>
            <p className="text-gray-800 dark:text-gray-200 pl-13 whitespace-pre-wrap">{entry.message}</p>
          </div>
          {entry.aiReply && (<div className="bg-blue-50 dark:bg-blue-900/20 p-5 border-t border-blue-100 dark:border-blue-900/50 flex gap-4"><div className="flex-shrink-0"><div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white"><FiCpu /></div></div><div><p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">AI Assistant (Gemini)</p><p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{entry.aiReply}</p></div></div>)}
        </div>
      ))}
      {entries.length === 0 && <p className="text-center text-gray-500 py-10">아직 작성된 방명록이 없습니다.</p>}
    </div>
  );
}