import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

import { UserPolicies } from './UserPolicy';
@Entity({
  name: 'policies',
})
export class Policies {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    name: 'name',
    nullable: false,
  })
  policyName: string;
  @Column({
    name: 'discount_percent',
    nullable: false,
  })
  discountPercent: string;

  @OneToMany(() => UserPolicies, (userPolicies) => userPolicies.policyId)
  userPolicies?: UserPolicies[];
}
