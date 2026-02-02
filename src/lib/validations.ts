import { z } from 'zod';
import { ProjectStatus } from '@/types/project';

export const projectFormSchema = z.object({
  name: z
    .string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(100, 'El nombre no puede exceder 100 caracteres'),
  client: z
    .string()
    .min(2, 'El cliente debe tener al menos 2 caracteres')
    .max(100, 'El cliente no puede exceder 100 caracteres'),
  status: z.nativeEnum(ProjectStatus, {
    message: 'Selecciona un estado válido',
  }),
  description: z
    .string()
    .max(500, 'La descripción no puede exceder 500 caracteres')
    .optional()
    .or(z.literal('')),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;
