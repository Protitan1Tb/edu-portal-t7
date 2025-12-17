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
  })
  userId: number;

  @Column({
    name: 'policy_id',
    nullable: false,
  })
  policyId: string;

  // @ManyToOne(() => User, (user) => user.id)
  // user?: User;

  // @ManyToOne(() => Policy, (policies) => policies.id)
  // policy?: Policy;
}
