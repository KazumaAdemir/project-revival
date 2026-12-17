import { createFileRoute, Outlet } from '@tanstack/react-router';
import {z} from 'zod';
const searchSchema = z.object({ search: z.string().optional(), category: z.string().optional(), min: z.coerce.number().optional(), max: z.coerce.number().optional(), sort: z.string().optional(), order: z.string().optional(), available: z.coerce.boolean().optional() });
export const Route = createFileRoute('/produtos')({ validateSearch: searchSchema, component: Outlet });
