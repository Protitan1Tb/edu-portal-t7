import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

import { UserPolicies } from './UserPolicy';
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

  // @OneToMany(() => UserPolicies, (userPolicies) => userPolicies.policyId)
  // userPolicies?: UserPolicies[];
}
