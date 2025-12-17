import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './User';
import { Policy } from './Policy';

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

  // @ManyToOne(() => User, (user) => user.id)
  // user?: User;

  // @ManyToOne(() => Policy, (policies) => policies.id)
  // policy?: Policy;
}
