import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().optional(),
  role_id: z.string().optional(),
  city_id: z.string().optional(),
  country_id: z.string().optional(),
});

export const UpdateUserSchema = CreateUserSchema.partial();

export class CreateUserDto extends createZodDto(CreateUserSchema) {}
