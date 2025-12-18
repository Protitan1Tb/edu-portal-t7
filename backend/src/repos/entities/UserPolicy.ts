import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

// Use 'import type' for type-only imports to avoid circular dependency issues at runtime
import type { User } from './User';
import type { Policy } from './Policy';

@Entity({
  name: 'user_policies',
})
export class UserPolicies {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'user_id',
    nullable: false,
    type: 'integer',
  })
  userId: number;

  @Column({
    name: 'policy_id',
    nullable: false,
    type: 'varchar',
  })
  policyId: string;

  // Use string-based relation to avoid circular dependency
  @ManyToOne('User', 'userPolicies')
  @JoinColumn({ name: 'user_id' })
  user?: User;

  @ManyToOne('Policy', 'userPolicies')
  @JoinColumn({ name: 'policy_id' })
  policy?: Policy;
}
