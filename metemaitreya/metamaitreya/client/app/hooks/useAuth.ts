'use client';

import { useAuth as useAuthCore } from '../../src/_core/hooks/useAuth';
import { trpc } from '../lib/trpc';

export const useAuth = () => useAuthCore(trpc);