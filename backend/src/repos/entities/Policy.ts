import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

// Use 'import type' for type-only imports to avoid circular dependency issues at runtime
import type { UserPolicies } from './UserPolicy';

@Entity({
  name: 'policies',
})
export class Policy {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'name',
    nullable: false,
    type: 'varchar',
  })
  policyName: string;

  @Column({
    name: 'discount_percent',
    nullable: false,
    type: 'integer',
  })
  discountPercent: number;

  // Use string-based relation to avoid circular dependency
  @OneToMany('UserPolicies', 'policy')
  userPolicies?: UserPolicies[];
}
