'use client';
import { useEffect } from 'react';
import { incrementPostView } from '@/app/actions';
export default function ViewCounter({ id }: { id: string }) { useEffect(() => { incrementPostView(id); }, [id]); return null; }