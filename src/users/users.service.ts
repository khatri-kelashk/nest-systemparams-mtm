import { Injectable, Inject } from '@nestjs/common';
import { type NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../drizzle/schema';
import { eq } from 'drizzle-orm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { DRIZZLE } from 'src/drizzle/drizzle.module';

@Injectable()
export class UsersService {
  constructor(@Inject(DRIZZLE) private db: NodePgDatabase<typeof schema>) {}

  /**
   * Find a user by email (Used by AuthService)
   */
  async findByEmail(email: string) {
    const results = await this.db.query.users.findFirst({
      where: eq(schema.users.email, email),
      with: {
        role: true,
        city: true,
        country: true,
      },
    });

    return results ?? null;
  }

  /**
   * Create a new user
   */
  async create(data: CreateUserDto) {
    // Drizzle handles the UUID 'id' automatically via defaultRandom()
    const results = await this.db.insert(schema.users).values(data).returning();
    return results[0];
  }

  /**
   * Get all users
   */
  async findAll() {
    return await this.db.query.users.findMany({
      with: {
        role: true,
        city: true,
        country: true,
      },
    });
  }

  /**
   * Get one user by ID - Changed parameter type to string
   */
  async findOne(id: string) {
    const results = await this.db.query.users.findFirst({
      where: eq(schema.users.id, id),
      with: {
        role: true,
        city: true,
        country: true,
      },
    });

    return results ?? null;
  }

  /**
   * Update a user by ID - Changed id type to string
   */
  async update(id: string, data: UpdateUserDto) {
    const results = await this.db
      .update(schema.users)
      .set(data)
      .where(eq(schema.users.id, id))
      .returning();

    return results[0] ?? null;
  }

  /**
   * Delete a user by ID - Changed id type to string
   */
  async remove(id: string) {
    const results = await this.db
      .delete(schema.users)
      .where(eq(schema.users.id, id))
      .returning();

    return results[0] ?? null;
  }
}
